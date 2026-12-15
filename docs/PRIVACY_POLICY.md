# Datenschutzerklärung - Merke und Male

**Letzte Aktualisierung:** 15. Dezember 2026

## Übersicht

"Merke und Male" (im Folgenden "die App") ist eine Kinder-App für Gedächtnistraining. Der Schutz Ihrer Privatsphäre und insbesondere der Privatsphäre von Kindern hat für uns höchste Priorität.

## Kurz zusammengefasst

- ✅ **Keine Datensammlung**: Wir sammeln keinerlei persönliche Daten
- ✅ **Keine Weitergabe**: Es werden keine Daten an Dritte weitergegeben
- ✅ **Keine Werbung**: Die App enthält keine Werbung
- ✅ **Keine In-App-Käufe**: Die App ist komplett kostenlos
- ✅ **Kein Internet erforderlich**: Die App funktioniert vollständig offline (Sentry nur bei explizitem Build-Flag)
- ✅ **Open Source**: Der komplette Quellcode ist auf GitHub einsehbar

---

## 1. Verantwortlicher

**Verantwortlicher:** Sven Strohkark, Meisenstraße 12, 14612 Falkensee, Deutschland
**Entwickler (Google Play):** devsven
**E-Mail:** devsven@posteo.de
**Impressum:** https://s540d.github.io/impressum.html
**Weitere Kontaktmöglichkeit:** https://github.com/S540d/DrawFromMemory/issues
**App-Name:** Merke und Male (übersetzt: „Remember & Draw“ (Englisch sowie Sprachen ohne eigene Übersetzung), „Recuerda y Dibuja“ (Spanisch), „Mémorise et Dessine“ (Französisch), „Ricorda e Disegna“ (Italienisch), „Onthoud en Teken“ (Niederländisch), „Zapamiętaj i Rysuj“ (Polnisch))
**Package Name:** com.s540d.merkeundmale

---

## 2. Welche Daten werden gesammelt?

**Keine personenbezogenen Daten.**

Die App sammelt keinerlei persönliche Informationen. In Standard-Releases werden keine Daten über das Internet übertragen. Siehe Abschnitt 7 für Informationen zum optionalen Crash-Reporting.

### 2.1 Lokale Datenspeicherung

Die folgenden Daten werden **ausschließlich lokal** auf Ihrem Gerät gespeichert:

| Datentyp         | Zweck                                                                                    | Speicherort    |
| ---------------- | ---------------------------------------------------------------------------------------- | -------------- |
| Spielfortschritt | Speichern von freigeschalteten Leveln                                                    | Gerätespeicher |
| Einstellungen    | Sprache, Theme, Pinselgröße                                                              | Gerätespeicher |
| Spielsessions    | Datum, Dauer, Sterne, Level — für Eltern-Dashboard. Automatische Löschung nach 28 Tagen. | Gerätespeicher |
| Onboarding-Flag  | Merken, ob die Erst-Start-Tour abgeschlossen wurde                                       | Gerätespeicher |

**Wichtig:** Diese Daten verlassen niemals Ihr Gerät und werden nur zur Funktion der App verwendet. Das Eltern-Dashboard (hinter Eltern-Sperre erreichbar) zeigt diese lokal gespeicherten Statistiken — es findet keine Übertragung statt.

### 2.2 Keine Berechtigungen erforderlich

Die App benötigt **keine** der folgenden Berechtigungen:

- ❌ Keine Internet-Berechtigung
- ❌ Kein Zugriff auf Standort
- ❌ Kein Zugriff auf Kamera
- ❌ Kein Zugriff auf Kontakte
- ❌ Kein Zugriff auf Fotos/Medien
- ❌ Keine Telefon-Berechtigung

---

## 3. Datenweitergabe

**Es werden keine Daten weitergegeben.**

Da die App keine Daten sammelt, können auch keine Daten an Dritte weitergegeben werden.

- ❌ Keine Weitergabe an Werbenetzwerke
- ❌ Keine Weitergabe an Analyse-Dienste
- ❌ Keine Weitergabe an Social Media Plattformen
- ❌ Keine Weitergabe an den Entwickler

---

## 4. Datensicherheit

### 4.1 Lokale Datenspeicherung

Alle App-Daten werden ausschließlich im lokalen Speicher Ihres Geräts abgelegt. Diese Daten sind durch die Sicherheitsmechanismen Ihres Betriebssystems (Android/iOS) geschützt.

### 4.2 Keine Netzwerkverbindung

Die App stellt keine Verbindung zum Internet her. Es können daher keine Daten abgefangen oder kompromittiert werden.

---

## 5. Kinder-Datenschutz

Die App ist speziell für Kinder konzipiert und erfüllt die höchsten Datenschutzstandards:

### 5.1 COPPA Konformität (USA)

Die App entspricht dem Children's Online Privacy Protection Act (COPPA):

- ✅ Keine Sammlung von persönlichen Daten von Kindern unter 13 Jahren
- ✅ Keine Weitergabe von Informationen
- ✅ Keine Werbung
- ✅ Keine In-App-Käufe

### 5.2 DSGVO/GDPR Konformität (EU)

Die App entspricht der EU-Datenschutz-Grundverordnung (DSGVO):

- ✅ Keine Verarbeitung personenbezogener Daten
- ✅ Kein Profiling
- ✅ Keine automatisierte Entscheidungsfindung
- ✅ Transparente Datenschutzerklärung

### 5.3 Play Families Policy

Die App erfüllt die Google Play Families Policy für Kinder-Apps.

---

## 6. Ihre Rechte

Da die App keine personenbezogenen Daten sammelt, sind die meisten DSGVO-Rechte nicht anwendbar. Dennoch haben Sie:

### 6.1 Recht auf Löschung

**So löschen Sie alle App-Daten:**

1. **Android:** Einstellungen → Apps → Merke und Male → Speicher → Daten löschen
2. **iOS:** App deinstallieren

Durch Deinstallation der App werden alle lokal gespeicherten Daten vollständig vom Gerät entfernt.

### 6.2 Recht auf Auskunft

Da keine Daten gesammelt werden, gibt es keine Daten, über die wir Auskunft geben könnten.

---

## 7. Drittanbieter-Dienste

Die App nutzt grundsätzlich keine Drittanbieter-Dienste für Werbung, Analyse oder Social Media.

### 7.1 Optionales Crash-Reporting (Sentry)

Die App enthält eine optionale Integration von **Sentry** für Absturzberichte. Sentry ist **ausschließlich dann aktiv**, wenn die Umgebungsvariable `EXPO_PUBLIC_SENTRY_DSN` zum Zeitpunkt des Builds gesetzt ist. Bei Standard-Releases im Play Store ist diese Variable **nicht gesetzt** – Sentry ist damit vollständig deaktiviert und es werden keinerlei Daten übertragen.

Falls ein Release mit aktiviertem Sentry erstellt wird, können anonyme Absturzberichte (Stack Traces, Gerätebetriebssystem-Version, App-Version) an Server von Sentry, Inc. übermittelt werden. Diese Berichte enthalten keine personenbezogenen Daten, Gerätekennungen oder nutzergenerierte Inhalte. Die Datenschutzerklärung von Sentry ist unter https://sentry.io/privacy/ einsehbar.

Insbesondere enthält die App:

- ❌ Keine Analyse-Tools (z.B. Google Analytics, Firebase Analytics)
- ❌ Keine Werbe-Netzwerke
- ❌ Keine Social Media SDKs
- ❌ Keine Cloud-Dienste
- ⚙️ Optionales Crash-Reporting via Sentry (nur wenn per Build-Variable aktiviert)

---

## 8. Cookies und Tracking

**Die App verwendet keine Cookies oder Tracking-Technologien.**

---

## 9. Änderungen dieser Datenschutzerklärung

Wir behalten uns vor, diese Datenschutzerklärung zu aktualisieren, um Änderungen in der App oder gesetzliche Anforderungen widerzuspiegeln.

Bei wesentlichen Änderungen werden wir:

- Das Datum "Letzte Aktualisierung" oben aktualisieren
- Die neue Version auf GitHub veröffentlichen
- Nutzer ggf. beim nächsten App-Start informieren

---

## 10. Kontakt

Bei Fragen zu dieser Datenschutzerklärung können Sie uns kontaktieren:

**GitHub Issues:** https://github.com/S540d/DrawFromMemory/issues
**Website:** https://s540d.github.io/DrawFromMemory/

---

## 11. Open Source

Der komplette Quellcode der App ist auf GitHub verfügbar:

**Repository:** https://github.com/S540d/DrawFromMemory

Sie können den Code einsehen und überprüfen, dass tatsächlich keine Daten gesammelt werden.

---

## Zusammenfassung für Eltern

**"Merke und Male" ist eine sichere, werbefreie Kinder-App:**

✅ Sammelt **keine** persönlichen Daten
✅ Funktioniert **vollständig offline**
✅ Enthält **keine** Werbung
✅ Enthält **keine** In-App-Käufe
✅ Alle Daten bleiben **auf dem Gerät**
✅ **COPPA** und **DSGVO** konform
✅ **Open Source** - Code öffentlich einsehbar

Ihre Kinder können die App sicher und privat nutzen.

---

**Version:** 1.0
**Gültig ab:** 1. Februar 2026
**Sprache:** Deutsch
