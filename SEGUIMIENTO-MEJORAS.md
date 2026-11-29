# Seguimiento de mejoras

Checklist que sale de la auditoría del 29/11/2026, hecha por cuatro roles: UX Researcher, Product/UI Designer, Design System Lead y Frontend. Las prioridades consideran el impacto en las alumnas y el esfuerzo.

- Marcá `[x]` cuando algo quede **publicado y verificado en producción**, no solo hecho en local.
- Si algo se descarta, tachalo (`~~así~~`) y anotá el motivo.
- Contexto general del proyecto: [BITACORA.md](BITACORA.md).

**Referencias:** 🧑‍🔬 UX · 🎨 UI · 🧩 Design System · ⚙️ Frontend · 👩 necesita datos de la dueña

---

## Estado de publicación

Los cambios de la Prioridad 1, la página de Reiki y el menú nuevo están en la rama **`dev`** (commit `49c6434`, 29/11/2026). **Todavía no están en producción** (`main`).

- [ ] **Mostrarle los cambios al cliente y conseguir su aprobación.** Hoy solo se pueden ver en local con `npm run dev`, en http://localhost:4321.
- [ ] **Arreglar el build de vista previa de Cloudflare para `dev`.**
  - Falló el 29/11/2026 (build `a94aabf0-4105-4408-b0ce-a9501f4206a6`, Cloudflare → Workers & Pages → `centro-yoga` → Builds).
  - En local el build funciona. Sospechas:
    - el script nuevo de imágenes (`sharp` en el entorno de Cloudflare);
    - las vistas previas de ramas no están habilitadas en el worker.
  - **Resolverlo antes de pasar a `main`:** si la causa es el script de imágenes, el build de producción también va a fallar. Cloudflare mantendría la versión anterior publicada, pero los cambios no saldrían.
- [ ] **Pasar a producción:** `git switch main && git merge dev && git push origin main`. Después verificar los puntos de la Prioridad 1 en el sitio publicado y tildarlos acá.
- [ ] **Después de publicar,** pedir en Search Console que se rastree `/reiki/` (Inspección de URLs → Solicitar indexación).

---

## Prioridad 1: mayor impacto, menor esfuerzo

Hecho en local el 29/11/2026. Falta publicarlo y verificarlo en producción.

- [ ] **1.1 Mensaje de WhatsApp según la página** 🧑‍🔬
  - `Base.astro` recibe `waMensaje`. El menú y el botón flotante usan un texto propio en Reiki, Instructorado, Libro, Horarios y Precios.
  - Verificar: en cada página, abrir el botón flotante y revisar el texto prellenado.
- [ ] **1.2 "Primera clase gratis" en la portada y en Horarios** 🧑‍🔬 🎨
  - Portada: etiqueta azafrán arriba del título y botón principal "Reservar mi clase gratis".
  - Horarios: etiqueta en "Cómo empezar".
  - Solo se muestra si el panel tiene texto en Precios → "Aviso destacado".
- [ ] **1.3 Rediseño de la página de Reiki** 🎨 🧑‍🔬
  - "Reiki Usui · El camino tradicional": tres escalones. El curso completo muestra el ahorro, calculado solo ("ahorrás $ 80.500").
  - "¿Por dónde empiezo?": campo `empezar` en el panel.
  - "Otras maestrías": lista compacta. Cada renglón abre WhatsApp con ese curso y los niveles aparecen como etiqueta.
  - Cierre: "¿Tenés dudas sobre qué curso hacer?" con un solo botón de WhatsApp.
  - Panel: campos nuevos `grupo` (Usui o maestría), `niveles` y `empezar`, en los dos paneles.
- [ ] **1.4 Caché del navegador** ⚙️
  - `worker/index.js` → `conCache()`: `/_astro/*` un año (immutable); imágenes, íconos y fuentes un día. El HTML no cambia.
  - Verificar en producción: `curl -sI https://centroargentinoyogareiki.com.ar/_astro/<archivo>.css | grep -i cache-control` tiene que mostrar `max-age=31536000, immutable`.
- [ ] **1.5 Imágenes optimizadas** ⚙️
  - `scripts/imagenes.mjs` genera WebP de 480, 960 y 1600 px en `public/_opt/` (no se versiona), antes de cada `npm run dev` y `npm run build`, también en Cloudflare.
  - `src/lib/imagenes.ts` arma el `srcset`. Lo usan la galería, el retrato, la foto de "Quién soy" y de Formación, los logos institucionales y la foto de portada (con una versión más liviana en el celular).
  - Medido en local: la portada pasa de **1,86 MB a unos 630 KB** en escritorio, y menos en el celular. Los logos pasan de 223 KB a 30 KB.
  - Verificar en producción que `/_opt/uploads/…webp` responda 200. Si el build de Cloudflare falla por `sharp`, ver el log de Workers Builds.
- [ ] **1.6 Espacio para el botón flotante en el celular**
  - `.pie` con 96 px abajo, para que el botón flotante no tape el pie.

---

## Prioridad 2: mejoras importantes

- [ ] **2.1 Preguntas frecuentes** 🧑‍🔬 👩
  - Entre 6 y 8 desplegables, editables desde el panel: edad y salud, qué llevar, formas de pago, cómo recuperar clases, online o presencial, cómo llegar.
  - Versión corta para Reiki e Instructorado.
- [ ] **2.2 Banda "Qué hacemos" en la portada** 🎨 🧑‍🔬
  - Tres tarjetas con foto (Clases de yoga, Reiki, Instructorado) después de los logos.
  - Fondos alternados para darle ritmo a la página.
- [ ] **2.3 Foto de portada visible en el celular y con prioridad de carga** 🎨 ⚙️
  - En el celular el velo crema la deja casi blanca.
  - Pasarla de fondo CSS a un `<img fetchpriority="high">` con `object-fit: cover`.
- [ ] **2.4 Textos más grandes para personas mayores** 🎨
  - Mínimo de 14 px (hoy hay etiquetas de 11–12 px), cuerpo de 18 px en el celular, nombres de planes y cursos más grandes.
- [ ] **2.5 Datos estructurados para Google** ⚙️
  - `Book` en `/libro/`, `Course` + `Offer` en `/reiki/` y `/formacion/` (precio en ARS).
  - Completar `YogaStudio` con `geo`, `postalCode`, `openingHoursSpecification` y `priceRange`.
- [ ] **2.6 Destacar el Instructorado** 🎨
  - Fila de datos con íconos en la cabecera: "6 meses", "Presencial · online · mixta", "2.º sábado 10–17 h", "Inicia marzo 2027".
  - Tarjeta con foto en la portada.
- [ ] **2.7 Accesibilidad** 🧩
  - Foco visible en el pie (hoy 2,16:1; mínimo 3:1).
  - Borde de los campos del formulario de contacto (hoy 1,26:1).
  - "Reducir movimiento" en `.btn:hover` y `.wa-flotante`.
- [ ] **2.8 Sacar "talleres" de la descripción del sitio** 🧑‍🔬
  - Hasta que haya talleres cargados (`sitio.json` → `descripcion`).
- [ ] **2.9 Cierre de "Quién soy"** 🧑‍🔬
  - Agregar al final "Vení a practicar conmigo" con botones a Horarios y WhatsApp.
- [ ] **2.10 Tarjetas de precios con acción** 🎨
  - "Elegir este plan →" que abra WhatsApp con el plan elegido.
  - Precio por clase como dato secundario.
- [ ] **2.11 Logos institucionales en una sola fila en el celular** 🎨
  - 64 px de alto en lugar de 96, sin salto de línea.

---

## Prioridad 3: orden interno, sin cambios visibles

- [ ] **3.1 Tokens del sistema de diseño** 🧩
  - Radios, sombras, colores del pie, foco, z-index, alto de cabecera, escala de espaciado y de texto, con los valores actuales (sin cambio visual).
- [ ] **3.2 Componentes reutilizables** 🧩
  - `Badge`, `TarjetaOferta` (planes y cursos), `.nota`, `.cruce`, `.enlace-flecha`, `.btn--chico` y `.acciones--separadas`.
  - Eliminar los `style="…"` inline.
- [ ] **3.3 Breakpoints** 🧩
  - Pasar de 11 valores a 4: 640, 720, 900 y 1140.
- [ ] **3.4 Fuentes desde el propio sitio** ⚙️
  - Fuentes en `public/fonts/` y `inlineStylesheets: 'always'`, para sacar Google Fonts y el CSS bloqueante del camino crítico.
- [ ] **3.5 Encabezados de seguridad en el worker** ⚙️
  - HSTS, `X-Content-Type-Options`, `Referrer-Policy` y `frame-ancestors`.
- [ ] **3.6 Validar los datos del panel al compilar** ⚙️
  - Zod en `content.config.ts` para reiki, galería, libro y precios.
- [ ] **3.7 Un solo panel** ⚙️ 👩
  - Decidir entre Pages CMS y Sveltia. Hoy cada campo se define dos veces.
- [ ] **3.8 Interruptores en un solo lugar** ⚙️
  - `BLOG_ACTIVO` y `libroPublicado` están en dos archivos; pasarlos a `src/lib/flags.mjs`.
- [ ] **3.9 `color-scheme: light`** 🧩
  - Para que los navegadores con modo oscuro forzado no inviertan los colores. No se recomienda hacer un modo oscuro.
- [ ] **3.10 Detalles menores**
  - `src=""` del visor de la galería.
  - SRI en el script de Sveltia.
  - `og:image:width/height/alt`.
  - Redirecciones 301 en lugar de 307 para las URLs sin barra final.

---

## Datos pendientes de la dueña 👩

- [ ] **Sábado:** ¿la clase es a las 09:00 (como figura en el panel) o a las 10:00 (como dice el flyer)?
- [ ] **Reiki: confirmar los cursos dudosos.** Ángeles (puse Terapias Angélicas a $ 124.500), Tántrico (Kundalini Kaji Tantra a $ 124.500) y el precio de Ho'oponopono.
- [ ] **Reiki: cómo son los cursos.** Duración, modalidad (presencial u online), certificado y formas de pago.
- [ ] **Reiki: sesiones individuales.** ¿Las da? Precio y duración.
- [ ] **Preguntas frecuentes (para 2.1):** formas de pago, política de recuperación de clases, accesibilidad del lugar (escaleras), colectivos cercanos.
- [ ] **Plan "Libre":** dice "Incluye meditación". ¿Cuándo es esa clase?
- [ ] **Horario de atención** de WhatsApp para la página de Contacto.
- [ ] **Instructorado:** ¿publicar el precio o el valor de la cuota, o mantener "consultar"?
- [ ] **Instagram:** agregar el link de la web en la bio.

---

## Descartado o en revisión

- ~~Ocultar el botón flotante de WhatsApp mientras se ve otro botón~~: para el público del centro es el acceso más fácil de encontrar, y que aparezca y desaparezca confunde. En su lugar se agregó espacio abajo en el pie (1.6).
- ~~Modo oscuro~~: la marca se apoya en el crema y las fotos las sube una persona no técnica. Alcanza con `color-scheme: light` (3.9).
- ~~Unir Horarios y Precios en una sola página~~: probado el 29/11/2026 y revertido a pedido. Quedaron como páginas separadas, con links cruzados entre Precios de yoga y Reiki.
