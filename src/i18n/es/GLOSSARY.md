# Glosario: español (`es`)

Terms this language chose where the glossary in `src/i18n/README.md` is silent. One line each:
English, the Spanish choice, the alternative rejected and why. Neutral Spanish leaning Latin
American, tú. Later workers in this language: keep these, or change them everywhere at once.

## From wave 1 (sponsor, custom development, community, showcase, home, frame)

- build (OSMD Extended, "the sponsors' build"): versión (la versión para patrocinadores); rejected "build" (anglicism for non-developers)
- tier: nivel; rejected plan
- checkout: pago en línea; rejected checkout, caja
- invoice payment: pagar contra factura; rejected "pagar con factura" (reads as getting a receipt)
- a say in its priorities: voz en sus prioridades; rejected voto (stronger)
- issue / bug: issue / bug (developer usage); rejected incidencia (Spain only), error (clashes with form errors)
- practice feedback / feedback: feedback (de práctica); rejected retroalimentación (long, formal)
- spam check: control antispam; tick: marca de verificación; rejected palomita (Mexico only)
- tuplets: grupos irregulares; rejected tresillos (one kind only)
- newsletter: boletín; rejected newsletter
- render (prose): dibujar; rejected renderizar in running prose
- profile (performance): medir el rendimiento; rejected perfilar

## Added in wave 2

- renderer: renderizador; rejected "programa de dibujo" (developers say renderizador)
- server-side rendering / server-rendered: renderizado en el servidor; rejected "dibujado en el servidor" (not the term developers search for)
- incremental rendering (demo control): renderizado incremental; rejected dibujado incremental
- a render (noun, "after every render"): un dibujado; rejected un render
- lay out / layout: maquetar / maquetación; rejected diseño (reads as visual design), disposición
- patched VexFlow 1.2.93: VexFlow 1.2.93 con parches; rejected "VexFlow 1.2.93 parcheado" (sounds sloppy), never bifurcación or fork
- build (npm package, "inside OSMD's build", "browser build", "CommonJS build"): compilación; for the browser file: versión para el navegador; rejected build
- None found (comparison cells): No se encontró; rejected "Ninguno encontrado" (needs a gender), "Sin resultados" (sounds like a search page)
- closed-source apps OK: apps de código cerrado permitidas; rejected "OK" (too casual for a licence cell)
- headless, on a server / headless (showcase use): sin navegador; rejected headless (opaque outside developer circles)
- hosted (player, service): alojado; rejected hospedado (also correct, less common in tech)
- embed (a player): insertar; rejected embeber (anglicism), incrustar kept only for the demo's "embedded mode" parameter (modo incrustado)
- pipelines (Python, C++): flujos de procesamiento; rejected pipelines
- bindings: bindings; rejected enlaces (clashes with links)
- timestamp (cursor position): instante de tiempo; in the FAQ "marcas de tiempo" for timestamps read from the score; rejected timestamp
- whole notes (unit of CurrentEnrolledTimestamp): redondas; rejected notas enteras
- scientific pitch notation: notación científica de alturas; middle C: do central
- note names in prose: do, re, mi with sostenido / bemol (or ♯ / ♭ where the English uses symbols); code names (C4, A_P) stay
- key signature: armadura; key: tonalidad
- concert pitch: sonido real; rejected "afinación de concierto" (ambiguous with A = 440)
- slurs across staves: ligaduras de expresión entre pentagramas; rejected ligaduras (also means ties)
- sostenuto pedal: pedal tonal (sostenuto); rejected pedal de sostenido (clashes with the sustain pedal)
- count-in: cuenta previa; rejected claqueta (Spain only), conteo
- mixer: mezclador; loop: bucle; tempo ramp: rampa de tempo
- bounding boxes: cajas delimitadoras; rejected cuadros delimitadores
- SystemLine (debug box): líneas de sistema, as the English label; the class draws barlines
- Endless (page size label): Continuo; the parameter value Endless stays English where it is a value
- portrait / landscape: vertical / horizontal; Letter: Carta (the Latin American name of the paper size)
- Sample (demo menu): Ejemplo; rejected Muestra (clashes with sound samples, which are "muestras")
- Good to know (demo heading): Conviene saber; rejected "Bueno saberlo" (calque)
- sight reading: lectura a primera vista
- flash cards: tarjetas de estudio; rejected flashcards
- lead sheet: lead sheet (jazz usage); rejected "partitura guía" (not used by musicians)
- backing track: pista de acompañamiento; setlist: setlist
- horn (ScrollPlayer, jazz slang): instrumento de viento; rejected instrumento de metal (narrower than the English)
- coach (AI practice coach): coach; rejected entrenador (sounds like sports)
- maintainers: mantenedores; rejected mantenedoras/es split (generic masculine is used across the site)
- the showcase (page): la página de proyectos; the folder `showcase` stays in paths
- About (showcase entry heading): Sobre <name>, as the German pilot names the project; How it uses OSMD: Cómo usa OSMD
- Listed since: En la lista desde; Made by: Creado por; From: País
- Public, no licence: Público, sin licencia
- Start (docs group): Empezar, as home.ts; rejected Inicio (the breadcrumb's home link)
- Questions developers ask: Preguntas de desarrolladores; FAQ in a title: FAQ
- coding assistants: asistentes de programación; rejected asistentes de código; skill (agent): skill
- snippet: fragmento; rejected snippet
- video: video (Latin American); rejected vídeo (Spain)
- laptop: portátil; rejected laptop, computadora portátil (long)
- dates: "21 de noviembre de 2026" in prose; ISO dates stay where the English uses them

## Numbers

- Decimal comma in prose (1,25 veces, 0,8, 5,2 segundos), as the site's number locale prints counts
- Thousands as the site's counts print them for 5 digits and more (32.767 píxeles); four digits without separator (1000 px, 5000 caracteres)
- Percent with a space: 53 %, 100 %
- A price quoted from another product (Soundslice) in the site's dollar form: 100 US$; "50 centavos de dólar"
