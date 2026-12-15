# Proyectos en tarjetas — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar las láminas alternadas de Proyectos por tarjetas en 3 columnas, con título centrado y una línea de introducción.

**Architecture:** Un componente nuevo `ProjectCard` reemplaza a `ProjectPlate` en `Projects.tsx`. `BrowserFrame` y el recorrido de la captura al pasar el mouse se reutilizan; el selector CSS pasa de `.project-plate` a `.project-card`.

**Tech Stack:** Next.js 16, React 19, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-08-proyectos-tarjetas-design.md`

## Global Constraints

- Copia exacta: título "Proyectos"; intro "Proyectos demostrativos que diseñé y desarrollé." (si no todos son demo: "Proyectos que diseñé y desarrollé."); enlace "Ver sitio" + "↗".
- Paleta y tokens existentes (`linea`, `tinta-suave`, `azul`, `ease-plano`); tarjeta `rounded-2xl border border-linea`, como Certificaciones.
- Sin commits hasta que el usuario lo pida.

## Review Focus

- Descripciones de distinto largo: "Ver sitio" queda alineado al pie en las tres tarjetas (flex-col + `mt-auto`).
- Proyecto sin `url`: la tarjeta no muestra enlace (test en Task 1).
- Mezcla de demo y no demo: la intro cambia y la tarjeta usa `formatSector` (test en Task 2).
- Teclado: al enfocar "Ver sitio" la captura también se recorre (`:focus-within` en `.project-card`).
- Un cuarto destacado: la grilla de 3 lo pasa a una segunda fila sin romperse.

---

### Task 1: `ProjectCard`

**Files:**
- Create: `src/components/projects/ProjectCard.tsx`, `src/components/projects/ProjectCard.test.tsx`
- Modify: `src/app/globals.css` (selector `.project-plate` → `.project-card`)

**Interfaces:**
- Produces: `ProjectCard({ project, label }: { project: Project; label: string })` — `label` es el texto del rubro ya formateado; raíz `<article class="project-card ...">` (vía `Reveal as="article"`).

- [ ] Tests: título h3 con el nombre; muestra `label`; cada tecnología como item de una lista; enlace "Ver sitio" con el `url`; sin `url` no hay enlace; alt "Captura de escritorio de X"; con `device: 'phone'` solo la captura móvil.
- [ ] Correr `npx vitest run src/components/projects/ProjectCard.test.tsx` → FAIL.
- [ ] Implementar: `flex h-full flex-col overflow-hidden rounded-2xl border border-linea`; captura con `BrowserFrame` (sizes `(min-width: 1024px) 30vw, 100vw`); `device: 'phone'` → `PhoneFrame` asomando en un recuadro 16:10; cuerpo `flex flex-1 flex-col p-6`; enlace con `mt-auto`.
- [ ] Correr el test → PASS.

### Task 2: Sección Proyectos

**Files:**
- Modify: `src/components/sections/Projects.tsx`, `e2e/projects.spec.ts`
- Create: `src/components/sections/Projects.test.tsx`
- Delete: `src/components/projects/ProjectPlate.tsx`, `ProjectPlate.test.tsx` (quedan sin uso)

- [ ] Tests: h2 "Proyectos"; intro demo cuando todos son demo y label = rubro solo; con uno no demo, intro genérica y label con `formatSector`.
- [ ] Implementar: encabezado `text-center`, intro `mx-auto mt-6 max-w-[52ch] text-lg text-tinta-suave`; `ul` `grid gap-6 lg:grid-cols-3` con `li` por proyecto; `ProjectIndex` sigue igual.
- [ ] e2e: selectores `#proyectos article` siguen valiendo; correr `npx playwright test e2e/projects.spec.ts` → PASS.
- [ ] `npx tsc --noEmit`, `npx eslint`, `npx vitest run` → limpio; capturas desktop/tablet/móvil para revisar.
