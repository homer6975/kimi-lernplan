// ============================================================
// FIREBASE-KONFIGURATION
// ============================================================
// Hier tragt ihr eure eigenen Firebase-Projektdaten ein, damit
// der Fortschritt zwischen allen Geräten (Eltern + Kimi) geteilt wird.
//
// Schritt-für-Schritt-Anleitung dazu steht in der README.md.
//
// Diese Werte sind KEINE Geheimnisse im klassischen Sinn (sie werden
// ohnehin an jeden Browser ausgeliefert, der die Seite öffnet) -
// der Zugriffsschutz erfolgt über die Firestore-Sicherheitsregeln,
// nicht über die Geheimhaltung dieser Konfiguration.
// ============================================================

const FIREBASE_CONFIG = {
  apiKey: "HIER_DEINEN_API_KEY_EINFUEGEN",
  authDomain: "HIER_DEIN_PROJEKT.firebaseapp.com",
  projectId: "HIER_DEINE_PROJEKT_ID",
  storageBucket: "HIER_DEIN_PROJEKT.appspot.com",
  messagingSenderId: "HIER_DEINE_SENDER_ID",
  appId: "HIER_DEINE_APP_ID"
};

// Eindeutiger Name für diesen Lernplan in der gemeinsamen Datenbank.
// Falls ihr später mehrere Kinder/Pläne verwalten wollt, einfach
// einen anderen Namen vergeben (z. B. "kimi-lernplan", "tom-lernplan").
const PLAN_DOCUMENT_ID = "kimi-lernplan-2026";
