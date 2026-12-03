/**
 * The custom development page in español (original: src/i18n/en/custom-development.ts). AI draft,
 * native review pending. The form's option values stay English: only the labels are translated.
 */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Desarrollo a medida del equipo de OSMD",
  "title": "Desarrollo a medida",
  "description": "El equipo que mantiene OpenSheetMusicDisplay crea lo que OSMD aún no hace: notación, integraciones, velocidad, apps móviles, reproducción y feedback de práctica.",
  "kicker": "Desarrollo a medida",
  "h1": "Mantenemos OSMD. Contrátanos para construir lo que todavía no puede hacer.",
  "lead": "La mayoría de las empresas que nos escriben ya usan OSMD y se toparon con un límite: un caso especial de notación, una partitura que tarda demasiado en dibujarse, una función que nadie ha construido. Somos {company} en Viena, el equipo detrás de OSMD desde 2016, y construir sobre OSMD es nuestro trabajo diario.",
  "cta": "Cuéntanos tu proyecto",
  "offers": {
    "h2": "Lo que construimos para empresas",
    "items": [
      {
        "title": "Funciones que le faltan a OSMD",
        "text": "Un elemento de notación, una regla de maquetación, una exportación que tu producto necesita. Lo construimos en el propio código de OSMD y, cuando sirve a todos, pasa a formar parte de OSMD, así no tienes que mantener una copia parcheada."
      },
      {
        "title": "Integraciones",
        "text": "OSMD en tu app de React, Vue o Angular, en un web component o en un servidor que genera imágenes con Node.js sin navegador. Lo adaptamos a tus datos, a tu diseño y a los dispositivos de tus usuarios."
      },
      {
        "title": "Rendimiento",
        "text": "Medimos el rendimiento con tus partituras reales y corregimos lo que va lento. Una corrección reciente en el OSMD público: ocultar y mostrar las 2945 notas de una partitura de prueba en Firefox pasó de 5,2 segundos a 10 milisegundos ({link})."
      },
      {
        "title": "Apps móviles",
        "text": "Apps para iOS y Android con las partituras en el centro. Publicamos las nuestras desde 2015, y OSMD Native, parte de la versión para patrocinadores, lleva OSMD a proyectos de React Native, iOS y Android."
      },
      {
        "title": "Reproducción",
        "text": "El reproductor de audio de OSMD Extended, la versión para patrocinadores, reproduce la partitura mientras un cursor la sigue, y exporta WAV y MP3. Lo adaptamos a tus sonidos y a tu interfaz."
      },
      {
        "title": "Feedback de práctica",
        "text": "Una app que escucha mientras alguien toca y compara cada nota con la partitura que tiene delante, en altura y en ritmo. Compara lo que se toca con un MusicXML existente; no escribe partituras a partir de audio."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Cuatro proyectos que construimos",
    "intro": "Abajo está lo que construimos para cuatro de nuestros clientes.",
    "factsLabel": "En cifras",
    "items": [
      {
        "label": "Para OKTAV, un servicio de partituras digitales",
        "title": "Versiones para principiantes de un catálogo de piano, escritas por un agente de IA",
        "text": "El servicio quería versiones más fáciles de sus piezas de piano sin arreglar cada una a mano. Construimos un agente de IA que lee una partitura MusicXML y escribe una más sencilla, compás a compás: la melodía se mantiene, la armonía sigue al original y se cumplen las reglas del servicio para piezas de principiantes, como tonalidades con pocas alteraciones, sin grupos irregulares y como máximo tres notas a la vez por mano. Un editor puede intervenir mientras el agente trabaja. OSMD muestra el original y la versión sencilla lado a lado y reproduce ambas.",
        "facts": ["36 herramientas MusicXML con las que trabaja el agente", "11 comprobaciones que supera cada resultado antes de exportarse", "228 pruebas automatizadas"]
      },
      {
        "label": "Para MyGroove, una app de educación musical",
        "title": "Feedback sobre lo que tocan los estudiantes, en seis instrumentos",
        "text": "Los estudiantes tocan siguiendo la partitura y la app les dice qué notas tocaron bien. Desde 2022 desarrollamos el reconocimiento que hay detrás: escucha teclado, batería, bajo, guitarra, voz y percusión y compara lo que oye con la partitura, nota por nota. Para batería, percusión y guitarra entrenamos nuestros propios modelos, y en 2025 añadimos los flams.",
        "facts": ["6 instrumentos", "Desde 2022", "Modelos propios para batería, percusión y guitarra"]
      },
      {
        "label": "Para Parsons Music, una empresa musical de Hong Kong",
        "title": "Jianpu a partir del mismo MusicXML",
        "text": "El cliente necesitaba jianpu, la notación numérica, a partir de los mismos archivos MusicXML de los que obtiene la notación en pentagrama. Lo integramos en OSMD: números para los grados de la escala, puntos para la octava, subrayados para corcheas y semicorcheas, la tonalidad como \"1 = C\", articulaciones sobre los números y reproducción con el reproductor de audio de los patrocinadores. Forma parte de OSMD Extended, así que todos los patrocinadores también lo tienen.",
        "facts": ["En OSMD Extended desde 2024", "34 partituras de prueba para su grabado"]
      },
      {
        "label": "Para MARSCHPAT, partituras digitales para bandas de música",
        "title": "Particellas de banda en lectores E-Ink",
        "text": "MARSCHPAT gestiona las partituras de una banda y muestra a cada músico su particella en un lector E-Ink, una tablet o un teléfono. En 2020 construimos el renderizado para ello: una maquetación adaptada a la música de banda, y MusicXML convertido en imágenes finales para lectores E-Ink de distintos tamaños y para teléfonos y tablets, cada particella ajustada a la pantalla en la que se mostraba. También ajustamos la reproducción a la música de banda, a sus articulaciones y sonidos, para que el director y los músicos pudieran escuchar una obra mientras la preparaban."
      }
    ]
  },
  "process": {
    "h2": "Cómo funciona un proyecto",
    "steps": [
      {
        "title": "Nos escribes",
        "text": "Bastan unas líneas: qué construyes, dónde se queda corto OSMD, tus plazos. Respondemos en un plazo de dos días hábiles."
      },
      {
        "title": "Una llamada con los desarrolladores",
        "text": "Hablas con quienes escriben OSMD, no con un equipo de ventas. Revisamos juntos tus partituras y tu código."
      },
      {
        "title": "Alcance y estimación, por escrito",
        "text": "Dividido en etapas, cada una con su propio resultado, para que puedas detenerte después de cualquiera de ellas."
      }
    ]
  },
  "form": {
    "h2": "Cuéntanos tu proyecto",
    "promise": "Respondemos por correo electrónico en un plazo de dos días hábiles.",
    "orEmail": "¿Prefieres el correo? Escribe a {email}.",
    "closed": "El formulario todavía no está abierto. Mientras tanto, escribe a {email}: respondemos en un plazo de dos días hábiles.",
    "noscript": "Este formulario necesita JavaScript para su control antispam. Sin JavaScript, escribe a {email}.",
    "required": "Todos los campos son obligatorios, salvo los marcados como opcionales.",
    "firstName": "Nombre",
    "lastName": "Apellido",
    "email": "Correo electrónico",
    "confirmEmail": "Repite el correo electrónico",
    "message": "¿Qué quieres construir?",
    "messageHint": "Qué hace tu producto, dónde se queda corto OSMD, una partitura que lo muestre (basta con un enlace). Hasta 5000 caracteres.",
    "optional": "(opcional)",
    "choose": "Elige una opción",
    "projectType": "Tipo de proyecto",
    "projectTypes": [
      { "value": "feature", "label": "Una función que le falta a OSMD" },
      { "value": "integration", "label": "Integración en nuestro producto" },
      { "value": "performance", "label": "Rendimiento" },
      { "value": "mobile", "label": "Una app móvil" },
      { "value": "playback", "label": "Reproducción o exportación de audio" },
      { "value": "practice", "label": "Feedback de práctica" },
      { "value": "other", "label": "Otra cosa" }
    ],
    "timeline": "Plazo",
    "timelines": [
      { "value": "asap", "label": "Lo antes posible" },
      { "value": "quarter", "label": "En los próximos tres meses" },
      { "value": "later", "label": "Más adelante" },
      { "value": "unsure", "label": "Aún sin decidir" }
    ],
    "spamCheck": "Control antispam (Cloudflare Turnstile)",
    "spamCheckFailed": "El control antispam no pudo iniciarse, así que este formulario no se puede enviar. Puede deberse a un bloqueador de contenido: permite challenges.cloudflare.com y recarga la página, o escribe a {email}.",
    "send": "Enviar",
    "sendWaits": "Podrás enviar cuando el control antispam de arriba muestre una marca de verificación.",
    "privacy": "Usamos lo que envías solo para responderte. Más información en la {link}.",
    "privacyLink": "política de privacidad",
    "restored": "Lo que escribiste sigue en el formulario.",
    "errors": {
      "turnstile": "No se envió nada: el control antispam no había terminado. Espera a que muestre una marca de verificación y vuelve a pulsar Enviar.",
      "1": "No se envió nada: un campo obligatorio estaba vacío, la dirección de correo parece incompleta, el mensaje supera los 5000 caracteres o el control antispam lo rechazó. Revisa el formulario y vuelve a enviarlo.",
      "mismatch": "No se envió nada: las dos direcciones de correo no coinciden. Revísalas y vuelve a enviarlo.",
      "rate": "No se envió nada: recibimos cinco mensajes desde tu conexión en los últimos diez minutos. Inténtalo de nuevo en diez minutos o escribe a {email}."
    }
  },
  "sent": {
    "title": "Mensaje enviado",
    "description": "Gracias por tu mensaje sobre tu proyecto. Respondemos por correo electrónico en un plazo de dos días hábiles.",
    "h1": "Gracias, recibimos tu mensaje.",
    "text": "Respondemos por correo electrónico en un plazo de dos días hábiles. Mientras tanto, mira {link}.",
    "link": "lo que otros construyeron con OSMD"
  },
  "hireUs": {
    "h2": "¿Necesitas que OSMD haga más? Nosotros lo mantenemos.",
    "text": "Somos el equipo detrás de OSMD. Las empresas nos contratan para las funciones que le faltan a OSMD, para integraciones, apps móviles y feedback de práctica.",
    "cta": "Cuéntanos qué necesitas"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
