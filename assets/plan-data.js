// Lerninhalte für Kimis Trainingsplan.
// Quelle: Bildungsplan Baden-Württemberg, Grundschule, Klassen 3/4
// (Sachunterricht & Mathematik: Bildungsplan 2016; Deutsch: Bildungsplan 2016,
// für Klasse 4 im Schuljahr 2025/26 noch nach altem Plan, da die Überarbeitung
// erst ab Klasse 1/2 bzw. 5/6 hochwachsend eingeführt wird).
//
// "core: true" = typischerweise wichtig für den Einstieg in die Realschule (5. Klasse).
// Diese Einschätzung ist eine fachliche Orientierung, keine offizielle Vorgabe einer Schule.
//
// "exercises" = 2-3 konkrete Übungsaufgaben direkt zum Thema. Jede Aufgabe hat
// "question" (Aufgabentext) und "answer" (Lösung, wird erst nach Klick angezeigt).
//
// Eigene Themen ergänzen: einfach ein neues Objekt nach demselben Muster in das
// passende "items"-Array einfügen. "baseball" ist optional (Motivationsbezug).

const LEARNING_PLAN = {
  "Mo": {
    label: "Montag",
    sub: "Sachunterricht",
    icon: "🧪",
    items: [
      {
        id: "su1",
        title: "Wasserkreislauf erklären",
        desc: "Verdunstung, Wolkenbildung, Niederschlag — mit eigenen Worten und einer kleinen Skizze beschreiben.",
        core: true,
        baseball: "Wie der Wasserkreis: Pitcher, Catcher, Feld — alles greift zusammen wie beim Wasserkreislauf.",
        exercises: [
          { question: "Nenne die drei Hauptschritte des Wasserkreislaufs in der richtigen Reihenfolge.", answer: "Verdunstung (Wasser wird zu Wasserdampf) → Wolkenbildung (Dampf kühlt ab und wird zu Wassertröpfchen) → Niederschlag (Regen/Schnee fällt zur Erde)." },
          { question: "Warum verdunstet Wasser schneller, wenn die Sonne stark scheint?", answer: "Weil Wärme den Wassermolekülen mehr Energie gibt, sodass sie sich schneller bewegen und als Dampf aufsteigen können." },
          { question: "Was passiert mit dem Regenwasser, nachdem es auf die Erde fällt?", answer: "Es sickert in den Boden, sammelt sich in Flüssen und Seen, oder verdunstet erneut — der Kreislauf beginnt von vorne." }
        ]
      },
      {
        id: "su2",
        title: "Stromkreis: einfacher Aufbau",
        desc: "Batterie, Kabel, Lämpchen — was passiert, wenn der Kreis unterbrochen wird?",
        core: true,
        exercises: [
          { question: "Welche drei Teile braucht man mindestens für einen einfachen Stromkreis?", answer: "Eine Batterie (Stromquelle), Kabel (Leitung) und ein Verbraucher, z. B. ein Lämpchen." },
          { question: "Was passiert, wenn man das Kabel an einer Stelle durchschneidet?", answer: "Der Stromkreis ist unterbrochen, der Strom kann nicht mehr fließen, das Lämpchen geht aus." },
          { question: "Warum brauchen Stromkreise einen geschlossenen Kreis (Kreislauf) und keine offene Linie?", answer: "Strom fließt nur, wenn er von der Batterie über die Kabel zum Verbraucher und wieder zurück zur Batterie fließen kann — ohne Rückweg gibt es keinen Stromfluss." }
        ]
      },
      {
        id: "su3",
        title: "Karte lesen: Himmelsrichtungen",
        desc: "Norden, Süden, Osten, Westen auf einer einfachen Karte von Bretten/Karlsruhe finden.",
        core: false,
        baseball: "Wie die Basen im Diamond: jede Richtung hat ihren festen Platz.",
        exercises: [
          { question: "Wenn du auf einer Karte nach oben schaust, welche Himmelsrichtung ist das normalerweise?", answer: "Norden — auf den meisten Karten zeigt oben nach Norden." },
          { question: "Karlsruhe liegt von Bretten aus gesehen ungefähr in welcher Richtung?", answer: "Westlich (leicht südwestlich) von Bretten." },
          { question: "Welche Himmelsrichtung liegt Norden genau gegenüber?", answer: "Süden." }
        ]
      }
    ]
  },
  "Di": {
    label: "Dienstag",
    sub: "Mathematik",
    icon: "🔢",
    items: [
      {
        id: "ma1",
        title: "Schriftliche Multiplikation",
        desc: "Mehrstellige Zahlen mal einstellige/zweistellige Zahl, Schritt für Schritt im Heft.",
        core: true,
        baseball: "Wie Pitch-Counts addieren: Schritt für Schritt, nichts überspringen.",
        exercises: [
          { question: "234 × 6 = ?", answer: "1.404" },
          { question: "47 × 23 = ?", answer: "1.081" },
          { question: "156 × 8 = ?", answer: "1.248" }
        ]
      },
      {
        id: "ma2",
        title: "Schriftliche Division",
        desc: "Aufteilen mit Rest, das Verfahren laut erklären lassen (\"Wie rechnest du?\").",
        core: true,
        exercises: [
          { question: "84 : 4 = ?", answer: "21" },
          { question: "97 : 6 = ? (mit Rest)", answer: "16, Rest 1 (16 × 6 = 96, Rest 1)" },
          { question: "144 : 12 = ?", answer: "12" }
        ]
      },
      {
        id: "ma3",
        title: "Flächeninhalt von Rechtecken",
        desc: "Länge mal Breite, auf Karopapier nachzeichnen und ausrechnen.",
        core: true,
        baseball: "Die Fläche des Spielfelds oder der Strike-Zone berechnen.",
        exercises: [
          { question: "Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist die Fläche?", answer: "40 cm² (8 cm × 5 cm = 40 cm²)" },
          { question: "Ein Spielfeldabschnitt ist 12 m lang und 6 m breit. Wie groß ist die Fläche?", answer: "72 m² (12 m × 6 m = 72 m²)" },
          { question: "Ein Quadrat hat eine Seitenlänge von 7 cm. Wie groß ist die Fläche?", answer: "49 cm² (7 cm × 7 cm = 49 cm²)" }
        ]
      }
    ]
  },
  "Mi": {
    label: "Mittwoch",
    sub: "Deutsch",
    icon: "🖋️",
    items: [
      {
        id: "de1",
        title: "Rechtschreibstrategien anwenden",
        desc: "Wortbausteine, Verlängerung, Ableitung — Wörter wie \"Hand\" → \"Hände\" zur Kontrolle nutzen.",
        core: true,
        exercises: [
          { question: "Schreibt man \"Rad\" mit d oder t am Ende? Wie kannst du es prüfen?", answer: "Mit d — Verlängerung: \"das Rad\" → \"die Räder\", man hört das d." },
          { question: "Wie schreibt man richtig: \"Hund\" oder \"Hunt\"? Begründe mit der Verlängerung.", answer: "\"Hund\" — Verlängerung: \"die Hunde\", man hört das d deutlich." },
          { question: "Wie kannst du herausfinden, ob \"Wald\" mit d oder t geschrieben wird?", answer: "Verlängern: \"die Wälder\" — man hört das d, also schreibt man \"Wald\" mit d." }
        ]
      },
      {
        id: "de2",
        title: "Eigene Texte überarbeiten",
        desc: "Einen kurzen Text schreiben (z. B. über ein Baseballspiel) und anschließend auf Rechtschreibung prüfen.",
        core: true,
        baseball: "Spielbericht über das letzte Westerners-Spiel schreiben.",
        exercises: [
          { question: "Schreibe drei Sätze über dein letztes Baseballspiel. Lies sie dir danach selbst laut vor — was fällt dir auf?", answer: "Es gibt keine feste Lösung — beim lauten Vorlesen merkt man oft fehlende Wörter oder komische Satzstellungen, die man dann verbessern kann." },
          { question: "Nenne zwei Dinge, die man beim Überarbeiten eines eigenen Textes prüfen sollte.", answer: "Zum Beispiel: Großschreibung am Satzanfang und bei Nomen, sowie ob jeder Satz einen Sinn ergibt und nicht zu lang ist." },
          { question: "Was ist der Unterschied zwischen \"schreiben\" und \"überarbeiten\"?", answer: "Beim Schreiben geht es darum, die Idee aufzuschreiben; beim Überarbeiten prüft man Rechtschreibung, Grammatik und ob der Text verständlich ist." }
        ]
      },
      {
        id: "de3",
        title: "Satzglieder bestimmen",
        desc: "Subjekt, Prädikat, Objekt in einfachen Sätzen markieren.",
        core: true,
        exercises: [
          { question: "Bestimme das Subjekt im Satz: \"Der Pitcher wirft den Ball.\"", answer: "\"Der Pitcher\" ist das Subjekt." },
          { question: "Bestimme das Prädikat im Satz: \"Kimi fängt den Ball.\"", answer: "\"fängt\" ist das Prädikat (das Verb)." },
          { question: "Bestimme das Objekt im Satz: \"Die Mannschaft gewinnt das Spiel.\"", answer: "\"das Spiel\" ist das Objekt." }
        ]
      }
    ]
  },
  "Do": {
    label: "Donnerstag",
    sub: "Sachunterricht & Mathematik",
    icon: "♻️",
    items: [
      {
        id: "su4",
        title: "Energiequellen unterscheiden",
        desc: "Erneuerbar vs. nicht erneuerbar — je zwei Beispiele nennen können.",
        core: false,
        exercises: [
          { question: "Nenne zwei erneuerbare Energiequellen.", answer: "Zum Beispiel Sonnenenergie (Solar) und Windenergie." },
          { question: "Nenne zwei nicht erneuerbare Energiequellen.", answer: "Zum Beispiel Kohle und Erdöl." },
          { question: "Warum nennt man Sonnenenergie \"erneuerbar\"?", answer: "Weil die Sonne (fast) unbegrenzt Energie liefert und nicht \"verbraucht\" werden kann wie Kohle oder Öl." }
        ]
      },
      {
        id: "ma4",
        title: "Größen umrechnen",
        desc: "Meter/Zentimeter, Kilogramm/Gramm, Liter/Milliliter — Übungsbeispiele aus dem Alltag.",
        core: true,
        baseball: "Wurfgeschwindigkeit in km/h, Entfernung zur Base in Metern.",
        exercises: [
          { question: "Wie viele Zentimeter sind 3 Meter?", answer: "300 cm (1 m = 100 cm, also 3 × 100 = 300 cm)" },
          { question: "Wie viele Gramm sind 2,5 Kilogramm?", answer: "2.500 g (1 kg = 1.000 g, also 2,5 × 1.000 = 2.500 g)" },
          { question: "Wie viele Milliliter sind 1,5 Liter?", answer: "1.500 ml (1 l = 1.000 ml, also 1,5 × 1.000 = 1.500 ml)" }
        ]
      },
      {
        id: "ma5",
        title: "Daten und Häufigkeit",
        desc: "Eine kleine Strichliste führen und als Diagramm darstellen.",
        core: false,
        baseball: "Strichliste der eigenen Pitches: Strikes vs. Balls in den letzten Trainings.",
        exercises: [
          { question: "Bei 10 Würfen waren 7 Strikes und 3 Balls. Wie würdest du das als Strichliste notieren?", answer: "Strikes: IIIII II (7 Striche) — Balls: III (3 Striche)" },
          { question: "Was zeigt ein Säulendiagramm besser als eine reine Zahlenliste?", answer: "Man sieht auf einen Blick, welcher Wert größer oder kleiner ist, ohne die Zahlen erst vergleichen zu müssen." },
          { question: "Wenn du 5 Trainingstage lang die Anzahl deiner Strikes zählst, was brauchst du dafür?", answer: "Eine Strichliste oder Tabelle mit einer Zeile/Spalte pro Trainingstag, in der du die Strikes jeweils zählst." }
        ]
      }
    ]
  },
  "Fr": {
    label: "Freitag",
    sub: "Deutsch & Wiederholung",
    icon: "📖",
    items: [
      {
        id: "de4",
        title: "Leseverstehen: Sachtext",
        desc: "Einen kurzen Sachtext lesen, drei Fragen dazu beantworten.",
        core: true,
        exercises: [
          { question: "Was ist der Unterschied zwischen einem Sachtext und einer Geschichte?", answer: "Ein Sachtext erklärt Fakten und Informationen, eine Geschichte erzählt ein erfundenes oder erlebtes Ereignis." },
          { question: "Was solltest du tun, wenn du ein Wort in einem Sachtext nicht verstehst?", answer: "Im Kontext (den Sätzen davor und danach) nach Hinweisen suchen oder das Wort nachschlagen." },
          { question: "Wie findest du am schnellsten die wichtigste Information in einem Absatz?", answer: "Oft steht die wichtigste Information im ersten oder letzten Satz eines Absatzes." }
        ]
      },
      {
        id: "de5",
        title: "Wortarten bestimmen",
        desc: "Nomen, Verb, Adjektiv in einem Satz markieren und benennen.",
        core: true,
        exercises: [
          { question: "Welche Wortart ist \"Ball\" im Satz \"Der Ball ist rund\"?", answer: "Nomen (Hauptwort)." },
          { question: "Welche Wortart ist \"rund\" im Satz \"Der Ball ist rund\"?", answer: "Adjektiv (Eigenschaftswort)." },
          { question: "Welche Wortart ist \"wirft\" im Satz \"Kimi wirft den Ball\"?", answer: "Verb (Tätigkeitswort)." }
        ]
      },
      {
        id: "wdh1",
        title: "Wochenrückblick",
        desc: "Welche drei Themen waren diese Woche am schwersten? Kurz notieren für die nächste Woche.",
        core: false,
        exercises: [
          { question: "Welches Thema dieser Woche fand Kimi am schwierigsten?", answer: "Individuell — hier gibt es keine feste Lösung, das soll Kimi selbst einschätzen und notieren." },
          { question: "Was hat diese Woche am meisten Spaß gemacht?", answer: "Individuell — als kleine Reflexion notieren, um Motivation und Fortschritt sichtbar zu machen." }
        ]
      }
    ]
  }
};

// ---------------------------------------------------------------
// Separater Übungsbereich, unabhängig von den Wochentagen.
// Hier sind weitere Übungsaufgaben pro Fach gesammelt, falls Kimi
// zusätzlich (oder anstatt eines bestimmten Wochentags) gezielt ein
// Fach üben möchte. Gleiche Logik wie oben: "Lösung anzeigen" per Klick.
// ---------------------------------------------------------------

const PRACTICE_AREA = {
  "Sachunterricht": {
    icon: "🧪",
    exercises: [
      { question: "Nenne drei Aggregatzustände des Wassers.", answer: "Fest (Eis), flüssig (Wasser), gasförmig (Wasserdampf)." },
      { question: "Was braucht eine Pflanze zum Wachsen?", answer: "Licht, Wasser, Nährstoffe (aus dem Boden) und Luft (Kohlendioxid)." },
      { question: "Warum trägt man im Winter mehrere dünne Schichten Kleidung statt einer dicken?", answer: "Zwischen den Schichten bildet sich isolierende Luft, die die Wärme besser im Körper hält." },
      { question: "Was ist der Unterschied zwischen einem Fluss und einem See?", answer: "Ein Fluss fließt in eine Richtung, ein See ist ein stehendes Gewässer ohne durchgehende Fließrichtung." }
    ]
  },
  "Mathematik": {
    icon: "🔢",
    exercises: [
      { question: "356 + 478 = ?", answer: "834" },
      { question: "902 − 367 = ?", answer: "535" },
      { question: "Wie viele Minuten sind 2,5 Stunden?", answer: "150 Minuten (2,5 × 60 = 150)" },
      { question: "Ein Spiel beginnt um 14:15 Uhr und dauert 105 Minuten. Wann ist es zu Ende?", answer: "16:00 Uhr (105 Minuten = 1 Stunde 45 Minuten; 14:15 + 1:45 = 16:00 Uhr)" },
      { question: "7 × 8 = ?", answer: "56" }
    ]
  },
  "Deutsch": {
    icon: "🖋️",
    exercises: [
      { question: "Setze das richtige Wort ein: \"Er ___ (laufen) schnell zur Base.\" (Präsens, 3. Person Singular)", answer: "läuft" },
      { question: "Ist \"schön\" ein Nomen, Verb oder Adjektiv?", answer: "Adjektiv." },
      { question: "Wie schreibt man richtig: \"Im Garten steht ein Baum\" — wird \"Garten\" groß- oder kleingeschrieben? Warum?", answer: "Großgeschrieben, weil es ein Nomen (Hauptwort) ist." },
      { question: "Finde das Gegenteil von \"laut\".", answer: "leise" }
    ]
  }
};
