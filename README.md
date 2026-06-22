# Kimis Lerntrainingsplan

Eine kleine Web-App für Kimis Lernplan (Sachunterricht, Mathematik, Deutsch –
4. Klasse, Vorbereitung auf die Realschule). Eltern und Kimi sehen denselben
Fortschritt, egal von welchem Gerät aus sie die Seite öffnen.

Die App läuft komplett im Browser. Es muss nichts installiert werden, um sie
zu *nutzen* – nur für die einmalige *Einrichtung* der geteilten Speicherung
sind ein paar Klicks nötig (ca. 5–10 Minuten, einmalig, kostenlos).

---

## 1. Schnellstart ohne Cloud-Speicherung

Wenn ihr die Datei `index.html` einfach im Browser öffnet oder über GitHub
Pages aufruft, funktioniert die App sofort – der Fortschritt wird dann aber
nur lokal in diesem einen Browser gespeichert (kein Teilen zwischen
Geräten). Das ist gut zum Ausprobieren.

Für den **geteilten** Fortschritt zwischen Eltern-Handy, Kimis Tablet usw.
folgt den Schritten unten.

---

## 2. App auf GitHub Pages veröffentlichen

1. Erstellt ein neues, leeres Repository auf [github.com](https://github.com)
   (z. B. `kimi-lernplan`). Öffentlich oder privat ist beides möglich
   (bei privat: GitHub Pages funktioniert nur im kostenlosen "Pro"-Plan oder
   wenn das Repo öffentlich ist – im Zweifel: öffentlich wählen, es stehen
   ohnehin keine privaten Daten im Code, siehe Abschnitt 4).
2. Ladet alle Dateien aus diesem Ordner in das Repository hoch
   (z. B. per Drag & Drop über die GitHub-Weboberfläche, oder mit `git push`).
3. Im Repository: **Settings → Pages**.
4. Unter "Build and deployment" → Branch: `main`, Ordner: `/ (root)` auswählen
   → **Save**.
5. Nach ein bis zwei Minuten ist die Seite erreichbar unter:
   `https://EUER-GITHUB-NAME.github.io/kimi-lernplan/`

Diesen Link könnt ihr beiden Eltern und Kimi schicken (z. B. als Lesezeichen
oder Icon auf dem Startbildschirm des Handys speichern: im Browser-Menü
"Zum Startbildschirm hinzufügen").

---

## 3. Geteilte Speicherung mit Firebase einrichten (kostenlos)

Damit Eltern und Kimi denselben Haken-Status sehen, nutzt die App eine
kostenlose Cloud-Datenbank von Google (Firestore). Der kostenlose Umfang
("Spark-Plan") reicht für diesen Zweck um ein Vielfaches aus.

### Schritt 1: Firebase-Projekt anlegen

1. Geht auf [console.firebase.google.com](https://console.firebase.google.com)
   und meldet euch mit einem Google-Account an.
2. **Projekt erstellen** → Namen vergeben, z. B. `kimi-lernplan`.
3. Google Analytics könnt ihr deaktivieren (nicht nötig).

### Schritt 2: Firestore-Datenbank aktivieren

1. Im linken Menü: **Build → Firestore Database**.
2. **Datenbank erstellen**.
3. Standort: eine Region in Europa wählen (z. B. `eur3 (europe-west)`).
4. Modus: **Im Testmodus starten** (wir verschärfen die Regeln gleich in
   Schritt 4).

### Schritt 3: Web-App registrieren und Konfiguration kopieren

1. Auf der Projekt-Übersicht: Symbol **`</>`** (Web-App hinzufügen) anklicken.
2. App-Spitzname vergeben, z. B. `kimi-lernplan-web`. Firebase Hosting wird
   **nicht** benötigt (Häkchen kann leer bleiben, ihr nutzt ja GitHub Pages).
3. Firebase zeigt euch jetzt einen Code-Block mit `firebaseConfig = { ... }`.
4. Öffnet in eurem Repository die Datei `assets/firebase-config.js` und
   übertragt die Werte:

   ```js
   const FIREBASE_CONFIG = {
     apiKey: "AIzaSy...",                       // aus Firebase kopieren
     authDomain: "kimi-lernplan.firebaseapp.com",
     projectId: "kimi-lernplan",
     storageBucket: "kimi-lernplan.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```

5. Datei speichern, ins GitHub-Repository hochladen (committen).

### Schritt 4: Sicherheitsregeln setzen (wichtig)

Im Testmodus ist die Datenbank für jeden im Internet lesbar **und
schreibbar**, der die richtige Projekt-ID kennt. Das genügt für dieses kleine
Familienprojekt meist, ist aber unnötig offen. Empfehlung:

1. In der Firebase-Konsole: **Firestore Database → Regeln**.
2. Ersetzt den Inhalt durch:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /lernplaene/{docId} {
         allow read, write: if true;
       }
     }
   }
   ```

   Das erlaubt weiterhin offenen Zugriff (einfachste Lösung ohne Login-System),
   beschränkt ihn aber auf die Sammlung `lernplaene`, statt die gesamte
   Datenbank offenzulegen.

3. Falls ihr es noch etwas sicherer wollt, ohne ein Login-System einzubauen:
   Den Wert von `PLAN_DOCUMENT_ID` in `assets/firebase-config.js` auf einen
   schwer erratbaren Namen setzen (z. B. mit ein paar zufälligen Zeichen).
   Wer den Namen nicht kennt, findet die Daten nicht.

### Schritt 5: Testen

1. Ladet die GitHub-Pages-Seite neu.
2. Oben rechts sollte jetzt **"Mit Eltern & Kimi synchron"** stehen (grüner
   Punkt) statt "Nur lokal gespeichert".
3. Hakt auf einem Gerät ein Thema ab, öffnet die Seite auf einem anderen
   Gerät (oder im Inkognito-Fenster) – der Haken sollte dort ebenfalls
   erscheinen.

---

## 4. Was ist mit Datenschutz?

In der Firestore-Datenbank wird ausschließlich gespeichert, welche Lern-Themen
als erledigt markiert wurden (z. B. `"ma1": true`). Es werden keine Namen,
keine Noten, keine Diagnosen oder sonstige persönlichen Daten übertragen –
diese Informationen stehen nirgends im Code oder in der Datenbank.

Die Werte in `firebase-config.js` sind keine Geheimnisse im klassischen Sinn;
sie werden ohnehin an jeden Browser ausgeliefert, der die Seite öffnet. Der
eigentliche Schutz erfolgt über die Firestore-Sicherheitsregeln (Schritt 4).

---

## 5. Inhalte anpassen oder erweitern

Alle Lerninhalte stehen in `assets/plan-data.js`, klar nach Wochentag
gegliedert. Ein neues Thema hinzufügen:

```js
{ id: "ma6", title: "Neues Thema", desc: "Kurze Beschreibung.", core: true, baseball: "Optionaler Baseball-Bezug." }
```

- `id`: eindeutige Kennung (frei wählbar, aber einmalig)
- `core: true` markiert ein Thema als besonders relevant für den
  Realschul-Einstieg (roter Badge)
- `baseball` ist optional und kann weggelassen werden

Nach dem Speichern und Hochladen der Datei aktualisiert sich die Seite
automatisch beim nächsten Aufruf.

---

## 6. Lokal testen, bevor ihr etwas hochladet

Einfach `index.html` per Doppelklick im Browser öffnen, oder falls Python
installiert ist, im Projektordner:

```
python3 -m http.server 8000
```

und dann `http://localhost:8000` im Browser öffnen.

---

## 7. Struktur des Projekts

```
kimi-lernplan/
├── index.html              Hauptseite
├── README.md                diese Anleitung
└── assets/
    ├── style.css             Gestaltung
    ├── plan-data.js           Lerninhalte (hier anpassen)
    ├── firebase-config.js     eure Firebase-Zugangsdaten (hier eintragen)
    └── app.js                 App-Logik (Anzeige, Speichern, Sync)
```
