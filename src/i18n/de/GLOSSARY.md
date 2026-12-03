# German glossary additions

Terms the German translation chose where `src/i18n/README.md` is silent. One line each: English,
chosen, rejected (and why). Earlier choices from the pilot and wave 1 (Notenzeileneinträge,
Taktstriche for SystemLine, Auftragsentwicklung, kostenlos, Sponsoren-Repository, Stufe,
Aufwandsschätzung, Zahlungsbeleg, Feedback beim Üben, Early Access on the home page, Badge) stay.

## Guides and demos

- render (OSMD lays out and draws a score): darstellen; "setzen" when the text is about layout ("setzt die Partitur neu"); rejected: rendern (only for framework rendering, "serverseitiges Rendern", "nach jedem Rendern" for OSMD's render pass)
- lay out again: neu setzen; rejected: neu layouten
- component: Komponente; score component: Partitur-Komponente
- effect, cleanup, mount, view, listener, hook, signal input, standalone component, single-file component: kept as English loan words (Effect, Cleanup, Mount, View, Listener, Hook, Signal-Input, Standalone-Komponente, Single-File-Komponente); rejected: Nebeneffekt, Aufräumfunktion (German developers don't say them)
- unmount (Vue, Svelte): die Komponente aushängen / entfernen; rejected: unmounten
- resize observer (in prose): Resize-Observer; `ResizeObserver` stays when the API is meant
- transpose calculator: Transpose-Calculator, Intervall-Calculator; rejected: Transpositionsrechner (not what the API calls it)
- rejected (a promise): abgelehnt; rejected: verworfen
- in batches (incremental drawing): in Etappen; rejected: inkrementell (fine, but stiffer)
- engraving rules: Notensatzregeln (from the glossary's Notensatz)
- timestamp (cursor position): Zeitpunkt; rejected: Zeitstempel (reads as a date-time value)
- middle C: das eingestrichene C; rejected: mittleres C (less usual among German musicians)
- scientific pitch notation: wissenschaftliche Tonhöhennotation
- B flat major, A sharp, G sharp, A flat, D flat: B-Dur, Ais, Gis, As, Des (German note names); B flat clarinet: B-Klarinette
- concert pitch ("written a whole tone above"): "einen Ganzton höher notiert, als sie klingt"; rejected: Konzerttonhöhe
- coding assistant: Coding-Assistent; rejected: KI-Programmierassistent (longer, not what people say)
- the FAQ: die FAQ (plural; "den FAQ" in the dative)
- staff notation (control label in the demo): Notenschrift, as `demo.ts` `controls.staffNotation`
- Music Braille user guide: Anleitung zur Braille-Notenschrift, marked "(auf Englisch)" since the link goes to the English guide

## Showcase and pages

- About (showcase heading): "Über <Projekt>", as the pilot's MoonPiano
- songbook: Liederbuch; rejected: Songbook
- lead sheet: Leadsheet; rejected: Melodieblatt (rare)
- backing track: Backing-Track; rejected: Begleitspur
- horn (jazz: any wind instrument): Blasinstrument; rejected: Horn (in German the French horn only)
- first and second endings: erste und zweite Klammer; rejected: Volta (correct but less common in prose)
- spaced repetition: verteilte Wiederholung (Spaced Repetition); rejected: the English term alone
- flash card: Karteikarte; rejected: Lernkarte (fine too)
- practice log: Übetagebuch; practice streak: Übe-Serie
- tutor / teacher: Lehrkraft (neutral, needs no colon); learners: Lernende
- optical music recognition: optische Notenerkennung; rejected: OMR in German prose
- recorded take: aufgenommener Durchgang; rejected: Take
- maker (a person whose gender the English does not give): "die Person, die es gebaut hat"; rejected: der Macher
- one developer (gender not given): eine einzelne Person; rejected: ein einzelner Entwickler
- audio player (the sponsors' player page): Audio-Player; volume control mixer: Mischpult für die Lautstärke
- subscribers (WordPress plugin): Abonnent:innen
- take for a test drive: ausprobieren; rejected: eine Probefahrt machen (literal)
