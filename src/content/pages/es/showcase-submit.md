---
title: Añade tu proyecto a la página de proyectos
seoTitle: "Añade tu proyecto a Hecho con OSMD"
description: Cómo incluir tu app, sitio web o proyecto de investigación en la página de proyectos de OpenSheetMusicDisplay con un pull request, qué comprobamos y qué recibes.
sourceHash: f3b1f6b62006
---

# Añade tu proyecto

La página de proyectos vive en el repositorio de este sitio en GitHub. Tu entrada es un archivo Markdown, una captura de pantalla y tu logo, enviados como pull request. Lo leemos, probamos tu proyecto y respondemos en el pull request.

## Qué necesitas

- Un proyecto que esté **en línea y sea público**: un sitio web, una app en una tienda o un repositorio que la gente pueda ejecutar.
- **OSMD funcionando a la vista**: una captura de pantalla en la que se vean las partituras de OSMD, de al menos 1000 px de ancho. Va en la página de tu proyecto.
- **Tu logo**, para tu tarjeta en la página de proyectos y en la página de inicio: SVG, o PNG de al menos 192 px de alto, que se lea bien sobre fondo blanco. Sin logo, la tarjeta muestra solo el nombre y la descripción de tu proyecto.
- Una cuenta de GitHub. ¿No tienes cuenta? Escribe a [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) y lo añadimos por ti.

## Tres pasos

1. En el repositorio, copia `src/content/showcase/_template.md` a `src/content/showcase/your-project.md` (en minúsculas, con guiones).
2. Completa los campos, escribe unos cuantos párrafos y pon tu captura de pantalla y tu logo en `src/assets/showcase/`.
3. Abre el pull request. La compilación comprueba cada campo y el tamaño de la imagen; una comprobación en rojo te dice qué corregir.

Puedes hacer todo esto en el navegador: el botón "Add file" de GitHub crea el archivo en tu propio fork y te ofrece abrir el pull request.

## Qué comprobamos

- Que funciona y que usa OSMD como dice la entrada.
- Que el texto describe el proyecto, no es un discurso de ventas, y no afirma nada sobre OSMD que el código no respalde.
- Que nada en él requiere iniciar sesión para entenderse.

## Qué recibes

- Una página en `opensheetmusicdisplay.org/showcase/your-project/` con un enlace a tu proyecto.
- Una breve revisión del equipo de OSMD: opciones de maquetación y consejos de rendimiento o accesibilidad que detectamos al probarlo.
- Una publicación sobre tu proyecto en nuestros canales, si quieres.

Los proyectos que patrocinan OSMD llevan una insignia de patrocinador y aparecen primero en su categoría. Comprobamos los enlaces; un proyecto que deja de estar en línea sale de la página de proyectos.
