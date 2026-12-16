# Estado del proyecto — Web de Apunta (apuntaapp.com)

> Repo: `apunta-app/web-apuntaapp` · Rama: `main` · Publicación: GitHub Pages → apuntaapp.com

**Última actualización: 2026-12-16**

---

## 2026-12-16 — Apunta Gastos: enlace de descarga directa para los anuncios

> Publicado en apuntaapp.com el 16/12/2026, con el OK de Javier.

- **`gastos/descargar/`**: mira el móvil y lo manda a su tienda. Android, Google
  Play; iPhone y iPad, App Store; ordenador u otro, `/gastos/`. Está hecha a
  mano: no la hace `hacer_web.py`, que tampoco la toca.
- **Campaña, en el enlace**: `?c=tiktok` pone `utm_campaign=tiktok` (con
  `utm_source=apuntaapp.com` y `utm_medium=anuncio`) y `ct=tiktok` (con
  `pt=129071002`). Sin `c`, «anuncio».
- **Android**: en el navegador normal, `intent://` con la ficha por https de
  reserva. Dentro de otra app (TikTok, Facebook…), `intent://` y `market://`
  desde un marco invisible y, a los 2,2 s si nada la abre, la ficha por https.
- **Si el salto falla**, quedan los dos botones, con el nombre y las insignias
  del idioma del móvil. Si cambia un nombre de la app, hay que cambiarlo
  también en esta página.
- **Puestos por Javier el 16/12/2026**: YouTube (`?c=youtube`) y Facebook
  (`?c=facebook`). Lo probó en su iPhone: abre bien la App Store. Sin probar en
  un Android real, dentro de TikTok, YouTube o Facebook.
- **Límites, medidos**: en un navegador interno que no deja abrir otras apps, la
  web de Google Play acaba en error por un salto suyo; con «atrás» se vuelve a
  los botones. Y Apple, al pasar de la web a la app del App Store, quita `ct` y
  `pt` de la dirección: no se sabe si cuenta la campaña en ese caso.

---

## 2026-12-15 (3) — Apunta Gastos: el nombre en cada idioma, las capturas de la 1.3.0 e «iOS»

> Publicado en apuntaapp.com el 15/12/2026, con el OK de Javier.

- **El nombre de la app, en su idioma en toda la página** («Apunta Expenses»,
  «Apunta Utgifter»…): título, textos, alt, pestaña y textos legales. Los
  nombres, los de la app. En español y en portugués de Brasil, «Apunta Gastos».
  Sin revisar por nativos. El asunto del correo de contacto no cambia.
  - 🔴 El título grande sale de `nombre_app` de `gastos/textos/<idioma>.json`.
    Falta cambiarlo en `tool/web/plantilla.html`, en el repo de Apunta Gastos
    (`<h1>{{nombre_app}}</h1>`): sin eso, `hacer_web.py` lo devuelve al español.
- **Capturas de la 1.3.0** en los 27 idiomas (8 de 9; el widget no cambia).
- **«iOS» en vez de «iPhone» al lado de «Android»** (lo vio Lenka): debajo del
  QR y en los Términos de Apunta Gastos, y en `autonomos.html` (QR y «¿En qué
  móviles funciona?»). La política de privacidad de Apunta Gastos sigue
  diciendo «iPhone» donde habla del seguimiento de Apple.

## 2026-12-15 (2) — Gestorías, los términos del escritorio y «lleva anuncios»

> Publicado en apuntaapp.com el 15/12/2026, con el OK de Javier.

- **`gestorias.html`, al día con la 1.2.11 del escritorio**: lo preparado el
  20/10/2026, tal como estaba (ClassicConta 6, Plan General Contable, gestor
  documental, «Cliente completo», las fichas de la Microsoft Store) y las tres
  capturas `capturas-escritorio/*-1211.png`.
- **`terminos-condiciones-escritorio.html`**: la ficha de un cliente también se
  puede crear comprándola en la Microsoft Store (tres frases, del 20/10/2026).
  «Última actualización»: 15 de diciembre de 2026.
  - 🔴 **La web y la app del escritorio tienen ahora textos distintos**: la
    copia que va dentro de la app dice lo de antes y no se ha tocado (decisión
    de Javier).
  - 🔴 **Falta el visto bueno de la abogada** a esas tres frases.
- **Apunta Gastos**: «La básica lleva anuncios», en vez de «lleva un anuncio
  pequeño abajo», en los 27 idiomas. Es `versiones_nota` de
  `gastos/textos/<idioma>.json`; las páginas las hace `hacer_web.py`. Sin
  revisar por nativos.

## 2026-12-15 — El contador y los botones marcados, también en Apunta App

> Publicado en apuntaapp.com el 15/12/2026, con el OK de Javier.

- **Contador de visitas, SOLO en las páginas del móvil** (decisión de Javier):
  `index`, `autonomos` y los tres textos legales del móvil. Es Cloudflare Web
  Analytics, sin cookies, con el mismo fichero `gastos/contador.js` y el mismo
  token que `/gastos/`. **No lo llevan** `gestorias`, los tres textos legales
  del escritorio, los manuales ni la hoja de venta.
- **Privacidad del móvil:** apartado 3.7 nuevo, con la línea del contador (la
  política solo está en español). La fecha de «Última actualización» no se ha
  cambiado. **La privacidad del escritorio no se toca.**
- **Botones marcados.** Cada página tiene un solo botón por tienda, arriba:
  - Google Play: `referrer=utm_source=apuntaapp.com, utm_medium=web,
    utm_campaign=autonomos-arriba`.
  - App Store: `ct=autonomos-arriba&mt=8&pt=129071002`.
  - Microsoft Store: `?cid=gestorias-arriba` (no es el contador). Sale en
    Partner Center, en el informe de adquisiciones (vistas y conversiones por
    identificador de campaña); cuenta si la app se adquiere en las 24 horas
    siguientes al clic.
- **Los QR no llevan marca**: son imágenes con el enlace de siempre.
- En `gastos/contador.js` solo ha cambiado el comentario: dice qué páginas lo
  llevan.
- Los cambios de `gestorias.html` y `terminos-condiciones-escritorio.html` que
  esperaban a Javier se publicaron después, el mismo día: ver «2026-12-15 (2)».

## 2026-10-06 — El Asistente de Apunta App, arreglado y al día

> Todo publicado en apuntaapp.com y comprobado con Chrome y la IA de verdad,
> en las dos páginas. (Tres commits de la tarde dicen «07/10» en el mensaje
> por error: son de hoy, 06/10.)

### Lo que se ha hecho

1. **Arreglo de los fallos que vio Javier el 05/10** (chat del móvil que
   mandaba a WhatsApp las preguntas del escritorio, el cuaderno «en Ajustes»,
   el «Perdón» + WhatsApp al corregirle, el chat que bajaba de golpe):
   - **Derivar entre páginas:** si a un chat le preguntan por la otra app,
     sale el botón «Preguntar al asistente de …», que abre la otra página con
     su chat abierto y la pregunta ya hecha; aquel la contesta solo (si
     también quisiera derivarla, WhatsApp: sin ping-pong).
   - **Scroll:** al llegar la respuesta, la pregunta queda arriba y «¿Te he
     resuelto la duda?» al final (también con respuestas cortas).
   - **Correcciones:** «no, …» con más de cuatro palabras no suma un «No» ni
     saca WhatsApp; el asistente no dice «perdón» ni «perdona».
2. **Conocimiento del asistente** (fuera del repo, `Dominio y web\Chatbot`):
   mapa de dónde está cada cosa en las dos apps, sacado de los manuales y sus
   capturas; regla de usar solo el mapa; y las respuestas de Javier:
   borrar / pasar a ingreso en el móvil (Editar gasto → tres puntitos),
   «Varios tipos de IVA» sin sumar cuotas, «Quitar» en el escritorio, botón R
   a la derecha de «Importes», enlace en «Pulsa aquí», sin consejos de
   relleno, el icono de bifurcación sin decir dónde está, y el texto de
   Javier para «¿se puede instalar en el servidor del despacho?».
3. **Portero** (Cloudflare Worker): marca `[[DERIVAR|pregunta]]` y redes de
   seguridad (quita «perdón», «disculpa la confusión», el teléfono escrito y
   los emojis). Publicado con su configuración normal (300 preguntas al día,
   vistas previas cerradas).
4. **WhatsApp con mensaje ya escrito:** el botón del chat del móvil, el del
   escritorio y el enlace de Contacto abren la conversación diciendo de dónde
   viene el cliente.
5. **Pruebas:** batería de 103 preguntas en 6 rondas y repeticiones de las
   preguntas que cambiaban (603 preguntas contra una versión de prueba, con
   su propio contador). Preguntas y respuestas en
   `Chatbot\BATERIA-PREGUNTAS-Y-RESPUESTAS.md`, para que Claude las revise.
6. **Privacidad:** los apartados 3.6 (móvil) y 4.5 (escritorio) se quedan
   como están, por decisión de Javier.

### Commits de hoy

- `f8a6858` (00:13) — el Asistente en autónomos y gestorías, y el WhatsApp en Contacto.
- `45cc845` (00:21) y `a2aba83` (00:51) — estado del 05/10 y su publicación.
- `ac753c2` — derivar a la otra página, pregunta arriba, correcciones.
- `7034873` — con una respuesta corta, los botones también a la vista.
- `2516e6f`, `c548f6c`, `9ce7d9e` — estado del proyecto.
- `e18dbf2` — WhatsApp con mensaje ya escrito.
- El commit de este cierre.

### Coste de la API hoy

Unos **1,7 $**: 1,62 $ de las baterías de prueba (medido) y unos 0,05-0,10 $
de las 21 preguntas de comprobación en apuntaapp.com (estimado). El saldo de
créditos solo se ve en console.anthropic.com.

### Pendiente

- **Manual del móvil:** falta la captura de un apunte abierto desde el
  Historial («Editar gasto») con sus tres puntitos y su menú («Pasarlo a
  ingreso», «Borrar»). No se ha tocado el manual.
- **La abogada:** el texto del aviso de la ventanita (provisional) y las
  políticas de privacidad (destinatarios y transferencias internacionales
  todavía no mencionan a Cloudflare ni a Anthropic).
- **Revisar la batería** con Claude (`Chatbot\BATERIA-PREGUNTAS-Y-RESPUESTAS.md`).
- **App de escritorio, próxima versión:** «Salir de Apunta» → «Salir de Apunta App».
- `README.md` desactualizado (dice «Sin JavaScript»).
- Vistas previas de `Chatbot\vista-previa`: tienen la ventanita antigua y ya
  no hablan con el portero (cerrado a vistas previas).

## 2026-10-05 — Textos al día con la app, «Apunta App» siempre junto y el chat

> **Publicado el 06/10/2026 a las 00:50** (publicación nº 32 de GitHub Pages),
> después de la incidencia de GitHub con Actions y Pages del 05/10 por la
> noche, que hizo fallar las publicaciones de `b1283fc` y `e61d2ce`. Los cuatro
> commits de abajo salieron juntos y se comprobaron en apuntaapp.com página por
> página. El chat se probó de verdad en las dos páginas publicadas (preguntas
> reales, botón «No», línea de Contacto): funciona.

### Commits de hoy

- `b1283fc` — **autonomos.html y textos legales del móvil, al día con la app.**
  FAQ sin «contraseña que solo tú conoces» (la única es la de la copia de
  seguridad); internet solo para comprarla, descargarla, abrirla la primera
  vez y enviar la exportación; se exporta «cuando quieras y las veces que
  quieras» (paso 3 y «Para quién»). Términos: fuera el apartado de la frase de
  recuperación de 12 palabras (apartados renumerados, 13 → 12) y su mención en
  el apartado 3. Privacidad: fuera las categorías y el botón «¿Algo no cuadra?
  Avísame». Fechas de «Última actualización» sin cambiar.
- `e61d2ce` — **«Apunta App» siempre junto, nunca «Apunta» solo**, en todas las
  páginas salvo los manuales (86 cambios en 9 páginas; «Apunta Escritorio» →
  «Apunta App Escritorio»). Se quedan como estaban, a propósito, el eslogan
  «Apunta... Y olvídate.» y las frases «El nombre "Apunta"…» de los dos avisos
  legales (es el nombre de la marca).
- `f8a6858` — **El Asistente de Apunta App** (chat) en `autonomos.html`
  (asistente de la app del móvil) y `gestorias.html` (asistente de Apunta App
  Escritorio): burbuja abajo a la derecha y línea «Pregúntale al Asistente de
  Apunta App» en Contacto. Ficheros nuevos `chat.css` y `chat.js`, sin
  librerías ni CDN. **WhatsApp +34 680 352 807** junto al correo en las dos
  secciones de Contacto. Políticas de privacidad: apartado nuevo sobre el
  asistente (3.6 en la del móvil, 4.5 en la del escritorio), con fechas sin
  cambiar.

### Cómo funciona el chat

- La web no habla con la IA directamente: le manda la conversación a un
  **portero** (Cloudflare Worker `apunta-portero`, cuenta de Cloudflare de
  javier@evolution-s.com), que guarda la clave de la API como secreto y llama
  a **Claude Haiku 4.5**. El portero solo acepta peticiones de apuntaapp.com,
  limita las preguntas (10 por minuto por persona, 300 al día en total) y no
  guarda las conversaciones.
- Lo que sabe cada asistente, el código del portero, las vistas previas y la
  documentación están **fuera de este repositorio**, en
  `Dominio y web\Chatbot` (`portero\LEEME.md`, `RESUMEN-PARA-JAVIER.md`).
- Probado de verdad contra la IA (37 preguntas, 0,128 $) y la ventanita con
  Chrome en local. **Falta comprobarlo en apuntaapp.com cuando se publique.**

### Pendiente

1. **La abogada**: el texto del aviso de la ventanita (provisional) y el
   apartado nuevo de las dos políticas de privacidad. En esas políticas, los
   apartados de destinatarios y de transferencias internacionales todavía no
   mencionan a Cloudflare ni a Anthropic.
2. **App de escritorio, próxima versión**: el botón «Salir de Apunta» → «Salir
   de Apunta App».
3. `README.md` está desactualizado (dice «Sin JavaScript» y no lista las
   páginas nuevas).

## 2026-07-10 — Activación de iOS en la web

La app de iOS ya está publicada y descargable en la App Store española
(19,99 €): https://apps.apple.com/es/app/apunta-app/id6788078139

Cambios hechos hoy y **ya en producción**:

- **Bloque iOS de descarga activado** (HERO). Antes mostraba "Próximamente en
  App Store" con un QR gris atenuado; ahora está a plena opacidad y color,
  replicando la estructura del bloque de Google Play:
  - Badge oficial de la App Store (`badge-app-store.svg`) enlazado a la ficha
    española (`apps.apple.com/es/app/apunta-app/id6788078139`,
    `target="_blank" rel="noopener"`).
  - QR verde de marca (`qr-app-store.png`, #2D5A3D) que apunta a esa misma ficha.
  - Pie de texto: "Escanea para descargar en iPhone".
  - Badge de Apple con **altura igualada a la del badge de Google Play (59px)**
    y `width: auto`, para respetar su proporción oficial sin deformarlo
    (clase `.insignia-imagen-apple`).
  - Eliminadas del CSS las reglas del atenuado gris ("Próximamente"):
    `.plataforma-proximamente` (opacity + grayscale) y `.proximamente-titulo`.
- **Borrado** el asset obsoleto `qr-ios-proximamente.png` (el QR gris que ya no
  usa nadie).
- **FAQ "¿En qué móviles funciona?"** actualizada: de "próximamente para iPhone"
  a disponible. Texto nuevo: "Apunta está disponible para Android (móviles con
  Android 8 o superior) y para iPhone (iOS 15.5 o superior)."
  (El mínimo iOS 15.5 se confirmó en el proyecto Xcode del repo de la app:
  `IPHONEOS_DEPLOYMENT_TARGET = 15.5`, coincidente con el `Podfile`.)

**Commits en producción:**
- `960f0e3` — Activar descarga iOS en la web: badge oficial App Store + QR a ficha española.
- `99680ae` — Actualizar FAQ: iOS ya disponible (iOS 15.5 o superior).

Web verificada en producción tras el despliegue de GitHub Pages. Cerrada por hoy.
