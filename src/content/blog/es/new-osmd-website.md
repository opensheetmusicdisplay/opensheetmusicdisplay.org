---
title: "Nuevo sitio web de OSMD: fuera de WordPress y público en GitHub"
seoTitle: "Nuevo sitio de OSMD: público en GitHub"
description: "Por qué dejamos WordPress y qué trae el nuevo sitio de OSMD, público en GitHub: documentación para OSMD 3.0, diez idiomas y una página de proyectos por pull request."
imageAlt: "La nueva página de inicio de OSMD: el título “Sheet music for your web app, straight from MusicXML.” junto a la sonatina de Clementi, dibujada en vivo por OSMD."
sourceHash: e61cb3815a8d
---

El sitio web de OSMD es nuevo. El anterior funcionó durante años con WordPress: la entrada más antigua de este blog es de marzo de 2016, y el sitio estrenó un nuevo diseño en julio de 2021.

WordPress ya no era lo bastante rápido para nosotros. Así que construimos un sitio nuevo, con páginas estáticas hechas con Astro, y trajimos las demos y 39 entradas del blog, en las direcciones que conoces.

Luego fuimos un paso más allá e hicimos público el propio sitio web. Cada página, cada guía y las pruebas que las comprueban están en [un único repositorio en GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org), para que cualquiera las lea. Así es fácil participar. ¿Construiste algo con OSMD? Muéstranoslo: tu proyecto puede entrar en la página de proyectos con un pull request. ¿Encontraste un error o una traducción que suena rara? Envía una corrección de la misma forma.

Estas son las demás novedades.

## Documentación escrita para OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) está en npm desde el 21 de noviembre, y la [documentación](/docs/) sigue esa versión. Empieza con una primera partitura y luego te da un componente para React, Vue, Angular y Svelte, el cursor, las opciones, la transposición, el renderizado en Node.js sin navegador y un fragmento para el `AGENTS.md` de tu asistente de programación. Cuando la 2.3.1 se comporta de otra forma, la página lo dice. ¿Vas a actualizar? Las [preguntas frecuentes](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) enumeran lo que puede necesitar un cambio en tu código.

Cada ejemplo de código de las guías es un archivo que nuestra CI ejecuta contra el paquete opensheetmusicdisplay tal como está en npm. El 3 de diciembre pasaron las 23 comprobaciones con la 3.0.0, y si una versión rompe un ejemplo, la siguiente ejecución se pone en rojo.

## Una partitura en vivo en la página de inicio

La página de inicio ahora muestra el propio OSMD: una sonatina de Clementi, dibujada en vivo, que puedes acercar, alejar y pasar a musicografía braille. Justo al lado del botón Reproducir se indica que es una función para patrocinadores: la reproducción está en OSMD Extended, nuestra versión para patrocinadores, y el paquete de npm no la tiene. Preferimos que lo sepas antes de instalar.

Las cuatro demos ahora comparten una página, [Demos](/demos/): la [demo para patrocinadores](/demos/sponsors-ts-demo/), la [demo de jianpu](/demos/jianpu-demo/), la [demo de musicografía braille](/demos/braille/) y la [demo pública](https://opensheetmusicdisplay.github.io/demo/) en GitHub Pages. Los enlaces antiguos a ellas, en archivos README y en hilos de foros, siguen funcionando. También `/feed/`, para tu lector de feeds.

## Cómo se compara OSMD, con una fuente en cada celda

Nos preguntan una y otra vez qué biblioteca elegir. La página [Cómo se compara OSMD](/compare/) pone OSMD junto a VexFlow, Verovio, alphaTab y abcjs en 13 filas: formatos de entrada, maquetación, reproducción, musicografía braille, licencia, renderizado sin navegador, tablatura, jianpu (notación numérica) y más.

Mantenemos una de las cinco, así que tienes todos los motivos para desconfiar. Por eso cada celda enlaza la documentación o el código del propio proyecto, y por eso la página dice sin rodeos en qué van por delante los demás: alphaTab dibuja jianpu y reproduce la música, las dos cosas gratis; abcjs reproduce gratis, y en OSMD ambas cosas están en la versión para patrocinadores. Si mantienes una de las otras cuatro y una celda está mal, escríbenos y la corregimos en el plazo de una semana.

## Diez idiomas, documentación incluida

El sitio está en inglés, alemán, español, portugués, francés, italiano, polaco, chino, japonés y coreano: la documentación y las preguntas frecuentes, la comparativa, las demos, la página de proyectos, “Sobre nosotros” y las páginas de patrocinio, desarrollo a medida y comunidad. Las páginas legales siguen en inglés, y también la mayor parte del blog. Cada traducción registra de qué versión en inglés se hizo, y nuestras pruebas fallan cuando el inglés avanza sin ella.

Las traducciones empezaron como borradores hechos con IA. Si una de ellas está en tu idioma y una frase suena rara, la [página de la comunidad](/community/) explica cómo enviar una corrección.

## Lo que todavía falta

La licencia de empresa de la página de patrocinio todavía no tiene pago en línea; hasta que se habilite, te enviamos una factura si la pides. Y el muro de patrocinadores espera su primer logo. Los logos aparecen a partir del nivel Music Developer.

## Muéstranos lo que construiste

Si tu app o tu sitio web dibuja partituras con OSMD, nos encantaría verlo en la [página de proyectos](/showcase/). Hoy incluye doce proyectos, agrupados en aprendizaje, práctica e investigación. Investigación tiene por ahora una entrada; composición y accesibilidad, ninguna. Ahí es donde más nos gustaría saber de ti.

[Así añades el tuyo](/showcase/submit/): un archivo Markdown, una captura de pantalla y tu logo, enviados como pull request. La compilación del sitio comprueba los campos, y nosotros probamos tu proyecto y respondemos en el pull request, a menudo con un consejo o dos que salen de las pruebas. Recibes una página con un enlace a tu proyecto. ¿No tienes cuenta de GitHub? Escribe a support@opensheetmusicdisplay.org y lo añadimos por ti.

Esperamos que te guste el nuevo sitio 🙂
