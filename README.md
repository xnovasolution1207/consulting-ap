# AP Consulting Group — Plataforma web (React + Vite)

Sitio web corporativo **multipágina**, en español, orientado a la conversión, para
**AP Consulting Group** (capacitaciones, seminarios y consultoría). React 18 + Vite +
React Router. Todas las páginas existen y todos los botones funcionan.

## Cómo ejecutar

`node`/`npm` están en `C:\Program Files\nodejs` y pueden no estar en el PATH.
Lo más fácil: doble clic en **`dev.cmd`**. O en PowerShell:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm install      # solo la primera vez
npm run dev      # desarrollo -> http://localhost:5173
npm run build    # producción -> dist/
npm run preview  # sirve el build de producción
```

## Páginas (rutas)

| Ruta | Página | Función principal |
|------|--------|-------------------|
| `/` | Inicio | Hero, servicios, planes, testimonios, recursos y formulario |
| `/nosotros` | Nosotros | Historia, valores, proceso, beneficios, testimonios |
| `/servicios` | Servicios | Listado de los 6 servicios (tarjetas que enlazan al detalle) |
| `/servicios/:slug` | Detalle de servicio | Descripción, qué incluye, para quién, CTA + otros servicios |
| `/planes` | Planes | Precios con **toggle mensual/anual** + FAQ desplegable |
| `/recursos` | Recursos | Listado de artículos (tarjetas que enlazan al artículo) |
| `/recursos/:slug` | Artículo | Contenido + "Sigue leyendo" + CTA |
| `/contacto` | Contacto | Tarjetas de contacto + formulario funcional |
| `*` | 404 | Página no encontrada con enlace al inicio |

Las rutas usan `BrowserRouter`. Para hosting estático se incluye `vercel.json` y
`public/_redirects` (Netlify) para que el refresco de URLs profundas funcione.

## Funciones que operan

- **Navegación**: header y footer con enlaces reales (`react-router`), ítem activo
  resaltado, menú móvil deslizante.
- **Formulario de contacto**: arma un mensaje y lo envía por **WhatsApp** (`wa.me`) o por
  **correo** (`mailto:`). Los chips de servicio son seleccionables. Lee `?plan=` / `?servicio=`
  de la URL para prellenarse (los botones de planes y servicios lo aprovechan).
- **Toggle de planes**: cambia entre precio mensual y anual en vivo.
- **FAQ**: acordeón desplegable en `/planes`.
- **Newsletter** (footer): envía la suscripción por WhatsApp.
- **WhatsApp**: botón flotante en todas las páginas + CTAs.
- **404** y `ScrollToTop` en cada cambio de ruta.

## Dónde se edita el contenido

- **`src/config.js`** — datos de contacto y marca (WhatsApp, correo, redes). ⚠️ Aún con
  valores `TODO` de ejemplo: reemplázalos por los reales.
- **`src/data/services.js`** — los 6 servicios y su contenido.
- **`src/data/plans.js`** — los planes y precios.
- **`src/data/posts.js`** — los artículos de Recursos.
- **`src/data/nav.js`** — los ítems de navegación.
- **`src/styles/custom.css`** — estilos propios de AP (acento verde `#84c225`).

## Estructura

- `src/main.jsx` — monta `BrowserRouter`.
- `src/App.jsx` — layout (header, rutas, footer, WhatsApp, scroll-to-top) + init de AOS.
- `src/pages/` — una por ruta.
- `src/components/` — secciones reutilizables (hero, servicios, planes, etc.), header,
  menú móvil, footer, `PageHero`, `WhatsAppFloat`.
- `src/data/` — contenido editable.
- `public/assets/` — imágenes. `public/_next/static/media/` — fuentes y fondos.

> Las imágenes de servicios/artículos/testimonios son de ejemplo (de la plantilla base);
> reemplázalas en `public/assets/` por las reales del cliente cuando estén disponibles.
