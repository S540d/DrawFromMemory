# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Rückmeldung zur Bewertung erscheint auf Spanisch, Französisch, Italienisch, Niederländisch und Polnisch jetzt in der gewählten Sprache statt auf Deutsch. Bildnamen sind dort englisch statt deutsch, weil es sie nur auf Deutsch und Englisch gibt (#434)
- **Farben folgen überall dem gewählten Design (#435):** Sprechblase von Mali, Freischalt-Hinweise und Filter-Chips nutzten feste helle Farben und blieben im Dark Mode weiß bzw. kontrastarm. Die doppelte Palette in `constants/Colors.ts` ist entfernt.

### Security

- `js-yaml`, `node-forge` und `ws` auf gepatchte Versionen; `domutils` und `parse5` befristet bis 2027-02-28 akzeptiert (nicht im App-Bundle).

## [1.10.1] - 2026-12-15 (versionCode 74)

### Changed

- App-Name unter dem Icon folgt der Gerätesprache (z. B. „Remember & Draw“ auf Englisch, „Recuerda y Dibuja“ auf Spanisch), passend zu den übersetzten Play-Store-Titeln; Datenschutzerklärung nennt alle übersetzten Namen

### Fixed

- Datenschutzerklärung nennt App („Merke und Male“, Package `com.s540d.merkeundmale`), Play-Entwicklernamen „devsven“ und Verantwortlichen (Name, Anschrift, E-Mail, Impressum) eindeutig; EN-Fassung trug noch den alten Namen „Remember and Draw“. Behebt die Play-Store-Ablehnung „Invalid Privacy policy – App or developer details don’t match“

## [1.10.0] - 2026-12-14 (versionCode 73)

### Changed

- Expo SDK 55 → 58: React Native 0.83 → 0.88, React 19.3, Skia 2.14, Reanimated 4.7, Sentry 8, expo-router 58 (#391)
- Zeichen- und Teilen-Pfade auf Skias `PathBuilder` umgestellt (in Skia 2.14 ist `SkPath` unveränderlich)
- CI und Builds laufen auf Node 22 (Mindestanforderung von Expo 58 / RN 0.88)
- Android: R8 (Code-Minify, Optimierung, Obfuskierung) und Resource-Shrinking für Release-Builds aktiviert, über `expo-build-properties` (#386). Behebt die Play-Console-Warnung „DEX-Codeoptimierung 1 % (< 25 %)“. Beim Upload die `mapping.txt` mitgeben, sonst sind Stacktraces in der Play Console unlesbar
- `app.json`: von SDK 58 abgelehnte Felder entfernt (`android.newArchEnabled`, seit RN 0.82 wirkungslos; `android.privacyPolicy` und `privacy`, nirgends gelesen), `expo-doctor`-Schema-Check grün

### Security

- `npm audit` ohne High-Findings: decode-uri-component (im App-Bundle) und zod entfallen mit SDK 58, die Audit-Allowlist ist leer
- Veraltete `metro`-Overrides (0.83.8) entfernt; SDK 58 bringt metro 0.87 ohne das image-size-Finding

## [1.9.1] - 2026-11-03 (versionCode 72)

Ersetzt 1.9.0 (versionCode 71), deren Play-Store-Veröffentlichung wegen des folgenden Absturzes abgebrochen wurde. Enthält alle Änderungen aus 1.9.0.

### Fixed

- Absturz beim App-Start auf einzelnen Android-Geräten (`connectAnimatedNodes: Animated node with tag (parent) does not exist`, gemeldet für v1.8.0 auf Android 12): Der Splash-Screen erzeugte bei jedem Re-Render neue native Animations-Knoten (#381, #382)

## [1.9.0] - 2026-11-03 (versionCode 71)

Änderungen seit der Play-Store-Version 1.8.0 (versionCode 69).

### Added

- Pause-Vorschlag nach jedem 5. abgeschlossenen Level (5, 10, 15) mit „Hauptmenü" und „Weiter" (#337)
- Impressum und Datenschutz im Über-Dialog der Einstellungen, in allen 7 Sprachen (#330)
- Micro-Animationen auf den Kern-Screens: Press-Feedback auf Kacheln und Buttons, `prefers-reduced-motion`-aware (`PressableScale`, `PulseView`)
- Auffindbarkeit außerhalb des Play Stores: Play-Store-Badge + deutsche Kurzbeschreibung im README, Web-only Install-Hinweis auf der Startseite, deutsche Keywords/Open-Graph-/JSON-LD-Auszeichnung der Landing Page
- Attributions-Parameter (`referrer` mit UTM-Tags) an allen Play-Store-Links — Installationen aus der Web-Demo werden in der Play Console als eigene Quelle sichtbar (`constants/ExternalLinks.ts`)
- Crawlbarer `<noscript>`-Inhalt der Landing Page inkl. echtem Play-Store-Link statt Expos „You need to enable JavaScript"-Platzhalter
- `docs/WEB_DISCOVERABILITY.md` — Trichter, Attribution und Rendering-Besonderheiten des Web-Builds

### Changed

- Neues App-Icon, Adaptive-Icon und Splash-Screen (Haus-Motiv statt Frosch) in ruhigerem, entsättigtem Hellblau `#A9DCEB` statt `#60D5FA`; nativer Splash über das `expo-splash-screen`-Plugin (#304, #338)
- Design-System einheitlich auf Blau statt Violett (Primärfarbe kontraststark `#0585AD`, WCAG-tauglich für Text/Buttons) (#306)
- Einstellungen thematisch gruppiert: Erscheinungsbild, Personalisieren, Elternbereich (#336)
- Startseite entschlackt: „Spiel starten" ist die einzige auffällige Aktion (ohne Dauer-Puls); Tägliche Challenge als dezenter Textlink darunter; Level/Galerie/Freies Malen als einfarbige Textlinks im Footer; Statistik als eine Textzeile statt drei Emoji-Karten; Streak-Badge und schwebende Sterne entfernt — die Serie steht nur noch in Malis Begrüßung
- Merke-Phase: dünner, einfarbiger Restzeit-Balken statt 80px-Countdown-Kreis mit Gelb/Rot-Warnfarben (war bei 3 s Anzeigezeit dauerhaft im Warnmodus)
- Replay: Die Skalierung der Zeichnung wird aus der **gesamten** Zeichnung berechnet — die Zeichnung erscheint von Anfang an in Endgröße und wandert nicht mehr mit. Fertige Pfade und Fills werden in Web und Android zwischen den Frames wiederverwendet (pro Frame höchstens 2 statt N Flood-Fills) (#366)
- Web-Zeichenfläche: Beim Malen wird nur noch der Live-Strich über einen gecachten Snapshot der fertigen Zeichnung gelegt statt bei jeder Mausbewegung alle Striche und Flood-Fills neu zu zeichnen (#358)
- Web-Install-Hinweis auf der Startseite als dezente Textzeile statt umrahmter Karte; Store-/OG-Grafik zeigt eine Denkblase mit dem Haus-Motiv des App-Icons
- Intern: `LevelImageDisplay.tsx` in einzelne Render-Dateien unter `components/levelImages/` aufgeteilt (#309); `computeFitTransform()` (#359) und `confirmDestructive()` (#360) ersetzen mehrfach kopierte Logik; Daily-Challenge-/Onboarding-Speicherung nutzt den gemeinsamen `StorageManager`-Fallback (#320); ungenutzte Dependency `react-native-svg-web` entfernt (#321)

### Fixed

- Konfetti, Jubel-Sound und Abzeichen-Prüfung blieben aus, wenn zwei Runden hintereinander dieselbe Sternzahl bekamen (#371)
- Darkmode: Strichmännchen und „Nur Umriss merken"-Modus waren auf dunklem Hintergrund unsichtbar (#335)
- „Von Level 1 neu starten" setzt den Galerie-Speicherstatus zurück (vorher blieb „In Galerie speichern" ggf. gesperrt)
- Ergebnis-Feedback wechselte bei jedem Re-Render — jetzt einmal pro Bewertung; DE/EN-Texte für 1–2 Sterne laufen nicht mehr auseinander
- Web: Füllungen verschwanden (u. a. auf dem Ergebnis-Screen), wenn die Canvas-Breite nicht ganzzahlig war; die Pixelmaße der Web-Zeichenfläche werden jetzt abgerundet
- Web/PWA-Icon (`public/apple-touch-icon.png`) und OG-Bild (`public/feature-graphic.png`) zeigten alte bzw. abgeschnittene Motive; `apple-touch-icon`-Link ohne `/DrawFromMemory`-Basispfad
- PWA-/Homescreen-Tags fehlten im Deployment (`app/+html.tsx` wird bei `web.output: "single"` nicht gerendert — Tags werden jetzt im Post-Build injiziert); `scripts/post-build.js` präfixierte `/DrawFromMemory`-Pfade doppelt; `scripts/deploy-ghpages.sh` lief ohne `post-build.js`/`update-cache-version.js`
- Sitemap listet die beiden echten Datenschutzseiten statt nur der Startseite

### Security

- Abhängigkeiten per `npm audit fix` aktualisiert (u. a. `brace-expansion`, `js-yaml`, `browserslist`, `metro`/`image-size`, `compression`, `handlebars`, `shell-quote`, `source-map-js`); CI-Audit-Gate mit befristeter Allowlist für Findings ohne Upstream-Fix (#348)

## [1.3.4] - 2026-04-21

### Fixed

- Android navigation bar overlap: `paddingBottom: insets.bottom` auf äußersten Container gesetzt, gilt für alle 3 Phasen (#143)
- TypeScript: `ColorSchemeName` Mapping in `ThemeContext.tsx`, `svgElement.props`-Cast in `LevelImageDisplay.tsx` (#133, #143)
- Native flood-fill auf alten Android-Geräten (Nexus 6 / Adreno 420): vollständige Ersetzung des Skia-Pixel-Roundtrips durch Skia Rect-Span Rendering — Fills werden als horizontale Run-Length-Spans als `<Rect>`-Elemente gerendert (#132, #138, #141)
- Scanline-Algorithmus für Flood-Fill (O(rows) statt O(pixels) Stack-Tiefe) (#130)
- Flood-Fill Speicheroptimierung: 1-Bit-Palette statt RGBA-Buffer (~20× weniger RAM) (#131)

### Security

- CI: `npm audit --audit-level=high` statt `--audit-level=moderate || true` — Pipeline blockiert jetzt bei echten Bedrohungen (#110, #144)
- Abhängigkeiten: handlebars (critical), lodash, node-forge, @xmldom/xmldom, picomatch (alle high) via `npm audit fix` behoben (#144)

## [1.3.0] - 2026-04-11

### Fixed

- Flood-fill OOM crash on low-memory Android devices: replaced `Set<number>` visited structure with `Uint8Array` bitmap (~8× smaller), check neighbours before push to prevent stack blowup (#126)

### Changed

- Result screen: compact 3-button row, canvas icon overlays for Replay/Save, shorter labels (#125)
- Standardized typography hierarchy and reduced button sizes (#116)
- `docs/private/` pattern introduced for internal docs (gitignored) (#120)

### Security

- CI: fixed `docs-privacy` false positives; tightened sensitive-filename list to real credential files (#124)
- Removed stale branches: `develop`, `testing`, all `claude/*` and `copilot/*` branches (#124)

## [1.2.6] - 2026-04-05

### Changed

- i18n refactor for SettingsModal: replace ternary strings with `t()` keys (#115)

### Fixed

- Responsive layout: proportional screen sections across all device sizes
- Fill tool flooding entire canvas instead of bounded region

### Security

- npm audit fix: flatted Prototype Pollution (high severity)

## [1.2.5] - 2026-02-xx

### Fixed

- Fill function, Settings layout and result screen (Issues #104, #105, #106)
- SafeAreaProvider, padding, and fillRadius improvements (PR suggestions)

### Tests

- Coverage increased from 34% to 48% (+45 tests) (#103)
- Responsive layout fix for small devices in Draw phase (#100, #102)

### Changed

- Removed emojis from Settings menu (#99)
- Patch updates: reanimated 4.2.2 + safe-area-context 5.7.0 (#98)

## [1.2.4] - 2026-01-xx

### Fixed

- iOS Home screen icon and app label (Issue #84, #97)
- Timer instability in Memorize phase (Issue #95, #96)
- UX adjustments for small devices (#85, #94)

## [1.2.3] - 2025-12-xx

### Fixed

- iOS Home screen icon and app label (Issue #84)
- UX adjustments for small devices (#85)

## [1.2.2] - 2025-12-xx

### Added

- Expo SDK 55 Upgrade (Step 9 of #77)
- UI Primitives: Badge, Chip, Button (Phase 5 of #90, #93)
- react-native-reanimated setup (Phase 2 of #90, #92)

## [1.2.1] - 2025-11-xx

### Added

- Sentry crash reporting — optional, only active when `EXPO_PUBLIC_SENTRY_DSN` is set (Step 8 of #77, #89)
- Platform-specific DrawingCanvas split into `.native.tsx` / `.tsx` files (Step 7 of #77, #88)

### Fixed

- Skia retry logic for delayed native module init (#87)
- Disabled Sentry source map upload for local builds

## [1.2.0] - 2025-10-xx

### Added

- Game Screen custom hooks + UX fixes (Step 6 of #77, #86)

### Fixed

- Skia load-failure fallback UI improvements (v1.1.9, Step 5, #83)
- TypeScript path aliases `@services` and `@components` (v1.1.8, Step 4 of #77, #82)
- Drawing fix: use refs to prevent stale closure in event handlers (#81)
- SVG element count validator (v1.1.7, Step 3 of #77, #80)

## [1.1.5] - 2025-09-xx

### Added

- React Hooks ESLint rules to prevent Play Store rejections (#78)
- FloodFill algorithm extracted into `FloodFillService` (Step 2/9 of Tech Debt, #79)

### Security

- Resolved high-severity vulnerabilities in minimatch and tar (#76)

## [1.1.3] - 2025-08-xx

### Fixed

- Prevented Android crash by lazy-loading Skia native modules
- Prevented Android crash by replacing SVG rendering with static element count lookup
- Aligned expo-haptics with SDK 54, removed unused expo-av

### Added

- App icon assets

[Unreleased]: https://github.com/S540d/DrawFromMemory/compare/v1.3.4...HEAD
[1.3.4]: https://github.com/S540d/DrawFromMemory/compare/v1.3.0...v1.3.4
[1.3.0]: https://github.com/S540d/DrawFromMemory/compare/v1.2.6...v1.3.0
[1.2.6]: https://github.com/S540d/DrawFromMemory/compare/v1.2.5...v1.2.6
[1.2.5]: https://github.com/S540d/DrawFromMemory/compare/v1.2.4...v1.2.5
[1.2.4]: https://github.com/S540d/DrawFromMemory/compare/v1.2.3...v1.2.4
[1.2.3]: https://github.com/S540d/DrawFromMemory/compare/v1.2.2...v1.2.3
[1.2.2]: https://github.com/S540d/DrawFromMemory/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/S540d/DrawFromMemory/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/S540d/DrawFromMemory/compare/v1.1.5...v1.2.0
[1.1.5]: https://github.com/S540d/DrawFromMemory/compare/v1.1.3...v1.1.5
[1.1.3]: https://github.com/S540d/DrawFromMemory/releases/tag/v1.1.3
