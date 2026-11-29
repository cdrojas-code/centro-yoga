# Bitácora: estado, pendientes y procesos

Registro del lanzamiento de la web del **Centro Argentino de Yoga y Reiki** y de los procesos que usamos, para no repetir pasos y para reutilizarlos en próximos proyectos.

- Web: https://centroargentinoyogareiki.com.ar (publicada el 28/11/2026)
- Repo: `cdrojas-code/centro-yoga`, rama `main` (todo push a `main` se publica solo)
- Guía para quien edita el contenido: [GUIA-PANEL.md](GUIA-PANEL.md) · Instalación técnica: [README.md](README.md)
- Checklist de mejoras pendientes: [SEGUIMIENTO-MEJORAS.md](SEGUIMIENTO-MEJORAS.md)

> `CONTENIDO-PARA-LA-WEB.md` quedó desactualizado: era la lista previa al lanzamiento. Lo pendiente está acá.

---

## 1. Estado actual

| Sección | Estado |
|---|---|
| Inicio | Foto de fondo, línea de trayectoria, logos institucionales, galería de fotos |
| Quién soy | Texto, foto, formaciones y link al libro |
| Precios de yoga (`/precios/`) | Planes confirmados, aviso de primera clase gratis, nota con mes y año, link a los precios de Reiki |
| Horarios (`/horarios/`) | Grilla semanal (el inicio ya no muestra horarios) |
| Reiki (`/reiki/`) | Cursos con precios cruzados con el catálogo de Claudio Márquez (editable en el panel → *Reiki*) |
| Formación | Instructor de Yoga: modalidad, cursada, temario, certificación, foto y logos |
| El libro | *El camino hacia la luz*: portada, descripción, frase y compra por Mercado Libre o WhatsApp |
| Horarios | Grilla con "Maya Devi", clases de 60 minutos |
| Contacto | WhatsApp, Instagram, dirección y mapa con la ficha de Google del negocio |
| Blog | **Oculto** (interruptor en el código) |
| Reseñas | **Oculta** hasta cargar la primera reseña desde el panel |
| Google Search Console | Propiedad verificada y sitemap enviado |
| Ficha de Google Maps | Link a la web agregado |

---

## 2. Pendientes

1. **Instagram:** agregar `https://centroargentinoyogareiki.com.ar` en la bio (lo hace la dueña desde la app).
2. **Reiki:** página de cursos armada. Falta confirmar: curso de Ángeles y de Tántrico, precio de Ho'oponopono, si da sesiones (precio y duración) y la modalidad. Datos originales a pedir:
   - ¿Sesiones? Duración, precio y cómo se reservan.
   - ¿Cursos o niveles (1, 2, 3, maestría)? Frecuencia y precio.
   - Un párrafo sobre qué es el Reiki y qué esperar en la primera sesión.
   - Fotos, si hay.
   - Decidir si va como página propia (`/reiki/`, recomendado) o como sección dentro de otra página.
3. **Reseñas:** pedir a alumnas que dejen reseña en Google (link directo en la sección 4) y cargar las mejores en el panel → *Reseñas*. Copiarlas tal cual, sin editar.
4. **Talleres y eventos:** la sección está lista y vacía; se cargan desde el panel.
5. **Blog:** activarlo cuando haya textos propios (sección 3).
6. **Opcionales:**
   - Logos de la Federación y la Alianza en mejor calidad: hoy están recortados de un banner, a unos 180 px.
   - Portada del libro en más resolución: hoy mide 411 × 595 px.

---

## 3. Interruptores y dónde se cambia cada cosa

| Qué | Dónde | Cómo |
|---|---|---|
| Web en mantenimiento | `wrangler.jsonc` → `"MANTENIMIENTO"` | `"true"` / `"false"`, commit y push. Se aplica en unos 40 segundos |
| Blog visible | `src/lib/utils.ts` → `blogActivo` **y** `astro.config.mjs` → `BLOG_ACTIVO` | Los dos en `true` |
| Libro visible | Panel → *El libro* → "Mostrar el libro en la web" | Casilla |
| Reseñas visibles | Panel → *Reseñas* | Aparecen solas con la primera reseña |
| Galería del inicio | Panel → *Fotos del centro* | Agregar, sacar o reordenar (de a 3 o 6) |
| Foto de fondo de la portada | Panel → datos del centro → "Foto de fondo de la portada" | Imagen horizontal |
| Aviso "Primera clase gratis" | Panel → *Precios* → "Aviso destacado" | Vacío = se oculta |
| Nota de precios (mes y año) | Panel → *Precios* → nota | Actualizar a mano cuando cambien los precios |
| Línea de trayectoria | Panel → datos del centro → credenciales | Texto libre |
| Logos institucionales | `public/institucional/` + `src/components/Reconocimientos.astro` | Solo código |
| Verificación de Google | `src/layouts/Base.astro` → `<meta name="google-site-verification">` | **No borrar**: se pierde la verificación |

El panel tiene dos versiones: Pages CMS (`.pages.yml`) y Sveltia de respaldo (`public/admin/config.yml`). **Todo campo nuevo va en los dos.**

---

## 4. Datos de referencia

- **Ficha de Google (place ID):** `ChIJ0_YwV9nTvJURQ9Yhsazbb1w` (también en `src/data/resenas.json`)
- **Link para dejar reseña:** `https://search.google.com/local/writereview?placeid=ChIJ0_YwV9nTvJURQ9Yhsazbb1w`
- **Search Console:** propiedad de tipo "Prefijo de la URL" `https://centroargentinoyogareiki.com.ar/`, administrada con la cuenta de Google del centro. Sitemap enviado: `sitemap-index.xml`.

### Decisiones tomadas (para no volver a discutirlas)

- **Grafías de la dueña intencionales:** "Yogacharini", "Pranachiquitza", "padavis", "Grandmaster". No corregirlas.
- **Reseñas elegidas a mano**, no con la API de Google Places. La API necesita clave con facturación, trae solo 5 reseñas y no deja elegir. **No** se marcan con datos estructurados de rating: Google penaliza las reseñas elegidas por el propio negocio.
- **Teléfono visible en Contacto:** igual está dentro de todos los links de WhatsApp, así que ocultarlo no protege. La protección real está en el teléfono: verificación en dos pasos de WhatsApp y WhatsApp Business.
- **Fecha de los precios fija, no automática:** así nunca dice "vigente" un precio viejo.
- **Precio de la formación:** se consulta por WhatsApp, no se publica.

---

## 5. Proceso de desarrollo y despliegue

### Stack
- **Astro 5** (sitio estático) + **Cloudflare Worker** con Workers Builds (no Pages). El Worker sirve `dist/` y maneja el modo mantenimiento (`worker/index.js`).
- **Contenido:**
  - Markdown en `src/content/` (páginas, blog, eventos).
  - JSON en `src/data/` (sitio, precios, horarios, libro, galería, reseñas).
  - Imágenes en `public/uploads/`.
- **Panel:** Pages CMS (invitación por email) + Sveltia de respaldo (login con GitHub).

### Entorno local (esta PC)
- Node no está en el PATH. Usar el portable `%USERPROFILE%\tools\node-v22.23.4-win-x64`:
  - PowerShell: `$env:Path = "$env:USERPROFILE\tools\node-v22.23.4-win-x64;" + $env:Path`
- Después de cambiar de rama o de un `git pull` que toque `package.json`, correr **`npm install`**. Sin eso, el build falla con "Tsconfig not found astro/tsconfigs/base".
- `npm run dev -- --port 4321`: servidor local que recarga solo.
- `npx astro build`: verificación antes de subir. El aviso `The collection "eventos" does not exist or is empty` es normal mientras no haya talleres.

### Flujo de trabajo
1. Trabajar en `main` con `git pull --ff-only` primero: la dueña edita desde el panel y eso genera commits en el remoto.
2. Revisar en local (`npm run dev`) y compilar (`npx astro build`).
3. Commit con mensaje en castellano, describiendo qué cambia.
4. `git push origin main` → Workers Builds compila y publica en unos **40 segundos**.
5. Verificar en producción con `curl`: código 200 en todas las páginas, que el contenido nuevo esté y que no aparezca la página de mantenimiento.

### Publicación (salir de mantenimiento)
- Hacer **dos commits separados**: uno con el contenido y otro solo con `"MANTENIMIENTO": "false"`. Si algo sale mal, se revierte solo el segundo y la web vuelve a mantenimiento sin perder el contenido.
- Checklist después de publicar:
  - Todas las páginas responden 200.
  - `www` redirige con 301 al dominio principal.
  - `/sitemap-index.xml` y `/robots.txt` responden 200.
  - Lo oculto (blog, libro si está apagado) no aparece en el sitemap.

### Revisión de UX/UI antes de publicar
- Lanzamos un subagente con rol de experto en UX/UI y accesibilidad. Reglas:
  - Corregir solo problemas claros de CSS, marcado y accesibilidad.
  - No tocar textos de la dueña, precios ni títulos.
  - No hacer commits.
  - Entregar un reporte con lo corregido y lo no corregido, ordenado por severidad.
- Después se revisa su diff a mano. En nuestro caso no había detectado que unos párrafos quedaban debajo de un subtítulo equivocado.
- Correcciones típicas que salieron:
  - Área táctil de 44×44 px.
  - Página activa del menú marcada con algo más que color.
  - Encuadre de fotos de retrato con `object-position` arriba.
  - Seudo-encabezados en negrita convertidos en `###`.
  - `scroll-padding-top` cuando el encabezado es fijo.
  - `prefers-reduced-motion`.

---

## 6. Proceso de publicación en Google

### Search Console
1. **Cuenta correcta:** usar la cuenta de Google del negocio (la misma de la ficha de Maps).
   - Con la extensión Claude en Chrome hay que tenerla instalada **en ese perfil de Chrome**. Si hay varios perfiles, cada uno se conecta como un navegador distinto.
   - Antes de tocar nada, confirmar la cuenta revisando el botón de cuenta de Google en la página.
2. Agregar la propiedad como **"Prefijo de la URL"** (`https://dominio/`). Con la redirección de `www` al dominio principal alcanza; la de tipo "Dominio" pide un registro DNS.
3. **Verificar con "Etiqueta HTML", no con "Archivo HTML".** En Cloudflare Workers con assets, `/googleXXXX.html` se redirige con 307 a `/googleXXXX`, y la verificación por archivo falla.
   - Pegar el `<meta name="google-site-verification" ...>` en el `<head>` (aquí solo en el inicio, con `esInicio`).
   - Hacer push, esperar a que esté publicado (comprobar con `curl` que la etiqueta aparece) y tocar **Verificar**.
4. **Sitemaps** → escribir `sitemap-index.xml` → Enviar. Al principio muestra 0 páginas descubiertas; Google lo procesa en horas o días.
5. La web aparece en Google en unos días o una o dos semanas. Seguimiento en *Rendimiento* e *Indexación → Páginas*.

### Ficha de Google Maps (Perfil de Empresa)
- **Encontrar la ficha y su place ID sin API:** pedir `https://maps.google.com/maps?q=NOMBRE,+DIRECCIÓN&output=embed&hl=es` con `curl` y buscar en la respuesta `ChIJ…` (place ID) y el nombre completo del negocio.
- **Mapa embebido con la ficha:** usar `q=Nombre del negocio, dirección` en vez de solo la dirección. Así el marcador muestra el nombre del negocio.
- **"Cómo llegar":** `https://www.google.com/maps/search/?api=1&query=Nombre, dirección`. Abre la ficha con reseñas y fotos.
- **Dejar reseña:** `https://search.google.com/local/writereview?placeid=PLACE_ID`.
- **Fotos de la ficha:** no se pueden bajar con `curl`, porque Google arma la página con JavaScript. Pedir los originales al cliente; además tienen mejor calidad.
- Agregar el link de la web en la ficha y en las redes del negocio.

---

## 7. Cómo procesamos el material del cliente

| Material | Proceso |
|---|---|
| **Fotos** (WhatsApp, carpetas) | Revisarlas una por una. Copiarlas a `public/uploads/` con nombres descriptivos (`centro-meditacion.jpg`). Escribir un texto alternativo para cada una. Elegir la horizontal más luminosa para la portada. Avisar si se ven caras de terceros. |
| **Logo** (PNG) | Con Python/PIL: recortar bordes vacíos (`getbbox`), hacerlo cuadrado y generar 32, 48, 96, 180 (apple-touch, con fondo) y 512 px (`logo` en los datos estructurados). Reemplazarlo también en la página de mantenimiento. |
| **Logos dentro de un banner** | Recortar cada uno. Quitar el fondo con *flood fill* desde los bordes (píxeles claros y poco saturados) y quedarse con la región más grande, para eliminar restos de texto cercano. Suavizar el borde con un desenfoque de 0,6 px en la máscara. **Revisarlos sobre un fondo oscuro.** |
| **PDF** | Leerlo y adaptar el texto al "vos" del sitio. Marcar los términos dudosos y preguntar antes de corregir. |
| **Word (.docx)** | Extraer el texto con `zipfile` + `word/document.xml`. Para el libro escribimos una descripción propia (sin contratapa) y elegimos una frase. No incluir datos personales sensibles (por ejemplo, el nombre de un familiar fallecido). |
| **Textos dictados** | Suelen venir con errores de dictado ("angiología" → "angelología", "escénica" → "esénica"). Proponer la corrección y **confirmar con el cliente**: algunas grafías raras son intencionales. |

---

## 8. Checklist para próximos proyectos

- [ ] Lista de contenido para el cliente (fotos, bio, servicios, precios, contacto) antes de diseñar.
- [ ] Sitio en modo mantenimiento desde el primer deploy, con acceso por clave para revisar.
- [ ] Interruptores para secciones sin contenido (blog, libro, reseñas): mejor ocultas que con relleno.
- [ ] Todo el contenido editable desde el panel, con descripciones claras en cada campo.
- [ ] Antes de publicar:
  - [ ] Revisar que no quede texto de relleno ("Nombre de la profesora", "Acá va…").
  - [ ] Revisión de UX/UI y accesibilidad.
  - [ ] Probar en celular.
- [ ] Publicar en dos commits (contenido, después mantenimiento off) y verificar con `curl`.
- [ ] Search Console con la cuenta del cliente (verificación por etiqueta meta) y sitemap enviado.
- [ ] Ficha de Google Maps: link a la web, place ID, mapa y "Cómo llegar" apuntando a la ficha.
- [ ] Link de la web en Instagram y en las demás redes.
- [ ] Pedir reseñas en Google con el link directo.
