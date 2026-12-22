# Francisco Peralta — Portfolio

Astro (static) + Sanity (content) + Vercel (hosting).

## Subir fotos

1. Abrí el Studio (`npm run sanity` en local, o https://phfranmper.sanity.studio — funciona desde el celular).
2. **Categories** → elegí una (o creá una nueva) → arrastrá todas las fotos juntas al campo **Photos**.
   - Arrastrá para reordenar. Alt text y caption son opcionales (click en la foto).
   - EXIF, dimensiones y el placeholder borroso se extraen solos.
3. **Publish**. El sitio se reconstruye solo en ~1 min (ver "Deploy automático").

- **Hero**: Site Settings → Hero photos. El home las muestra a pantalla completa y va cambiando cada 6 segundos, empezando por la primera.
- **Projects** (en el sitio, "Eventos"): igual que categorías, más nombre, fecha, lugar y descripción y portada opcionales. Sin portada, los banners usan la primera foto horizontal. Cada evento tiene su página en `/projects/<slug>` y cada foto la suya en `/projects/<slug>/<foto>`.
- **Último evento** del home: el de fecha más reciente.
- **Pilotos y autos**: Drivers & cars → creá cada piloto una vez (nombre, número, escudería, marca). Después, en el evento, click en la foto → Drivers & cars → elegilo. Si cambia de equipo, número o auto, creá uno nuevo para no modificar las fotos viejas.
- **Tamaños de cada foto**: en un evento, click en la foto → Available sizes. Si no marcás ninguno, se ofrecen todos. La lista está en `src/lib/formats.ts`.
- **Consultas por fotos**: Site Settings → Info → WhatsApp (con código de país, ej. `54 9 351 123 4567`). La página de cada foto abre un mensaje con el nombre, el ID y el link de la foto. Si está vacío, la consulta va por email.
- **Orden**: categorías y proyectos se ordenan arrastrando en la lista del Studio.
- **Contacto, redes, tienda, SEO**: Site Settings → Info. Si cargás **Shop URL**, aparecen el link TIENDA en el header y el bloque de cuadros enmarcados; vacío, se ocultan.

## Idiomas y SEO

- El sitio es bilingüe: español en la raíz (`/`) e inglés en `/en/`. Cada página enlaza a su traducción (selector ES/EN en el header, `hreflang` y sitemap).
- Los textos fijos están en `src/i18n/ui.ts`.
- Los textos de Sanity tienen una variante en inglés **opcional** (campos "(English)": nombre de categoría, descripción de proyecto, tagline y descripción SEO). Si está vacía, la versión inglesa usa el texto en español.
- Los nombres de los proyectos, los títulos de prensa y los alt/caption de las fotos son de un solo idioma.
- Dominio: `https://ph.franciscoperalta.com` (configurado en `astro.config.mjs`). Genera `sitemap-index.xml`, `robots.txt`, URLs canónicas y datos estructurados (Person, WebSite, ImageGallery, BreadcrumbList).
- Cada categoría tiene su propia página (`/category/<slug>/`, `/en/category/<slug>/`) con galería y los proyectos de esa categoría. Podés escribir un **Intro text** en cada categoría del Studio (qué fotografiás y dónde): es el texto que Google lee para esa página. Si queda vacío, se genera uno automático.
- Las fotos sin alt escrito en el Studio usan "<evento>, foto N" automáticamente.

## Desarrollo

```bash
npm install
npm run dev        # sitio en http://localhost:4321
npm run sanity     # Studio en http://localhost:3333
npm run build
```

`.env` es opcional; ver `.env.example`. Si el dataset es privado, hace falta `SANITY_API_READ_TOKEN` (local y en Vercel).

## Deploy automático (una sola vez)

El sitio es estático: se genera en cada deploy. Para que publicar en Sanity actualice el sitio:

1. **Vercel** → Project → Settings → Git → **Deploy Hooks** → crear uno (branch `main`) y copiar la URL.
2. **sanity.io/manage** → proyecto `vpea4xzr` → API → **Webhooks** → Create:
   - URL: la del deploy hook
   - Dataset: `production`, Trigger on: Create / Update / Delete
   - Filter: `_type in ["category", "project", "entry", "siteSettings"]`
   - HTTP method: `POST`
3. Studio online para subir desde cualquier lado: `npm run sanity:deploy`.
