---
title: OSMD y los asistentes de programación
navTitle: Asistentes de programación
seoTitle: "OSMD con Claude Code, Cursor y Copilot"
description: Un fragmento para el AGENTS.md de tu proyecto que explica a Claude Code, Cursor, Copilot y otros asistentes cómo escribir código para OSMD 3.0, más llms.txt y Context7.
sourceHash: fca77be1bb31
---

# OSMD y los asistentes de programación

Un asistente de programación escribe código de OSMD a partir de lo que leyó en su entrenamiento, y eso se escribió para OSMD 1.x y 2.x: la 3.0 es nueva. Por eso llama a `dispose()` donde la 3.0 tiene `destroy()`, configura una transposición que no hace nada sin calculadora, o recurre a una API de reproducción que el OSMD público no tiene. Unos pocos kilobytes en tu repositorio arreglan la mayor parte de eso.

## Un fragmento para AGENTS.md

[agents-snippet.md](/agents-snippet.md) contiene unos 6 KB de notas para el `AGENTS.md` de tu proyecto (o `CLAUDE.md`, o el archivo de reglas de tu editor): cargar y dibujar, el patrón de componente con `destroy()`, los errores habituales de estas guías y de las [preguntas frecuentes](/docs/faq/), dónde está la documentación y qué es gratis y qué no. Desde la carpeta de tu proyecto, añádelo al final con `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`, o ábrelo y copia lo que necesites.

Cada bloque de código que contiene es un archivo de los ejemplos que nuestra CI ejecuta contra el paquete publicado, los mismos archivos que muestran estas guías. El fragmento se genera a partir de ellos, así que vuelve a descargarlo después de cada versión de OSMD.

Por qué un archivo en tu repositorio: el asistente lo lee siempre, mientras que una herramienta o una skill solo se usa cuando al asistente se le ocurre. En la [evaluación de Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) de un agente con las nuevas API de Next.js, un índice de documentación de 8 KB en `AGENTS.md` superó todas las tareas; una skill superó el 53 %, lo mismo que sin ninguna documentación.

## Cuando el código generado no funciona

Revisa esto primero; el fragmento incluye cada punto.

- `render()` llamado antes de que se resolviera `load()`. `load()` es asíncrono.
- `osmd.zoom` en minúsculas, o un `Zoom` nuevo sin un `render()` después.
- `osmd.Sheet.Transpose` configurado sin `osmd.TransposeCalculator`: no pasa nada.
- Un componente que nunca llama a `destroy()`: la instancia anterior conserva su partitura cargada y su observador de tamaño.
- En Node.js, una importación con nombre desde el paquete: es una compilación CommonJS, consulta [Dibujar en Node.js](/docs/node/).

## llms.txt y Context7

[llms.txt](/llms.txt) enumera cada página de este sitio con su descripción, para los asistentes que lo buscan. Si tu asistente tiene el servidor MCP de [Context7](https://context7.com/), OSMD está allí como `/opensheetmusicdisplay/opensheetmusicdisplay`, leído de la rama `develop` del repositorio.

## Gratis y OSMD Extended

Todo lo del fragmento funciona con el OSMD público, gratis bajo BSD-3. El reproductor de audio, la exportación de audio, el jianpu y OSMD Native son OSMD Extended, la [versión para patrocinadores](/sponsor/), y el fragmento se lo indica al asistente.
