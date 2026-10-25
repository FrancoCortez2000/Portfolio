# Portfolio «A medida» — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir el portfolio one page «A medida» descrito en el spec, etapas 1 a 6: base, hero, proyectos, servicios y sobre mí, contacto y pulido.

**Architecture:** Next.js 16 (App Router) con una sola ruta `/` compuesta por secciones que son server components; solo son client components las piezas interactivas (encabezado, menú móvil, apariciones, medidas en vivo, copiar email, formulario, scroll suave). El contenido vive en archivos tipados en `src/content/`, la lógica pura en `src/lib/` con tests unitarios (Vitest) y el comportamiento en el navegador se prueba con Playwright.

**Tech Stack:** Node 24, npm 11, Next.js 16.4.3, React 19, TypeScript, Tailwind CSS 4, Lenis 1.3.27, Zod 4.6.7, Resend 6.34.1, Vitest 5.0.5 + Testing Library + jsdom, Playwright 1.64.1 + @axe-core/playwright.

**Spec:** `docs/superpowers/specs/2026-10-23-portfolio-design.md`

**Alcance:** etapas 1–6 del §9 del spec. Los casos de estudio y la versión en inglés van en planes posteriores; el modo plano se descartó. Cada etapa termina con un **checkpoint**: se le muestra al usuario (capturas de escritorio 1440 px y móvil 390 px) y se espera su visto bueno. Sus ajustes pueden modificar las tareas siguientes.

**Revisión 2026-10-24 (checkpoint de la Etapa 2):** el usuario pidió una estética limpia (spec §5.3). Se borraron `GridLines`, `Dimension` y `SectionLabel`; las Tareas 3 y 4 quedan como registro de lo que se hizo y se revisó. De la Tarea 6 en adelante: sin retícula, cotas, rótulos numerados de sección, `FIG.` ni acentos en cursiva en los títulos (en Contacto se decide en la Etapa 5). Los títulos de sección son `RevealText as="h2"` simples.

**Revisión 2026-10-25 (checkpoint de la Etapa 4):** se quitaron la sección Servicios y «Cómo trabajo» (`services.ts`, `Services.tsx` y su test, el enlace del menú y el id `servicios`); lo que ofrece va en el párrafo de Sobre mí. `SkillGroup.name` pasa a `'Desarrollo Frontend' | 'Desarrollo Backend' | 'Herramientas y DevOps'` con las habilidades que dio el usuario. `site.name` = `'Franco Cortez'`. La Tarea 7 queda como registro de lo que se hizo y se revisó.

**Revisión 2026-10-25 (checkpoint de la Etapa 5):** Contacto se rehízo con la estructura de una captura del usuario (spec §6.5), sin formulario. Se borraron `ContactForm`, `contact-schema`, `send-contact-email`, `/api/contact` y sus tests, las dependencias `zod` y `resend`, las variables de Resend de `.env.example` y la fuente Fraunces (quedan tres fuentes). `site` suma `location: string | null`. `CopyButton` pasa a `{ value, className? }` con nombre accesible fijo «Copiar email». Las Tareas 8 y 9 quedan como registro de lo que se hizo y se revisó.

## Global Constraints

- Idioma: español rioplatense con voseo; `<html lang="es-AR">`.
- Contenido real únicamente: todo dato faltante es un marcador entre corchetes (`[Tu nombre]`), nunca texto verosímil inventado. No se toma nada de francoleone.com.ar.
- El Galpón se presenta como proyecto demostrativo.
- Colores: `papel #F2EEE6`, `tinta #151412`, `azul #2B3BFF`, `linea #CFC8BB`, `tinta-suave #575551` (6,4:1 sobre papel), `azul-claro #8C96FF` (acento sobre fondo tinta, 6,9:1).
- Fuentes (`next/font/google`, subset `latin`, `display: 'swap'`): Bricolage Grotesque (display), Fraunces itálica (acento), Instrument Sans (texto), JetBrains Mono (anotaciones).
- Movimiento: solo `transform` y `opacity`, con la curva `cubic-bezier(.22,1,.36,1)`. Con `prefers-reduced-motion: reduce` no hay Lenis ni desplazamientos, y todo aparece directamente.
- Sin JavaScript el contenido es visible: las apariciones solo ocultan contenido bajo `html.js`.
- Contraste AA en texto; bordes de campos de formulario ≥ 3:1; foco visible (outline de 2 px azul, azul-claro sobre fondo tinta).
- Ancho mínimo 360 px sin scroll horizontal.
- Enlaces externos: `target="_blank" rel="noopener noreferrer"` más el texto accesible "(se abre en una pestaña nueva)".
- Como máximo 4 proyectos destacados.
- La URL base sale solo de `getSiteUrl()`.
- Ids de sección: `inicio`, `proyectos`, `servicios`, `sobre-mi`, `contacto`; el título de cada sección lleva el id `<id>-title`.
- Lighthouse móvil ≥ 90 en Performance, Accessibility, Best Practices y SEO.
- Commits: Conventional Commits en inglés, cuyo mensaje termina con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Navegación por anclas con el encabezado fijo** (clic en el menú y carga directa de `/#proyectos`): el título de la sección queda visible debajo del encabezado. → Task 2, `e2e/navigation.spec.ts`.
2. **JavaScript deshabilitado o lento:** titulares y proyectos visibles igual. → Task 4, `e2e/no-js.spec.ts`.
3. **Pantallas de 360 px con palabras largas** en display o mono ("PLÁSTICOS FLORIDA", "Desarrollo"): sin desborde horizontal. → reglas de corte en Task 1; barrido en Task 11.
4. **Dispositivos táctiles:** nada importante depende del hover (scroll de captura, vista previa del índice). → Task 6, test e2e del proyecto `mobile`.
5. **Marcadores que llegan a producción:** `npm run check:content` falla si quedan `[...]`. → test en Task 5 (ampliado en Task 7); verificación en Task 11.

---

## Etapa 1 — Base

### Task 1: Proyecto, herramientas y tokens visuales

**Files:**
- Create (scaffold): `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `AGENTS.md`, `.gitignore`
- Create: `src/lib/fonts.ts`, `src/lib/site-url.ts`, `src/lib/site-url.test.ts`, `vitest.config.mts`, `vitest.setup.ts`, `src/test/observers.ts`, `playwright.config.ts`, `e2e/base.spec.ts`, `.env.example`

**Interfaces:**
- Produces:
  - `getSiteUrl(): string` en `src/lib/site-url.ts` (sin barra final).
  - Utilidades de Tailwind: `bg-papel`, `text-tinta`, `text-azul`, `border-linea`, `text-tinta-suave`, `text-azul-claro`, `font-display`, `font-serif`, `font-sans`, `font-mono`, `ease-plano`, `text-hero`, `text-section`.
  - Variable CSS `--header-h: 4.5rem` (72 px).
  - Helpers de test en `src/test/observers.ts`: `triggerIntersection(target: Element, isIntersecting: boolean)` y `triggerResize(target: Element, width: number)`.
  - Scripts npm: `dev`, `build`, `start`, `lint`, `test`, `test:watch`, `e2e`.

- [ ] **Step 1: Generar el proyecto en una carpeta temporal.** "Portfolio" no es un nombre válido para npm, así que el scaffold se hace aparte:

```bash
npx create-next-app@16.4.3 scaffold-tmp --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --empty --skip-install --disable-git --no-agent-feedback --yes
```

Mover todo el contenido de `scaffold-tmp/` (incluidos los archivos ocultos) a la raíz, borrar `scaffold-tmp/`, poner `"name": "portfolio"` en `package.json` y correr `npm install`. Si `--empty` no incluyó Tailwind, instalar `tailwindcss` y `@tailwindcss/postcss` y crear `postcss.config.mjs` según la guía de Next 16.

- [ ] **Step 2: Instalar dependencias**

```bash
npm i lenis@1.3.27 zod@4.6.7 resend@6.34.1
npm i -D vitest@5.0.5 @vitejs/plugin-react@6.1.2 vite-tsconfig-paths@6.1.1 jsdom@30.1.3 @testing-library/react@16.3.3 @testing-library/user-event@14.6.8 @testing-library/jest-dom@7.0.1 @playwright/test@1.64.1 @axe-core/playwright@4.14.0 cross-env@10.1.0
npx playwright install chromium
```

Si npm reporta un conflicto de peers, usar la última versión compatible y anotarlo en el mensaje de commit.

- [ ] **Step 3: Iniciar git y commitear el scaffold**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js 16 project"
```

- [ ] **Step 4: Configurar Vitest.**
  - `vitest.config.mts`: plugins `react()` y `tsconfigPaths()`; `environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`, `include: ['src/**/*.test.{ts,tsx}']`.
  - `vitest.setup.ts`: importa `@testing-library/jest-dom/vitest` y `src/test/observers.ts`.
  - `src/test/observers.ts`: instala mocks globales de `IntersectionObserver`, `ResizeObserver` y `matchMedia` (por defecto `matches: false`) y exporta los dos helpers de Interfaces.
  - Scripts: `"test": "vitest run"`, `"test:watch": "vitest"`.

- [ ] **Step 5: Escribir el test que falla, `src/lib/site-url.test.ts`**

```ts
describe('getSiteUrl', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('uses NEXT_PUBLIC_SITE_URL without trailing slash', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com/');
    expect(getSiteUrl()).toBe('https://example.com');
  });
  it('falls back to the Vercel production URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'portfolio.vercel.app');
    expect(getSiteUrl()).toBe('https://portfolio.vercel.app');
  });
  it('falls back to localhost', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '');
    expect(getSiteUrl()).toBe('http://localhost:3000');
  });
});
```

- [ ] **Step 6: Correr `npx vitest run src/lib/site-url.test.ts`.** Esperado: FAIL (no existe el módulo).

- [ ] **Step 7: Implementar `getSiteUrl(): string` en `src/lib/site-url.ts`** con el orden de prioridad de los tests.

- [ ] **Step 8: Correr `npx vitest run src/lib/site-url.test.ts`.** Esperado: PASS (3 tests).

- [ ] **Step 9: Configurar Playwright.**
  - `playwright.config.ts`: `testDir: 'e2e'`, `baseURL: 'http://localhost:3100'`.
  - Proyectos: `desktop` (chromium, viewport 1440×900) y `mobile` (`devices['Pixel 7']`).
  - `webServer`: comando `process.env.E2E_PROD ? 'npm run build && npm run start -- -p 3100' : 'npm run dev -- -p 3100'`, `url: 'http://localhost:3100'`, `reuseExistingServer: true`, `timeout: 180_000`.
  - Script: `"e2e": "playwright test"`.

- [ ] **Step 10: Escribir el test e2e que falla, `e2e/base.spec.ts`**

```ts
test('html is Spanish and uses the papel background', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(242, 238, 230)');
});
```

- [ ] **Step 11: Correr `npx playwright test e2e/base.spec.ts`.** Esperado: FAIL (`lang` es `en`).

- [ ] **Step 12: Implementar tokens, fuentes y layout.**
  - `src/app/globals.css`:
    - `@import "tailwindcss";` y un bloque `@theme` con:
      - los seis colores de Global Constraints como `--color-*`;
      - las familias `--font-display`, `--font-serif`, `--font-sans` y `--font-mono`, apuntando a `var(--font-bricolage)`, `var(--font-fraunces)`, `var(--font-instrument)` y `var(--font-jetbrains)` con fallback de sistema;
      - `--ease-plano: cubic-bezier(.22,1,.36,1)`;
      - `--text-hero: clamp(3.5rem, 11vw, 10rem)` y `--text-section: clamp(2.5rem, 6vw, 5.5rem)`.
    - Capa base:
      - `:root { --header-h: 4.5rem }`.
      - Cuerpo en `font-sans`, 1.0625rem, interlineado 1.6.
      - `h1, h2, h3`: `overflow-wrap: anywhere; hyphens: auto; text-wrap: balance`.
      - `:focus-visible`: outline de 2 px azul con offset de 3 px.
      - `scroll-behavior: smooth` dentro de `@media (prefers-reduced-motion: no-preference)`.
  - `src/lib/fonts.ts`: las cuatro fuentes de `next/font/google` con `variable` igual a `--font-bricolage`, `--font-fraunces`, `--font-instrument` y `--font-jetbrains`. Fraunces con `style: ['italic']`. Exporta `fontVariables: string`.
  - `src/app/layout.tsx`:
    - `<html lang="es-AR" className={fontVariables} suppressHydrationWarning>` y `<body className="bg-papel text-tinta antialiased">`.
    - `metadata` con `metadataBase: new URL(getSiteUrl())` y `title: '[Tu nombre] — Diseño y desarrollo web'`.
  - `.env.example`: `NEXT_PUBLIC_SITE_URL=`, `RESEND_API_KEY=`, `CONTACT_TO_EMAIL=`, `CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"`.

- [ ] **Step 13: Verificar todo.** Correr `npx playwright test e2e/base.spec.ts && npm test && npm run lint && npm run build`. Esperado: todo PASS y build sin errores.

- [ ] **Step 14: Commit**

```bash
git add -A
git commit -m "feat: add design tokens, fonts and test tooling"
```

### Task 2: Contenido del sitio, encabezado, menú móvil y pie

**Files:**
- Create: `src/content/site.ts`, `src/components/ui/Section.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`, `src/components/layout/MobileMenu.test.tsx`, `src/components/layout/Footer.tsx`, `src/hooks/useActiveSection.ts`, `src/hooks/useActiveSection.test.tsx`, `e2e/navigation.spec.ts`
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`

**Interfaces:**
- Consumes: helpers de `src/test/observers.ts` (Task 1).
- Produces:

```ts
// src/content/site.ts
export type SectionId = 'inicio' | 'proyectos' | 'servicios' | 'sobre-mi' | 'contacto';
export const navItems: ReadonlyArray<{ id: Exclude<SectionId, 'inicio'>; label: string }>;
// [{proyectos,'Proyectos'}, {servicios,'Servicios'}, {'sobre-mi','Sobre mí'}, {contacto,'Contacto'}]
export const site: {
  name: string;              // '[Tu nombre]'
  role: string;              // 'Diseño y desarrollo web'
  description: string;       // '[Tu nombre] — diseño y desarrollo de sitios web y aplicaciones a medida.'
  email: string;             // '[tu@email.com]'
  whatsapp: string | null;   // dígitos en formato internacional, sin '+'
  linkedin: string | null;   // URL
  github: string | null;     // URL
  available: boolean | null; // null o false = no se muestra el indicador
};
// src/components/ui/Section.tsx — <section id scroll-mt-[var(--header-h)] aria-labelledby={`${id}-title`}>
export function Section(props: { id: SectionId; tone?: 'papel' | 'tinta'; className?: string; children: React.ReactNode }): JSX.Element;
// src/hooks/useActiveSection.ts — sección cruzando la franja media del viewport (rootMargin '-45% 0px -50% 0px')
export function useActiveSection(ids: readonly string[]): string | null;
export function MobileMenu(props: { items: typeof navItems }): JSX.Element;
```

- [ ] **Step 1: Escribir los tests que fallan, `src/components/layout/MobileMenu.test.tsx`**

```tsx
it('opens a modal dialog and focuses the first link', async () => {
  render(<MobileMenu items={navItems} />);
  await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
  expect(screen.getByRole('dialog', { name: 'Menú' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveFocus();
});
it('closes with Escape and returns focus to the toggle', ...);  // toggle tiene foco, no hay dialog
it('wraps focus from the last element to the first on Tab', ...);
it('closes when a link is clicked', ...);
it('locks body scroll while open', ...);  // document.body.style.overflow === 'hidden', y '' al cerrar
```

`src/hooks/useActiveSection.test.tsx`: renderiza secciones `#proyectos` y `#servicios`, llama a `triggerIntersection(servicios, true)` y espera que el hook devuelva `'servicios'`; antes de cualquier intersección devuelve `null`.

- [ ] **Step 2: Correr `npx vitest run src/components/layout src/hooks`.** Esperado: FAIL (no existen los módulos).

- [ ] **Step 3: Implementar `site.ts`, `Section`, `useActiveSection` y `MobileMenu`.**
  - MobileMenu: `div role="dialog" aria-modal="true" aria-label="Menú"`. No usar `<dialog>` nativo, porque jsdom no implementa `showModal`.
  - El foco queda atrapado con un manejador de `keydown`.
  - Con el menú abierto: `document.body.style.overflow = 'hidden'` y `useLenis()?.stop()`; al cerrar, `start()`.
  - Los enlaces van en tipografía display grande.

- [ ] **Step 4: Correr `npx vitest run src/components/layout src/hooks`.** Esperado: PASS.

- [ ] **Step 5: Escribir el test e2e que falla, `e2e/navigation.spec.ts`**

```ts
test('nav link lands the section title below the fixed header', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Contacto' }).click();
  const title = page.locator('#contacto-title');
  await expect(title).toBeInViewport();
  const headerH = (await page.locator('header').boundingBox())!.height;
  await expect.poll(async () => (await title.boundingBox())!.y).toBeGreaterThanOrEqual(headerH - 1);
});
test('direct load of /#proyectos shows the title below the header', ...);
test('header turns solid after scrolling', ...);  // header[data-scrolled="true"] después de scroll 200px
test('skip link moves focus to main content', ...);  // Tab → "Saltar al contenido" visible → Enter → #contenido enfocado
test('active nav link follows the visible section', ...);  // solo desktop: tras ir a #servicios, el link Servicios tiene aria-current="location"
```

- [ ] **Step 6: Correr `npx playwright test e2e/navigation.spec.ts`.** Esperado: FAIL.

- [ ] **Step 7: Implementar `Header`, `Footer` y la página provisoria.**
  - **Header** (client component):
    - Fijo, con alto `var(--header-h)`; `data-scrolled` pasa a `true` cuando `scrollY > 8` (fondo papel y borde inferior `linea`).
    - Nombre a la izquierda; `<nav aria-label="Principal">` con `navItems` desde `md`; `aria-current="location"` según `useActiveSection`.
    - Botón "Hablemos" hacia `#contacto`; `MobileMenu` por debajo de `md`.
  - **Footer:** nombre, `navItems`, "Volver arriba ↑" hacia `#inicio` y `© {año actual} {site.name}`.
  - **layout.tsx:** enlace "Saltar al contenido" (`sr-only` y visible con foco) hacia `#contenido`, Header, `<main id="contenido" tabIndex={-1}>` y Footer.
  - **page.tsx:** un `Section` provisorio por id, con `min-h-svh` y un `<h2 id="<id>-title">`. Las tareas siguientes los reemplazan.

- [ ] **Step 8: Correr `npx playwright test e2e/navigation.spec.ts && npm test`.** Esperado: PASS.

- [ ] **Step 9: Commit:** `feat: add header, mobile menu, footer and section shells`

**Checkpoint Etapa 1:** capturas del encabezado (escritorio y móvil) y del menú móvil abierto. Esperar el visto bueno del usuario.

---

## Etapa 2 — Hero

### Task 3: Primitivas de dibujo y movimiento

**Files:**
- Create:
  - `src/hooks/useInView.ts`
  - `src/components/motion/SmoothScroll.tsx`, `Reveal.tsx`, `Reveal.test.tsx`, `RevealText.tsx`, `RevealText.test.tsx`
  - `src/components/drafting/GridLines.tsx`, `Dimension.tsx`, `Dimension.test.tsx`
  - `src/components/ui/SectionLabel.tsx`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: `triggerIntersection` y `triggerResize` (Task 1).
- Produces:

```ts
export function useInView<T extends Element>(opts?: { rootMargin?: string; once?: boolean }): [React.RefObject<T | null>, boolean];
// ReactLenis root, options { autoRaf: true, anchors: { offset: -72 } }; sin Lenis si hay reduced motion
export function SmoothScroll(props: { children: React.ReactNode }): JSX.Element;
// data-reveal="fade"; data-visible="true" al entrar en pantalla (una vez); delay → var(--delay)
export function Reveal(props: { as?: 'div' | 'li' | 'p' | 'article'; delay?: number; className?: string; children: React.ReactNode }): JSX.Element;
// data-reveal="lines"; cada línea: span.reveal-line > span.reveal-line-inner con style --i; nodo ' ' entre líneas
export function RevealText(props: { as: 'h1' | 'h2'; id?: string; lines: React.ReactNode[]; className?: string }): JSX.Element;
// aria-hidden; líneas verticales de 1px color linea; 4 columnas en base, 12 desde md
export function GridLines(props: { draw?: boolean; faint?: boolean; className?: string }): JSX.Element;
// aria-hidden; data-testid={`dimension-${kind}`}; medida real del target: "↔ 1208 PX" o "H1 · 160 PX"; vacío hasta montar
export function Dimension(props: { targetRef: React.RefObject<HTMLElement | null>; kind: 'width' | 'font-size'; label?: string; className?: string }): JSX.Element;
// "01 — PROYECTOS" en mono mayúscula
export function SectionLabel(props: { index: string; children: string }): JSX.Element;
```

- [ ] **Step 1: Escribir los tests que fallan.**
  - `RevealText.test.tsx`:
    - `getByRole('heading', { level: 1, name: 'Sitios y apps hechos a medida.' })` con `lines={['Sitios y apps', 'hechos a medida.']}`.
    - La segunda `.reveal-line` tiene `style` con `--i: 1`.
  - `Reveal.test.tsx`:
    - Sin `data-visible` al inicio.
    - `triggerIntersection(el, true)` → `data-visible="true"`.
    - `triggerIntersection(el, false)` → sigue en `"true"`.
  - `Dimension.test.tsx`:
    - `triggerResize(target, 1208.4)` → texto `↔ 1208 PX`.
    - Con `kind="font-size"` y `label="H1"`, si el `fontSize` computado del target es `160px` → `H1 · 160 PX`.
    - El elemento tiene `aria-hidden="true"`.

- [ ] **Step 2: Correr `npx vitest run src/components/motion src/components/drafting`.** Esperado: FAIL.

- [ ] **Step 3: Implementar las primitivas y el CSS.**
  - En `layout.tsx`:
    - `<head>` con `<script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />`.
    - Envolver el body con `SmoothScroll`.
    - Importar `lenis/dist/lenis.css`.
  - En `globals.css`, todo dentro de `@media (prefers-reduced-motion: no-preference)`:
    - `html.js [data-reveal="fade"]:not([data-visible="true"])`: `opacity: 0; transform: translateY(1.5rem)`. Transición de 0,8 s con `--ease-plano` y `transition-delay: var(--delay, 0ms)`.
    - `html.js [data-reveal="lines"] .reveal-line { overflow: hidden }`. `.reveal-line-inner` arranca en `translateY(105%)` y llega a `0` cuando el padre tiene `data-visible="true"`, con un retraso de `calc(var(--i) * 80ms)`.
    - `.grid-line[data-draw]`: `transform-origin: top`, animación `draw` (de `scaleY(0)` a `scaleY(1)`) de 1,2 s con un retraso de `calc(var(--i) * 60ms)`.
  - `useInView`: si no existe `IntersectionObserver`, devuelve visible.

- [ ] **Step 4: Correr `npx vitest run src/components/motion src/components/drafting && npx playwright test e2e/navigation.spec.ts`.** Esperado: PASS. La navegación tiene que seguir bien con Lenis activo.

- [ ] **Step 5: Commit:** `feat: add drafting and reveal primitives with smooth scroll`

### Task 4: Hero

**Files:**
- Create: `src/components/sections/Hero.tsx`, `src/components/ui/ButtonLink.tsx`, `e2e/hero.spec.ts`, `e2e/no-js.spec.ts`, `e2e/reduced-motion.spec.ts`
- Modify: `src/app/page.tsx` (reemplaza el shell de `inicio`)

**Interfaces:**
- Consumes: `Section`, `site` (Task 2); `RevealText`, `Reveal`, `GridLines`, `Dimension`, `SectionLabel` (Task 3).
- Produces: `ButtonLink(props: { href: string; variant: 'solid' | 'text'; children: React.ReactNode })`. El `solid` lleva fondo tinta y texto papel; el `text` es un enlace con flecha.

Textos provisorios, a validar en el checkpoint:
- Rótulo: `00 — Diseño y desarrollo web`.
- `h1` en dos líneas: `Sitios y apps` / `hechos <em>a medida.</em>`. El `em` va en `font-serif italic text-azul`.
- Bajada: "Diseño y desarrollo sitios web y aplicaciones pensados para cada proyecto, desde la primera idea hasta que están en línea."
- Botones: "Ver proyectos" (`solid`, hacia `#proyectos`) y "Contacto" (`text`, hacia `#contacto`).
- Indicador "Disponible para proyectos" solo si `site.available === true`.

Composición (a criterio del constructor, dentro del spec §5.3):
- `min-h-svh` y `GridLines draw`.
- Sobre el `h1`, una línea de cota con extremos y `Dimension kind="width"` midiendo el `h1`.
- Desde `lg`, un `Dimension kind="font-size" label="H1"` al costado.
- Bajada y botones abajo: en dos columnas en escritorio, apilados en móvil.
- `FIG. 00` y `SCROLL ↓` en mono.

- [ ] **Step 1: Escribir los tests e2e que fallan**

```ts
// e2e/hero.spec.ts
test('hero shows the headline and both calls to action', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#inicio');
  await expect(hero.getByRole('heading', { level: 1, name: 'Sitios y apps hechos a medida.' })).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
  await expect(hero.getByRole('link', { name: /Contacto/ })).toHaveAttribute('href', '#contacto');
});
test('live width dimension matches the real headline width', ...);  // número de [data-testid="dimension-width"] ≈ boundingBox del h1 (±2px)
test('no availability badge while site.available is not true', ...); // getByText('Disponible para proyectos') count 0
// e2e/no-js.spec.ts
test.use({ javaScriptEnabled: false });
test('content is visible without JavaScript', ...);  // count('[data-reveal]') > 0 y cada uno opacity '1'; h1 visible
// e2e/reduced-motion.spec.ts
test.use({ contextOptions: { reducedMotion: 'reduce' } });
test('reduced motion shows everything at once and skips Lenis', ...); // .reveal-line-inner transform 'none'; html sin clase 'lenis'
```

- [ ] **Step 2: Correr `npx playwright test e2e/hero.spec.ts e2e/no-js.spec.ts e2e/reduced-motion.spec.ts`.** Esperado: FAIL.

- [ ] **Step 3: Implementar `ButtonLink` y `Hero`, y reemplazar el shell de `inicio` en `page.tsx`.**

- [ ] **Step 4: Correr `npx playwright test && npm test`.** Esperado: PASS.

- [ ] **Step 5: Commit:** `feat: add hero section`

**Checkpoint Etapa 2:** capturas del hero en escritorio y móvil, más un video corto o una descripción de la animación de entrada. Validar con el usuario la composición, el titular y la bajada.

---

## Etapa 3 — Proyectos

### Task 5: Capturas y modelo de contenido de proyectos

**Files:**
- Create:
  - `scripts/capture-screenshots.mjs`
  - `src/assets/projects/plasticos-florida/{desktop,mobile}.jpg` y `src/assets/projects/el-galpon/{desktop,mobile}.jpg` (generados por el script)
  - `src/content/types.ts`, `src/content/projects.ts`
  - `src/lib/projects.ts`, `src/lib/projects.test.ts`
  - `src/lib/placeholders.ts`, `src/lib/placeholders.test.ts`
  - `src/content/content.check.test.ts`
- Modify: `package.json`. Scripts: `"capture": "node scripts/capture-screenshots.mjs"` y `"check:content": "cross-env CHECK_CONTENT=1 vitest run src/content/content.check.test.ts"`.

**Interfaces:**
- Consumes: `site` (Task 2).
- Produces:

```ts
// src/content/types.ts
import type { StaticImageData } from 'next/image';
export interface Project {
  slug: string;          // kebab-case, único; también es la carpeta en src/assets/projects/
  name: string;
  summary: string;       // ≤ 220 caracteres
  sector: string;        // "Rubro"
  isDemo: boolean;       // true → "<sector> · proyecto demostrativo"
  role: string;
  year: string;
  stack: string[];
  url?: string;          // sin url → no hay "Ver sitio"
  featured: boolean;
  device?: 'browser' | 'phone';  // por defecto 'browser'
  images?: { desktop: StaticImageData; mobile: StaticImageData };
}
// src/lib/projects.ts
export const MAX_FEATURED = 4;
export function validateProjects(projects: Project[]): string[];   // errores en español; [] si todo está bien
export function getFeaturedProjects(projects: Project[]): Project[];
export function getIndexProjects(projects: Project[]): Project[];
export function formatSector(p: Pick<Project, 'sector' | 'isDemo'>): string;
// src/lib/placeholders.ts — strings que contienen /\[[^\]\n]+\]/, con su ruta
export function findPlaceholders(value: unknown, path?: string): string[];
// src/content/projects.ts
export const projects: Project[];
```

- [ ] **Step 1: Escribir `scripts/capture-screenshots.mjs`.**
  - Usa `chromium` de `@playwright/test`.
  - Lista interna:
    - `{ slug: 'plasticos-florida', url: 'https://plasticos-florida.vercel.app/' }`
    - `{ slug: 'el-galpon', url: 'https://el-galpon-psi.vercel.app/' }`
  - Un argumento opcional limita la captura a un solo slug.
  - **Escritorio:** contexto de 1440×900, `deviceScaleFactor: 1`, `reducedMotion: 'reduce'`.
    1. `goto` con `waitUntil: 'networkidle'`.
    2. Recorrer la página hasta el final en pasos de 600 px con pausas de 150 ms, para disparar contadores y carga diferida.
    3. Esperar 1500 ms, volver arriba y esperar 500 ms.
    4. Captura `fullPage` en JPEG con calidad 82 y alto máximo de 9000 px (con `clip`).
  - **Móvil:** viewport de 390×844, `deviceScaleFactor: 2`, `isMobile` y `hasTouch`. Mismo recorrido; captura solo del viewport en JPEG con calidad 82.
  - Guarda en `src/assets/projects/<slug>/desktop.jpg` y `mobile.jpg`.

- [ ] **Step 2: Correr `npm run capture` y revisar las cuatro imágenes a ojo.** Esperado:
  - Cuatro archivos.
  - Los contadores de Plásticos Florida muestran sus números finales, no "0+".
  - Sin secciones en blanco ni carteles a medio cargar.
  - Si algo falla, ajustar las esperas y repetir.

- [ ] **Step 3: Escribir los tests que fallan.**

`src/lib/projects.test.ts`, con un proyecto `base` válido, destacado y con `images` de fixture `{ src: '/x.jpg', width: 1440, height: 6000 }`:

```ts
it('accepts a valid list', () => expect(validateProjects([base])).toEqual([]));
it('rejects more than 4 featured', () =>
  expect(validateProjects(fiveFeatured)).toContain('Hay 5 proyectos destacados; el máximo es 4.'));
it('requires images on featured projects', () =>
  expect(validateProjects([{ ...base, images: undefined }])).toContain('El proyecto destacado "a" necesita capturas de escritorio y móvil.'));
it('rejects duplicate slugs', () => expect(validateProjects([base, base])).toContain('El slug "a" está repetido.'));
it('rejects summaries over 220 characters', () =>
  expect(validateProjects([{ ...base, summary: 'x'.repeat(221) }])).toContain('El resumen de "a" supera los 220 caracteres.'));
it('splits featured and index projects keeping order', ...);
it('formats demo sectors', () =>
  expect(formatSector({ sector: 'Gastronomía', isDemo: true })).toBe('Gastronomía · proyecto demostrativo'));
it('the real project list is valid', () => expect(validateProjects(projects)).toEqual([]));
```

`src/lib/placeholders.test.ts`:

```ts
it('finds bracketed placeholders with their path', () =>
  expect(findPlaceholders({ site: { name: '[Tu nombre]' }, list: ['ok', '[Año]'] }))
    .toEqual(['site.name: [Tu nombre]', 'list[1]: [Año]']));
it('ignores plain strings, numbers, booleans and null', ...);
```

`src/content/content.check.test.ts`: calcula `findPlaceholders({ site, projects })`. Si `process.env.CHECK_CONTENT === '1'`, espera `[]`. Si no, hace `console.warn` con la lista (`Contenido pendiente (N): …`) y pasa.

- [ ] **Step 4: Correr `npx vitest run src/lib src/content`.** Esperado: FAIL.

- [ ] **Step 5: Implementar `types.ts`, `projects.ts` (lib), `placeholders.ts` y los datos de `src/content/projects.ts`.** Los dos proyectos, con import estático de sus imágenes:

| | Plásticos Florida | El Galpón |
|---|---|---|
| slug | `plasticos-florida` | `el-galpon` |
| summary | "Sitio institucional para una fábrica familiar de productos plásticos: catálogo de productos, historia de la empresa y contacto por formulario y WhatsApp." | "Pedidos online para una hamburguesería: carta con variantes y extras, carrito, pedido por WhatsApp, seguimiento del pedido y panel de administración." |
| sector / isDemo | `Industria` / `false` | `Gastronomía` / `true` |
| role / year | `[Tu rol]` / `[Año]` | `[Tu rol]` / `[Año]` |
| stack | Next.js, Tailwind CSS, Vercel | HTML, CSS, JavaScript, Supabase, Vercel |
| url | `https://plasticos-florida.vercel.app/` | `https://el-galpon-psi.vercel.app/` |
| featured | `true` | `true` |

- [ ] **Step 6: Correr `npx vitest run src/lib src/content`.** Esperado: PASS, con un aviso que lista `[Tu nombre]`, `[tu@email.com]`, `[Tu rol]` y `[Año]`.

- [ ] **Step 7: Commit:** `feat: add project screenshots, content model and placeholder check`

### Task 6: Láminas, índice compacto y sección Proyectos

**Files:**
- Create:
  - `src/components/ui/ExternalLink.tsx`, `ExternalLink.test.tsx`
  - `src/components/projects/BrowserFrame.tsx`, `PhoneFrame.tsx`, `ProjectPlate.tsx`, `ProjectPlate.test.tsx`, `ProjectIndex.tsx`, `ProjectIndex.test.tsx`
  - `src/components/sections/Projects.tsx`
  - `e2e/projects.spec.ts`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: `Project`, `projects`, `getFeaturedProjects`, `getIndexProjects`, `formatSector` (Task 5); `Section`, `RevealText`, `Reveal` (Tasks 2–3).
- Produces:

```ts
export function ExternalLink(props: { href: string; className?: string; children: React.ReactNode }): JSX.Element;
// --scroll-duration = clamp(3s, (alto/ancho) * 1.6s, 12s)
export function BrowserFrame(props: { image: StaticImageData; alt: string; domain: string; sizes: string }): JSX.Element;
export function PhoneFrame(props: { image: StaticImageData; alt: string; sizes: string }): JSX.Element;
export function ProjectPlate(props: { project: Project; reverse: boolean }): JSX.Element;  // <article>
export function ProjectIndex(props: { projects: Project[] }): JSX.Element | null;
export function Projects(props?: { data?: Project[] }): JSX.Element;  // data por defecto: projects
```

Lámina, según spec §6.2:
- **Título:** `h3` con el nombre del proyecto, sin numeración ni rótulos.
- **Imagen:** `BrowserFrame` (o `PhoneFrame` si `device === 'phone'`), con `PhoneFrame` superpuesto en una esquina.
- **Texto y ficha:** resumen; `<dl>` con Rubro (`formatSector`), Rol, Año y Stack (unido con ` · `).
- **Enlace:** "Ver sitio ↗" con `ExternalLink`.
- **Grilla:** 12 columnas en escritorio, con la imagen en 1–8 y la ficha en 9–12. Con `reverse` se invierte. En móvil se apila.

Título provisorio de la sección: `h2` "Proyectos".

- [ ] **Step 1: Escribir los tests que fallan.**

```tsx
// ExternalLink.test.tsx
it('opens in a new tab safely and says so', () => {
  render(<ExternalLink href="https://a.com">Ver sitio</ExternalLink>);
  const link = screen.getByRole('link', { name: 'Ver sitio (se abre en una pestaña nueva)' });
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});
// ProjectPlate.test.tsx (fixture Project con url, images)
it('titles the plate with the project name', ...);       // heading level 3 'Plásticos Florida'
it('shows the technical sheet', ...);                    // dt Rubro/Rol/Año/Stack; dd 'Next.js · Tailwind CSS · Vercel'
it('marks demo projects in the sector', ...);            // 'Gastronomía · proyecto demostrativo'
it('links to the live site', ...);                       // link /Ver sitio/ con href de la fixture
it('omits the link when there is no url', ...);
it('uses descriptive alt texts', ...);                   // 'Captura de escritorio de Plásticos Florida', 'Captura móvil de Plásticos Florida'
it('uses only the phone frame for device="phone"', ...); // sin alt de escritorio
// ProjectIndex.test.tsx
it('renders nothing without projects', ...);             // container vacío
it('renders a row per project', ...);                       // un listitem por proyecto, con su nombre
it('rows without url have no link', ...);
```

- [ ] **Step 2: Correr `npx vitest run src/components`.** Esperado: FAIL.

- [ ] **Step 3: Implementar los componentes, la sección y el CSS de scroll en hover.**

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .frame-viewport { container-type: size; }               /* alto fijado por aspect-ratio: 16 / 10 */
  .frame-shot { transition: transform .8s var(--ease-plano); }
  .project-plate:is(:hover, :focus-within) .frame-shot {
    transform: translateY(calc(-100% + 100cqh));
    transition: transform var(--scroll-duration) linear;
  }
}
```

La vista previa de `ProjectIndex` (una miniatura junto a la fila) aparece solo con `hover: hover`; en táctil, las filas muestran todo sin hover.

- [ ] **Step 4: Escribir el test e2e que falla, `e2e/projects.spec.ts`**

```ts
test('Plásticos Florida comes first and El Galpón second', ...);   // orden de h3 en #proyectos
test('plates link to the live sites', ...);                          // hrefs exactos de la tabla de Task 5
test('hovering a plate scrolls the screenshot', async ({ page, isMobile }) => {
  test.skip(isMobile);
  // hover sobre el primer article; poll: transform de .frame-shot es una matrix con ty < 0
});
test('on touch devices links are visible without hover', async ({ page, isMobile }) => {
  test.skip(!isMobile);
  // cada link "Ver sitio" toBeVisible tras scrollIntoViewIfNeeded, sin hover
});
test('screenshots are served through next/image', ...);              // img src contiene '/_next/image'
```

- [ ] **Step 5: Correr `npx playwright test && npm test`.** Esperado: PASS.

- [ ] **Step 6: Commit:** `feat: add project plates, compact index and projects section`

**Checkpoint Etapa 3:** capturas de las dos láminas en escritorio y móvil, más una descripción del scroll en hover. Validar con el usuario la composición de la lámina y los resúmenes. Pedirle su rol y año en cada proyecto, y qué enlace va para Plásticos Florida.

---

## Etapa 4 — Servicios y Sobre mí

### Task 7: Servicios y Sobre mí

**Files:**
- Create: `src/content/services.ts`, `src/content/about.ts`, `src/components/sections/Services.tsx`, `Services.test.tsx`, `About.tsx`, `About.test.tsx`
- Modify: `src/app/page.tsx`; `src/content/content.check.test.ts` (sumar `services`, `processSteps` y `about`)

**Interfaces:**
- Consumes: `Section`, `RevealText`, `Reveal`, `site`.
- Produces:

```ts
// src/content/services.ts
export interface Service { title: string; description: string }
export interface ProcessStep { title: string; description: string }
export const services: Service[];         // 3 × { '[Servicio N]', '[Descripción breve del servicio N]' }
export const processSteps: ProcessStep[]; // 'Charla inicial', 'Diseño', 'Desarrollo', 'Lanzamiento'; description '[Qué pasa en este paso]'
// src/content/about.ts
export interface SkillGroup { name: 'Diseño' | 'Frontend' | 'Backend' | 'Herramientas'; items: string[] }
export const about: { bio: string[]; photo: StaticImageData | null; skills: SkillGroup[] };
// bio: ['[Párrafo breve sobre vos: quién sos, qué hacés y cómo trabajás]'], photo: null
// skills (sembradas con lo que se ve en sus proyectos; el usuario completa):
//   Diseño ['[Tus herramientas de diseño]'], Frontend ['HTML','CSS','JavaScript','Next.js','Tailwind CSS'],
//   Backend ['Supabase'], Herramientas ['Vercel']
export function Services(props?: { items?: Service[]; steps?: ProcessStep[] }): JSX.Element;
export function About(props?: { data?: typeof about; name?: string }): JSX.Element;
```

Títulos provisorios: `h2` "Servicios" y `h2` "Sobre mí".

- **Servicios:** cada uno con `h3` y descripción, sin numeración.
- **"Cómo trabajo":** `<ol>` con el número de cada paso (es una secuencia), horizontal desde `md` y vertical en móvil.
- **Sobre mí:**
  - Párrafos de `bio` y foto opcional en duotono (`grayscale` más una capa tinta/papel con `mix-blend-mode`).
  - Habilidades en grupos (`h3` y lista en mono), sin barras, niveles ni cifras.

- [ ] **Step 1: Escribir los tests que fallan.**

```tsx
// Services.test.tsx
it('renders services as level-3 headings', ...);
it('renders process steps as an ordered list in order', ...);  // listitems: Charla inicial, Diseño, Desarrollo, Lanzamiento
// About.test.tsx
it('renders every skill group with its items', ...);
it('renders no image when photo is null', ...);                // queryByRole('img') null
it('renders the photo with an alt naming the person', ...);    // alt 'Foto de Ana' con name="Ana" y photo fixture
```

- [ ] **Step 2: Correr `npx vitest run src/components/sections`.** Esperado: FAIL.

- [ ] **Step 3: Implementar el contenido y las secciones, reemplazar los shells en `page.tsx` y ampliar `content.check.test.ts`.**

- [ ] **Step 4: Correr `npm test && npx playwright test`.** Esperado: PASS.

- [ ] **Step 5: Commit:** `feat: add services and about sections`

**Checkpoint Etapa 4:** capturas de ambas secciones. Pedirle al usuario sus servicios, su proceso, la bio, las habilidades y la foto.

---

## Etapa 5 — Contacto

### Task 8: API de contacto

**Files:**
- Create: `src/lib/contact-schema.ts`, `contact-schema.test.ts`, `src/lib/send-contact-email.ts`, `send-contact-email.test.ts`, `src/app/api/contact/route.ts`, `route.test.ts`

**Interfaces:**
- Produces:

```ts
// src/lib/contact-schema.ts
export const PROJECT_TYPES = [
  { value: 'sitio-web', label: 'Sitio web' }, { value: 'app', label: 'App' }, { value: 'otro', label: 'Otro' },
] as const;
export type ContactInput = { name: string; email: string; projectType: 'sitio-web' | 'app' | 'otro'; message: string };
export type ContactField = keyof ContactInput;
export const contactSchema: z.ZodType<ContactInput>;  // trim en strings
export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>>;  // primer mensaje por campo
export const HONEYPOT_FIELD = 'empresa';
// src/lib/send-contact-email.ts
export async function sendContactEmail(input: ContactInput): Promise<{ ok: true } | { ok: false; reason: 'config' | 'send' }>;
// src/app/api/contact/route.ts — POST JSON (ContactInput & { empresa?: string })
// 200 { ok: true } | 400 { ok: false, errors } | 400 { ok: false, error: 'invalid-json' }
// 500 { ok: false, error: 'config' } | 502 { ok: false, error: 'send' }
```

Mensajes exactos:
- **name** (2–100 caracteres): 'Ingresá tu nombre.'; si es demasiado largo, 'El nombre es demasiado largo.'
- **email** (válido, ≤ 200): 'Ingresá un email válido.'
- **projectType:** 'Elegí un tipo de proyecto.'
- **message** (10–5000): 'Contame un poco más (mínimo 10 caracteres).'; si es demasiado largo, 'El mensaje supera los 5000 caracteres.'

Envío:
- `new Resend(RESEND_API_KEY).emails.send({ from, to, replyTo, subject, text })`, que devuelve `{ data, error }`.
- `from` sale de `CONTACT_FROM_EMAIL` (por defecto `'Portfolio <onboarding@resend.dev>'`), `to` de `CONTACT_TO_EMAIL` y `replyTo` es el email del visitante.
- Asunto: `Nuevo contacto: <name> (<label del tipo>)`.
- Si faltan `RESEND_API_KEY` o `CONTACT_TO_EMAIL`, devuelve `{ ok: false, reason: 'config' }` sin crear el cliente.

- [ ] **Step 1: Escribir los tests que fallan.**
  - `contact-schema.test.ts`:
    - Un input válido pasa y queda recortado (trim).
    - Cada campo inválido da su mensaje exacto.
    - Un `message` de 5001 caracteres da 'El mensaje supera los 5000 caracteres.'
  - `send-contact-email.test.ts` (`// @vitest-environment node`, `vi.mock('resend')`):
    - Sin variables de entorno → `config`, y `Resend` no se construye.
    - Si Resend devuelve `{ error }` → `send`.
    - Si sale bien → `ok`, y el payload tiene `to`, `replyTo` y el asunto exacto.
  - `route.test.ts` (`// @vitest-environment node`, `vi.mock('@/lib/send-contact-email')`):
    - Body válido → 200, y el sender recibe el input parseado.
    - Honeypot `empresa` con texto → 200, y el sender no se llama.
    - Email inválido → 400 con `errors.email`.
    - JSON mal formado → 400 `invalid-json`.
    - Sender devuelve `config` → 500; devuelve `send` → 502.

- [ ] **Step 2: Correr `npx vitest run src/lib src/app/api`.** Esperado: FAIL.

- [ ] **Step 3: Implementar el schema, el sender y el route handler.**

- [ ] **Step 4: Correr `npx vitest run src/lib src/app/api`.** Esperado: PASS.

- [ ] **Step 5: Commit:** `feat: add contact API with validation, honeypot and Resend`

### Task 9: Sección Contacto

**Files:**
- Create: `src/components/contact/CopyButton.tsx`, `CopyButton.test.tsx`, `ContactForm.tsx`, `ContactForm.test.tsx`, `src/components/sections/Contact.tsx`, `e2e/contact.spec.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `contactSchema`, `fieldErrors`, `PROJECT_TYPES`, `HONEYPOT_FIELD` y las respuestas de `/api/contact` (Task 8); `site`, `Section`, `ExternalLink`.
- Produces:

```ts
export function CopyButton(props: { value: string; label?: string }): JSX.Element;  // label por defecto 'Copiar email'
export function ContactForm(props: { fallbackEmail: string }): JSX.Element;
export function Contact(props?: { data?: typeof site }): JSX.Element;  // Section id="contacto" tone="tinta"
```

Sección, según spec §6.5:
- `04 — Contacto` y `h2 id="contacto-title"` con "¿Tenés un proyecto? *Hablemos.*".
- El email en grande como `mailto:`, con `CopyButton` al lado.
- Canales solo si no son `null`: WhatsApp (`https://wa.me/<dígitos>`), LinkedIn y GitHub, con `ExternalLink`.
- Formulario: Nombre, Email, Tipo de proyecto (`PROJECT_TYPES` como radios) y Mensaje.
- Campo trampa `empresa` dentro de un contenedor `aria-hidden`, fuera de pantalla, con `tabIndex={-1}` y `autoComplete="off"`.

Estados del formulario:
- **Errores del cliente** (con `contactSchema`, sin `fetch`): mensaje por campo enlazado con `aria-describedby` y `aria-invalid`; el foco va al primer campo inválido.
- **Enviando:** botón deshabilitado con el texto "Enviando…".
- **Éxito:** el formulario se reemplaza por `role="status"` con "Listo, tu mensaje fue enviado. ¡Gracias!".
- **Errores 400 del servidor:** se muestran por campo.
- **500, 502 o error de red:** `role="alert"` con "No se pudo enviar el mensaje. Probá de nuevo o escribime a <email>." (el email como `mailto:`).

CopyButton: usa `navigator.clipboard.writeText` y avisa en `role="status"` con "Email copiado" durante 2 s, o "No se pudo copiar" si falla.

- [ ] **Step 1: Escribir los tests que fallan** (fetch mockeado con `vi.fn()`).

```tsx
// CopyButton.test.tsx
it('copies the value and announces it', ...);                 // writeText('[tu@email.com]'); status 'Email copiado'
it('announces a failure when the clipboard rejects', ...);    // status 'No se pudo copiar'
// ContactForm.test.tsx
it('shows field errors without calling fetch and focuses the first invalid field', ...);
it('disables submit while sending and sends only once on double click', ...);  // fetch llamado 1 vez; botón 'Enviando…' disabled
it('shows the success message on 200', ...);
it('shows server field errors on 400', ...);                  // errors.email → 'Ingresá un email válido.'
it('shows an alert with a mailto fallback on 502 and on network error', ...);
it('includes the hidden honeypot field', ...);                // input name="empresa" con tabIndex -1
```

- [ ] **Step 2: Correr `npx vitest run src/components/contact`.** Esperado: FAIL.

- [ ] **Step 3: Implementar `CopyButton`, `ContactForm` y `Contact`, y reemplazar el shell en `page.tsx`.** En fondo tinta: texto papel, acento `azul-claro`, foco `azul-claro` y bordes de campos en papel al 60 % (≥ 3:1).

- [ ] **Step 4: Escribir el test e2e que falla, `e2e/contact.spec.ts`.** Intercepta `/api/contact` con `page.route`.
  - Respuesta 200 → completar y enviar → aparece el mensaje de éxito.
  - `route.abort()` → aparece la alerta con el enlace `mailto:`.
  - En el proyecto `mobile`, el formulario se completa sin scroll horizontal.

- [ ] **Step 5: Correr `npm test && npx playwright test`.** Esperado: PASS.

- [ ] **Step 6: Commit:** `feat: add contact section with copy button and form`

**Checkpoint Etapa 5:** capturas de la sección en escritorio y móvil, incluidos los estados de error y de éxito. Pedirle al usuario sus canales de contacto. Para el envío real necesita una cuenta de Resend y cargar `RESEND_API_KEY` y `CONTACT_TO_EMAIL` en `.env.local`. Probar un envío real con él.

---

## Etapa 6 — Pulido

### Task 10: SEO, imagen Open Graph y 404

**Files:**
- Create: `src/lib/json-ld.ts`, `json-ld.test.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/seo.test.ts`, `src/app/opengraph-image.tsx`, `src/app/not-found.tsx`, `src/assets/fonts/bricolage-grotesque-latin-700-normal.woff`, `e2e/seo.spec.ts`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `getSiteUrl` (Task 1); `site` (Task 2); `ButtonLink`.
- Produces:

```ts
// { '@context': 'https://schema.org', '@type': 'Person', name, url, jobTitle: s.role, email: 'mailto:…', sameAs: [linkedin, github] sin null }
export function personJsonLd(s: typeof site, url: string): Record<string, unknown>;
export default function sitemap(): MetadataRoute.Sitemap;  // [{ url: `${getSiteUrl()}/`, changeFrequency: 'monthly', priority: 1 }]
export default function robots(): MetadataRoute.Robots;    // { rules: { userAgent: '*', allow: '/' }, sitemap: `${getSiteUrl()}/sitemap.xml` }
```

- **Metadata del layout:**
  - `title` = `` `${site.name} — ${site.role}` `` y `description` = `site.description`.
  - `openGraph`: `{ type: 'website', locale: 'es_AR', siteName: site.name }`.
  - `twitter`: `{ card: 'summary_large_image' }`; `alternates.canonical`: `'/'`.
  - `<script type="application/ld+json">` con `personJsonLd`.
- **Imagen OG** (1200×630, `next/og`):
  - Fondo papel, limpio: `site.name` grande y debajo "Diseño y desarrollo de sitios web y aplicaciones." en tinta suave.
  - Fuente: copiar `bricolage-grotesque-latin-700-normal.woff` desde `@fontsource/bricolage-grotesque@5.3.0` (instalarla como dev, copiar el archivo y desinstalarla) y leerla con `readFile(join(process.cwd(), 'src/assets/fonts/…'))`.
- **404:**
  - `h1` "Esta página no existe." y `ButtonLink` "Volver al inicio" hacia `/`. Nada más.

- [ ] **Step 1: Escribir los tests que fallan.**
  - `json-ld.test.ts`: con `linkedin: null` y `github: 'https://github.com/x'`, `sameAs` vale `['https://github.com/x']` y `@type` vale `'Person'`.
  - `seo.test.ts` (con `NEXT_PUBLIC_SITE_URL='https://example.com'`):
    - `sitemap()[0].url === 'https://example.com/'`.
    - `robots().sitemap === 'https://example.com/sitemap.xml'`.
  - `e2e/seo.spec.ts`:
    - `/no-existe` responde 404 y muestra el enlace "Volver al inicio" hacia `/`.
    - El `content` de `meta[property="og:image"]` responde 200 con `image/png`.
    - El JSON-LD se parsea y tiene `@type` igual a `Person`.
    - `/robots.txt` y `/sitemap.xml` responden 200.

- [ ] **Step 2: Correr `npx vitest run src/lib/json-ld.test.ts src/app/seo.test.ts && npx playwright test e2e/seo.spec.ts`.** Esperado: FAIL.

- [ ] **Step 3: Implementar todo lo anterior.**

- [ ] **Step 4: Correr `npm test && npx playwright test`.** Esperado: PASS.

- [ ] **Step 5: Commit:** `feat: add metadata, Open Graph image, sitemap, robots and 404`

### Task 11: Barrido de calidad

**Files:**
- Create: `e2e/quality.spec.ts`
- Modify: lo que haga falta según los fallos.

- [ ] **Step 1: Escribir `e2e/quality.spec.ts`**

```ts
for (const width of [360, 390, 768, 1024, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const [scrollW, innerW] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(scrollW).toBeLessThanOrEqual(innerW);
  });
}
test('no serious or critical accessibility violations', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.filter(v => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});
```

- [ ] **Step 2: Correr la suite completa contra el build de producción:** `npx cross-env E2E_PROD=1 playwright test`. Corregir lo que falle (desbordes, contrastes, nombres accesibles) hasta que todo pase.

- [ ] **Step 3: Medir Lighthouse en móvil contra el servidor de producción** (`npm run build && npm run start -- -p 3100`):

```bash
npx lighthouse http://localhost:3100 --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./lighthouse.json --quiet --chrome-flags="--headless"
```

Esperado: ≥ 90 en las cuatro categorías. Si no se llega, optimizar (`sizes` de las imágenes, `priority` solo en el hero, `preload: false` en Fraunces y JetBrains Mono) y volver a medir. Anotar los puntajes. `lighthouse.json` no se commitea: agregarlo a `.gitignore`.

- [ ] **Step 4: Correr `npm run check:content`.** Esperado: FAIL con la lista de marcadores pendientes. Se le reporta al usuario como el contenido que falta; no es un error del código.

- [ ] **Step 5: Correr `npm run lint && npm test && npm run build`.** Esperado: todo PASS.

- [ ] **Step 6: Commit:** `test: add responsive and accessibility sweep; quality fixes`

**Checkpoint final:** capturas completas en escritorio y móvil, puntajes de Lighthouse y lista de contenido pendiente. Publicar en Vercel es el paso siguiente, y se hace con el usuario porque requiere su cuenta.
