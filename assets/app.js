(function () {
  "use strict";

  const days = Object.keys(LEARNING_PLAN);
  const PRACTICE_TAB_ID = "__practice__";
  let activeDay = days[0];
  let activeSubject = Object.keys(PRACTICE_AREA)[0];
  let progress = {};
  let openExercises = {}; // welche Themen-IDs haben das Übungsfeld aufgeklappt
  let revealedAnswers = {}; // welche einzelnen Aufgaben (Key: "itemId-Index") zeigen die Lösung
  let firestoreReady = false;
  let db = null;
  let unsubscribe = null;

  const dayContent = document.getElementById("dayContent");
  const dayTabs = document.getElementById("dayTabs");
  const statsEl = document.getElementById("stats");
  const syncStatusEl = document.getElementById("syncStatus");
  const syncLabelEl = document.getElementById("syncLabel");
  const setupHintEl = document.getElementById("setupHint");
  const resetBtn = document.getElementById("resetBtn");

  const LOCAL_KEY = "kimi-lernplan-progress-fallback";

  // ----------------------------------------------------------
  // Hilfsfunktionen über alle Tage/Themen
  // ----------------------------------------------------------

  function allItems() {
    let out = [];
    days.forEach((d) => LEARNING_PLAN[d].items.forEach((it) => out.push(it)));
    return out;
  }

  function countDone() {
    return allItems().filter((it) => progress[it.id]).length;
  }

  function countCoreDone() {
    const core = allItems().filter((it) => it.core);
    const done = core.filter((it) => progress[it.id]);
    return { done: done.length, total: core.length };
  }

  // ----------------------------------------------------------
  // Rendering
  // ----------------------------------------------------------

  function renderStats() {
    const total = allItems().length;
    const done = countDone();
    const core = countCoreDone();
    const pct = total ? Math.round((done / total) * 100) : 0;

    statsEl.innerHTML = `
      <div class="stat-card">
        <p class="stat-label">Erledigt gesamt</p>
        <p class="stat-value">${done} / ${total}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Fortschritt Woche</p>
        <p class="stat-value">${pct}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Kernthemen Realschule</p>
        <p class="stat-value">${core.done} / ${core.total}</p>
      </div>
    `;
  }

  function renderTabs() {
    dayTabs.innerHTML = "";
    days.forEach((d) => {
      const day = LEARNING_PLAN[d];
      const doneCount = day.items.filter((it) => progress[it.id]).length;
      const allDone = doneCount === day.items.length;

      const btn = document.createElement("button");
      btn.className = "day-tab" + (d === activeDay ? " active" : "");
      btn.innerHTML = `${day.label}${allDone ? '<span class="check">✓</span>' : ""}`;
      btn.addEventListener("click", () => {
        activeDay = d;
        render();
      });
      dayTabs.appendChild(btn);
    });

    const divider = document.createElement("span");
    divider.className = "tab-divider";
    divider.setAttribute("aria-hidden", "true");
    dayTabs.appendChild(divider);

    const practiceBtn = document.createElement("button");
    practiceBtn.className = "day-tab" + (activeDay === PRACTICE_TAB_ID ? " active" : "");
    practiceBtn.innerHTML = `🎯 Übungsbereich`;
    practiceBtn.addEventListener("click", () => {
      activeDay = PRACTICE_TAB_ID;
      render();
    });
    dayTabs.appendChild(practiceBtn);
  }

  function renderExercisesBlock(itemId, exercises) {
    if (!exercises || !exercises.length) return "";

    const isOpen = !!openExercises[itemId];

    let html = `
      <div class="exercise-toggle-row">
        <button class="exercise-toggle-btn" data-exercise-toggle="${itemId}">
          ${isOpen ? "Übungsaufgaben ausblenden" : `Übungsaufgaben zeigen (${exercises.length})`}
          <span class="chevron ${isOpen ? "open" : ""}">›</span>
        </button>
      </div>
    `;

    if (isOpen) {
      html += `<div class="exercise-list">`;
      exercises.forEach((ex, i) => {
        const key = itemId + "-" + i;
        const revealed = !!revealedAnswers[key];
        html += `
          <div class="exercise-card">
            <p class="exercise-question"><span class="exercise-num">${i + 1}.</span> ${escapeHtml(ex.question)}</p>
            ${
              revealed
                ? `<p class="exercise-answer"><span class="exercise-answer-label">Lösung:</span> ${escapeHtml(ex.answer)}</p>`
                : `<button class="reveal-btn" data-reveal="${key}">Lösung anzeigen</button>`
            }
          </div>
        `;
      });
      html += `</div>`;
    }

    return html;
  }

  function attachExerciseHandlers(container) {
    container.querySelectorAll("[data-exercise-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-exercise-toggle");
        openExercises[id] = !openExercises[id];
        render();
      });
    });

    container.querySelectorAll("[data-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-reveal");
        revealedAnswers[key] = true;
        render();
      });
    });
  }

  function renderDay() {
    const day = LEARNING_PLAN[activeDay];

    let html = `
      <div class="day-header">
        <div class="day-header-icon">${day.icon}</div>
        <div>
          <p class="day-title">${day.label} &mdash; ${day.sub}</p>
          <p class="day-sub">${day.items.length} Lern-Innings</p>
        </div>
      </div>
      <div class="items">
    `;

    day.items.forEach((it, idx) => {
      const done = !!progress[it.id];
      html += `
        <div class="item-card ${done ? "done" : ""}">
          <button class="toggle-btn ${done ? "done" : ""}" data-id="${it.id}"
            aria-label="${done ? "Als nicht erledigt markieren" : "Als erledigt markieren"}">
            ${done ? "✓" : idx + 1}
          </button>
          <div class="item-body">
            <div class="item-title-row">
              <p class="item-title ${done ? "done" : ""}">${escapeHtml(it.title)}</p>
              ${it.core ? '<span class="badge-core">Kernthema Realschule</span>' : ""}
            </div>
            <p class="item-desc">${escapeHtml(it.desc)}</p>
            ${it.baseball ? `<p class="item-baseball"><span class="icon">⚾</span><span>${escapeHtml(it.baseball)}</span></p>` : ""}
            ${renderExercisesBlock(it.id, it.exercises)}
          </div>
        </div>
      `;
    });

    html += "</div>";
    dayContent.innerHTML = html;

    dayContent.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        progress[id] = !progress[id];
        saveProgress();
        render();
      });
    });

    attachExerciseHandlers(dayContent);
  }

  function renderPracticeArea() {
    const subjects = Object.keys(PRACTICE_AREA);

    let html = `
      <div class="practice-intro">
        <p class="practice-intro-text">Hier kannst du gezielt ein Fach üben, unabhängig vom Wochentag. Aufgaben mischen leichtere und etwas schwerere Beispiele.</p>
      </div>
      <div class="subject-tabs">
    `;

    subjects.forEach((s) => {
      html += `
        <button class="subject-tab ${s === activeSubject ? "active" : ""}" data-subject="${escapeHtml(s)}">
          ${PRACTICE_AREA[s].icon} ${escapeHtml(s)}
        </button>
      `;
    });

    html += `</div>`;

    const subjectData = PRACTICE_AREA[activeSubject];
    html += `<div class="exercise-list practice-list">`;
    subjectData.exercises.forEach((ex, i) => {
      const key = "practice-" + activeSubject + "-" + i;
      const revealed = !!revealedAnswers[key];
      html += `
        <div class="exercise-card">
          <p class="exercise-question"><span class="exercise-num">${i + 1}.</span> ${escapeHtml(ex.question)}</p>
          ${
            revealed
              ? `<p class="exercise-answer"><span class="exercise-answer-label">Lösung:</span> ${escapeHtml(ex.answer)}</p>`
              : `<button class="reveal-btn" data-reveal="${key}">Lösung anzeigen</button>`
          }
        </div>
      `;
    });
    html += `</div>`;

    dayContent.innerHTML = html;

    dayContent.querySelectorAll("[data-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubject = btn.getAttribute("data-subject");
        render();
      });
    });

    attachExerciseHandlers(dayContent);
  }

  function render() {
    renderStats();
    renderTabs();
    if (activeDay === PRACTICE_TAB_ID) {
      renderPracticeArea();
    } else {
      renderDay();
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ----------------------------------------------------------
  // Speicherung: Firestore (geteilt) mit localStorage-Fallback
  // ----------------------------------------------------------

  function isFirebaseConfigured() {
    return (
      typeof FIREBASE_CONFIG !== "undefined" &&
      FIREBASE_CONFIG.apiKey &&
      !FIREBASE_CONFIG.apiKey.startsWith("HIER_")
    );
  }

  function setSyncStatus(state, label) {
    syncStatusEl.className = "sync-status sync-" + state;
    syncLabelEl.textContent = label;
  }

  function initFirebase() {
    if (!isFirebaseConfigured()) {
      setSyncStatus("offline", "Nur lokal gespeichert");
      setupHintEl.hidden = false;
      loadLocal();
      return;
    }

    try {
      firebase.initializeApp(FIREBASE_CONFIG);
      db = firebase.firestore();
      firestoreReady = true;
      setSyncStatus("offline", "Verbinde …");
      listenToFirestore();
    } catch (err) {
      console.error("Firebase-Initialisierung fehlgeschlagen:", err);
      setSyncStatus("error", "Cloud nicht erreichbar — lokal gespeichert");
      setupHintEl.hidden = false;
      loadLocal();
    }
  }

  function listenToFirestore() {
    const docRef = db.collection("lernplaene").doc(PLAN_DOCUMENT_ID);

    unsubscribe = docRef.onSnapshot(
      (snap) => {
        setSyncStatus("online", "Mit Eltern & Kimi synchron");
        if (snap.exists) {
          const data = snap.data();
          progress = (data && data.progress) || {};
        } else {
          progress = {};
        }
        render();
      },
      (err) => {
        console.error("Firestore-Sync-Fehler:", err);
        setSyncStatus("error", "Cloud nicht erreichbar — lokal gespeichert");
        loadLocal();
      }
    );
  }

  async function saveProgress() {
    // Immer lokal sichern, damit nichts verloren geht, auch ohne Internet.
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(progress));
    } catch (e) {
      /* ignore */
    }

    if (firestoreReady && db) {
      try {
        await db
          .collection("lernplaene")
          .doc(PLAN_DOCUMENT_ID)
          .set({ progress: progress, updatedAt: Date.now() }, { merge: false });
      } catch (err) {
        console.error("Speichern in der Cloud fehlgeschlagen:", err);
        setSyncStatus("error", "Speichern fehlgeschlagen — lokal gesichert");
      }
    }
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      progress = raw ? JSON.parse(raw) : {};
    } catch (e) {
      progress = {};
    }
    render();
  }

  resetBtn.addEventListener("click", async () => {
    const confirmed = window.confirm(
      "Den gesamten Fortschritt für alle Tage zurücksetzen? Das kann nicht rückgängig gemacht werden."
    );
    if (!confirmed) return;

    progress = {};
    await saveProgress();
    if (firestoreReady && db) {
      try {
        await db.collection("lernplaene").doc(PLAN_DOCUMENT_ID).set({ progress: {}, updatedAt: Date.now() });
      } catch (e) {
        /* onSnapshot wird trotzdem über lokale Änderung informiert */
      }
    }
    render();
  });

  // ----------------------------------------------------------
  // Start
  // ----------------------------------------------------------

  render();
  initFirebase();
})();
