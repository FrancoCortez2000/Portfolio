# Portfolio — Franco Cortez

Mi sitio personal como desarrollador Full Stack: proyectos, sobre mí, formación y contacto.

## Proyectos que muestra

Son proyectos demostrativos que hice para el portfolio.

- **[Plásticos Florida](https://plasticos-florida.vercel.app/)**: rediseño del sitio de una fábrica de productos plásticos, con catálogo y contacto. Next.js y Tailwind CSS.
- **[El Galpón](https://el-galpon-psi.vercel.app/)**: pedidos online para una hamburguesería, con carrito, seguimiento del pedido y panel de administración. JavaScript y Supabase.
- **[FABRIL](https://fabril-test.vercel.app/)**: gestión de producción, stock, compras y costos para pequeñas fábricas. Next.js, TypeScript, Supabase y PostgreSQL.

## Tecnologías

- [Next.js 16](https://nextjs.org) (App Router) y React 19
- TypeScript
- Tailwind CSS v4
- [Lenis](https://lenis.darkroom.engineering/) para el desplazamiento suave
- Vitest, Testing Library y Playwright para las pruebas

## Detalles

- **Contenido separado del diseño.** Los textos y datos están en `src/content/`, así que para actualizar el sitio no hace falta tocar los componentes.
- **Funciona sin JavaScript.** Si los scripts no cargan, el contenido se muestra igual, sin las animaciones de entrada.
- **Respeta "reducir movimiento".** Si el sistema lo tiene activado, se desactivan las animaciones y el desplazamiento suave.
- **SEO.** Metadatos, imagen para compartir en redes generada por el sitio, sitemap, robots y datos estructurados (JSON-LD).
- **Accesibilidad.** Se revisa automáticamente con axe en las pruebas de Playwright.

## Cómo correrlo

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

El sitio queda en http://localhost:3000.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm test` | Pruebas de componentes y lógica (Vitest) |
| `npm run e2e` | Pruebas de la página completa en escritorio y celular (Playwright) |
| `npm run lint` | Revisión de código con ESLint |
| `npm run check:content` | Verifica que no queden datos de ejemplo sin completar |
| `npm run capture` | Regenera las capturas de los proyectos |

La primera vez que se corren las pruebas de Playwright hay que instalar el navegador con `npx playwright install chromium`.

## Pruebas

- **Componentes y lógica:** pruebas con Vitest y Testing Library que revisan componentes y funciones por separado, sin abrir un navegador.
- **Página completa:** Playwright recorre el sitio en escritorio (1440 px) y en un celular (Pixel 7). Revisa la navegación, el contacto, el SEO, que nada se desborde entre 360 y 1440 px, la accesibilidad, el modo de movimiento reducido y el sitio sin JavaScript.

## Publicación

Está pensado para [Vercel](https://vercel.com). En producción, el build corre antes `npm run check:content`: si quedó algún dato de ejemplo, la publicación se cancela.

La variable `NEXT_PUBLIC_SITE_URL` es opcional (ver `.env.example`). Si no está, se usa la dirección que asigna Vercel.

## Estructura

```
src/
  app/          páginas, metadatos, imagen para compartir, sitemap y robots
  components/   secciones, componentes de proyectos, animaciones y UI
  content/      textos y datos del sitio
  hooks/        hooks de React
  lib/          funciones auxiliares
e2e/            pruebas de Playwright
scripts/        build para Vercel y captura de pantallas
```
