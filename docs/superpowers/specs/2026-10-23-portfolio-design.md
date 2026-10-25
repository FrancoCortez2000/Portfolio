# Portfolio personal — Documento de diseño

Fecha: 2026-10-23
Estado: aprobado por el usuario el 2026-10-23 como base para empezar; se irá refinando etapa por etapa. Contenido personal pendiente.
Revisión 2026-10-24 (checkpoint de la etapa 2): el usuario pidió una estética **limpia** ("a veces menos es más"). Se quitan la retícula de fondo, las cotas con medidas, las anotaciones técnicas decorativas y el modo plano; cambia el titular del hero (§5.3).
Revisión 2026-10-25 (checkpoint de la etapa 4): el usuario firma como **Franco Cortez**. Se quitan la sección Servicios y «Cómo trabajo»: lo que ofrece se cuenta en el párrafo de Sobre mí (§6.3). Las habilidades son las que indicó el usuario, en tres grupos (§6.4). Sin foto por ahora.
Revisión 2026-10-25 (checkpoint de la etapa 5): Contacto se rehace siguiendo la estructura de una captura del usuario, sin formulario (§6.5); se quitan la API de envío, Resend y la fuente Fraunces. La bio de Sobre mí la redacta el constructor a pedido del usuario.

## 1. Intención

Un portfolio personal dedicado **exclusivamente** al diseño y desarrollo de sitios web y aplicaciones. Su trabajo es convencer a **potenciales clientes** de que el autor puede construirles un sitio o una app de calidad, y llevarlos a contactarlo.

El concepto se llama **«A medida»**: lo que se ofrece es lo contrario de una plantilla. El sitio lo demuestra con una ejecución limpia y cuidada, no con ornamentos: tipografía grande, mucho espacio, un único acento de color y nada que no aporte información.

Referencia de estructura (no de diseño): https://www.francoleone.com.ar/, el sitio de un amigo del usuario. No se toma de ahí ningún dato ni contenido. De ella se toma el hero claro con dos llamados a la acción, el menú por anclas, las tarjetas con stack y enlace en vivo y los canales de contacto múltiples. Se evita su estética genérica (Inter, blanco, grises de Tailwind, acentos multicolor), la mezcla de especialidades, los textos largos por tarjeta, las cifras sin respaldo y la ausencia de una sección de servicios.

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- Una presentación inicial con un titular potente y una identidad visual propia y memorable.
- Proyectos mostrados con capturas grandes, descripción breve, tecnologías y enlace al sitio en vivo. Plásticos Florida va primero.
- Secciones breves de servicios y sobre mí, con habilidades.
- Un contacto claro y directo para clientes.
- Responsive impecable, animaciones sutiles y transiciones de calidad.

**No-objetivos**
- Videojuegos u otras especialidades fuera de web y apps.
- Blog, CMS o panel de administración.
- Páginas de caso de estudio por proyecto (posible etapa futura, ver §9).
- Versión en inglés (posible etapa futura).

**Anti-objetivos (sería un fracaso aunque funcione)**
- Que parezca una plantilla o un "portfolio de desarrollador" genérico (fondo oscuro con neón, Inter + grises, tarjetas iguales a todas).
- **Inventar** experiencia, clientes, resultados, testimonios, cifras o habilidades. Todo dato personal sale del usuario.
- Animaciones que estorben, mareen o hagan lento el sitio.

## 3. Restricciones

- **Contenido real únicamente.** Mientras falte un dato, el constructor usa marcadores evidentes entre corchetes (`[Tu nombre]`, `[Servicio 1]`), nunca texto verosímil inventado.
- Idioma: español rioplatense (voseo). Atributo `lang="es-AR"`.
- Accesibilidad: contraste AA como mínimo, navegación completa por teclado, foco visible, `prefers-reduced-motion` respetado en todo el movimiento.
- Rendimiento: objetivo Lighthouse ≥ 90 en móvil en las cuatro categorías.
- Ancho mínimo soportado: 360 px, sin scroll horizontal en ningún tamaño.

## 4. Estructura — una sola página

Decidido: **one page** con navegación por anclas. Razones: el recorrido de un cliente es una historia lineal (quién es → qué hizo → qué ofrece → cómo contactarlo), hay pocos proyectos al inicio y cada clic extra pierde gente. Si más adelante se suman casos de estudio, se agregan como rutas `/proyectos/[slug]` sin tocar la página principal.

| # | Ancla | Sección | Contenido |
|---|---|---|---|
| — | — | Encabezado fijo | Nombre, enlaces Proyectos · Sobre mí · Contacto, botón "Hablemos". |
| 00 | `#inicio` | Hero | Titular, frase de propuesta y dos botones. |
| 01 | `#proyectos` | Proyectos | Láminas grandes numeradas; Plásticos Florida primero. |
| — | — | ~~Servicios~~ | Quitada el 2026-10-25: lo que ofrece va en Sobre mí. |
| 02 | `#sobre-mi` | Sobre mí | Párrafo breve (incluye lo que ofrece), foto opcional, habilidades agrupadas. |
| 03 | `#contacto` | Contacto | Título centrado, tarjetas de email y ubicación, redes y tarjeta azul con «Enviame un email». Sin formulario. |
| — | — | Pie | Nombre, enlaces, "volver arriba", año. |

Además: página 404 con la misma identidad (mensaje breve y botón para volver).

## 5. Dirección visual (decidida)

### 5.1 Paleta

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#F2EEE6` | Fondo general (cálido, no blanco). |
| `--tinta` | `#151412` | Texto principal; fondo de secciones invertidas. |
| `--azul` | `#2B3BFF` | Único acento: enlaces, marcas, foco, detalles. Contraste sobre papel ≈ 5,7:1. |
| `--linea` | `#CFC8BB` | Separadores y bordes finos. |
| `--tinta-suave` | derivado de tinta (≈ 70 %) | Texto secundario; debe mantener AA. |

En secciones invertidas: fondo `--tinta`, texto `--papel`, acento azul aclarado lo necesario para mantener AA sobre fondo oscuro. Sin modo oscuro global (el contraste entre secciones claras e invertidas ya da el ritmo).

### 5.2 Tipografía (todas en Google Fonts, cargadas con `next/font`)

- **Display:** Bricolage Grotesque — titulares grandes, interlineado apretado (~0,95), tracking ligeramente negativo.
- ~~**Acento:** Fraunces itálica~~ — quitada el 2026-10-25: el Contacto nuevo no la usa y ninguna otra sección la usaba.
- **Texto:** Instrument Sans — cuerpo ~17 px, interlineado 1,6.
- **Mono:** JetBrains Mono — 12 px, mayúsculas, tracking amplio. Solo para la navegación del encabezado y las fichas técnicas de los proyectos.

Escala orientativa: titular del hero `clamp(2.5rem, 6.5vw, 6rem)`; títulos de sección `clamp(2.5rem, 6vw, 5.5rem)`.

### 5.3 Criterio visual: limpio

- Cada elemento tiene que aportar información. Sin ornamentos: no hay retícula de fondo, cotas, rótulos numerados de sección (`01 — …`), anotaciones tipo `FIG. 01` ni indicadores de scroll. Todo eso se probó en la etapa 2 y el usuario lo descartó.
- La identidad sale de la tipografía, el espacio en blanco, la paleta y la calidad de las capturas.
- **Fondo del hero:** código real del propio sitio, en mono y muy tenue, con resaltado de sintaxis suave, que sube despacio como en un editor. En escritorio ocupa la mitad derecha y se desvanece hacia el texto; en pantallas angostas queda detrás de todo, más tenue. Lo eligió el usuario el 2026-10-24, después de descartar unos resplandores azules por imperceptibles. El nombre en el encabezado y el pie va solo, sin marca al lado.
- **Proyectos:** capturas grandes con una ficha breve (ver §6.2).
- **Hero:** titular «Diseño y desarrollo / sitios web y aplicaciones.» (elegido por el usuario en la etapa 2), frase «Pensados para cada proyecto y para las personas que los van a usar.» (provisoria, a confirmar), botones «Ver proyectos» y «Contacto».

### 5.4 Movimiento

Sutil y preciso. Solo `transform` y `opacity`.
- Titulares: aparición línea por línea con máscara (desplazamiento vertical desde 100 %), ~0,8 s, curva `cubic-bezier(.22,1,.36,1)`, escalonado ~0,08 s.
- Bloques de contenido: aparición suave al entrar en pantalla, una sola vez.
- Fondo del hero: el código sube en bucle continuo (columnas de 70 y 90 s, solo `transform`).
- Scroll suave con Lenis; los clics del menú llevan con desplazamiento suave a la sección.
- Captura de proyecto: en hover (solo dispositivos con puntero fino), la captura de página completa se desplaza dentro del marco del navegador; al salir, vuelve.
- Con `prefers-reduced-motion: reduce`: sin Lenis, sin desplazamientos; todo aparece directamente.

## 6. Comportamiento por sección

### 6.1 Encabezado
- Fijo arriba. Transparente sobre el hero; al hacer scroll, fondo papel y borde inferior de 1 px.
- Enlace activo según la sección visible.
- Móvil: botón de menú que abre un menú a pantalla completa con los enlaces en tipografía display grande. Foco atrapado dentro, se cierra con Esc, con un clic en un enlace o en el botón.
- Enlace "Saltar al contenido" para teclado.

### 6.2 Proyectos (láminas)
Cada lámina contiene:
- Nombre del proyecto como título, sin numeración ni rótulos decorativos.
- Captura grande de escritorio dentro de un marco de navegador minimalista, más una captura de móvil superpuesta en una esquina.
- Descripción de 2–3 líneas como máximo.
- Ficha técnica en mono: **Rubro**, **Rol**, **Stack**. Sin año (decisión del usuario, 2026-10-25). Rol en ambos proyectos: "Diseño y desarrollo". Enlace de Plásticos Florida confirmado: https://plasticos-florida.vercel.app/.
- Enlace "Ver sitio ↗" (abre en pestaña nueva, con indicación accesible de ello).

Disposición: en escritorio, imagen y ficha alternan de lado en cada lámina; en móvil, imagen arriba y ficha debajo.

**Cantidad de proyectos** (decisión del constructor): como máximo 4 proyectos **destacados** se muestran como láminas grandes. Si hay más, el resto va en un **índice compacto** debajo, con una fila por proyecto (nombre, rubro, stack, año, enlace) y una vista previa pequeña de la captura al pasar el mouse en escritorio. Así la página no se alarga de más y se cuida el peso de las imágenes.

**Variantes:**
- El enlace "Ver sitio" es opcional: si el proyecto requiere login o no es público, se omite.
- La captura es opcional en el índice compacto. En las láminas destacadas es obligatoria; si no se puede generar (por ejemplo, detrás de un login), la provee el usuario.
- Si un proyecto es una app sin versión web, la lámina usa un marco de teléfono en lugar del de navegador.
- Si el rol fue parcial (por ejemplo, colaboración en un proyecto de terceros), la ficha lo dice tal cual.

Los proyectos se definen en un archivo de datos tipado (p. ej. `src/content/projects.ts`), con un campo `destacado` y enlace y capturas opcionales, para poder sumar o editar proyectos sin tocar componentes.

**Plásticos Florida — datos verificados en el sitio** (https://plasticos-florida.vercel.app/):
- Empresa familiar argentina fabricante de productos plásticos (bazar, cocina, jardín, macetas, herméticos, organizadores).
- El sitio incluye: inicio con productos destacados, sección "Sobre nosotros", contacto con formulario y botón de WhatsApp, página de catálogo `/productos`, metadatos SEO y Open Graph.
- Stack detectado: Next.js, Tailwind CSS, Vercel.
- Pendiente del usuario: rol (diseño, desarrollo o ambos), año y qué enlace mostrar (ver §8).

**El Galpón — datos verificados en el sitio y su código** (https://el-galpon-psi.vercel.app/), lámina 02:
- Sitio de pedidos online para una hamburguesería ("Hamburguesas a la parrilla").
- Flujo de pedido en tres pasos: elegir del menú, completar datos (delivery o retiro, dirección, forma de pago) y enviar el pedido armado por WhatsApp.
- Carta con categorías, variantes (tamaño, cantidad de medallones), extras y productos agotados; carrito.
- Panel de administración (`admin.html`) conectado a Supabase para editar carta, WhatsApp, costos y demoras de envío, zonas, horarios, dirección, avisos y si se toman pedidos.
- Seguimiento del pedido: el cliente ve el estado de su pedido, que se consulta a la base cada 30 s y solo se muestra con número de pedido y teléfono.
- Estado abierto/cerrado según los horarios.
- Ilustraciones SVG de los productos en estilo serigrafía, generadas por capas (las hamburguesas se arman según la cantidad de medallones).
- Si la base no responde, el sitio sigue funcionando con los datos locales.
- Stack detectado: HTML, CSS modular (tokens, componentes, secciones), JavaScript sin framework, Supabase, Vercel.
- **Es un proyecto demostrativo** (confirmado por el usuario): no hay negocio ni cliente real. La ficha lo presenta así (p. ej. Rubro: "Gastronomía · proyecto demostrativo") y no sugiere un cliente. Por eso el número de WhatsApp (`5493410000000`), los enlaces de WhatsApp, Instagram y mapa y la dirección son de relleno.
- Pendiente del usuario: rol y año.
- El panel requiere login: si se muestra en la lámina, la captura la provee el usuario o se genera con una sesión de prueba.

Capturas: las genera el constructor con un navegador sin interfaz (escritorio 1440 px de ancho, página completa; móvil 390 px), en WebP/AVIF vía `next/image`.

### 6.3 Servicios — quitada (2026-10-25)
El usuario decidió que lo que ofrece entra en el párrafo de Sobre mí y que «Cómo trabajo» no va. No hay sección propia ni enlace en el menú.

### 6.4 Sobre mí
- Un párrafo breve en primera persona, escrito a partir de lo que dé el usuario: quién es, qué hace y qué ofrece.
- Foto opcional, tratada en duotono tinta/papel para integrarse a la paleta.
- Habilidades en tres grupos, con los nombres y el contenido que dio el usuario: Desarrollo Frontend (React, Next.js, Vue.js, HTML, CSS, Tailwind CSS, Framer Motion), Desarrollo Backend (TypeScript, JavaScript, Node.js, Python, PHP, Laravel, PostgreSQL, MySQL, Supabase) y Herramientas y DevOps (Docker, Git, CI/CD (GitHub Actions), Linux/Bash, n8n, Vercel). Listas en mono, sin íconos, barras de porcentaje, niveles ni cifras.

### 6.5 Contacto (rehecha el 2026-10-25 con la referencia del usuario)
El usuario pidió que siga la estructura de una captura de referencia. Se toma la disposición, no los textos ni los datos.
- Fondo papel. Arriba, centrados, el título «Hablemos» y una frase breve.
- Columna izquierda: subtítulo «Escribime» y un párrafo corto; tarjetas con ícono para Email (enlace `mailto:` y botón «Copiar» con aviso accesible) y Ubicación (solo si hay dato); debajo, «Redes» con íconos de GitHub, LinkedIn y WhatsApp, cada uno solo si el usuario lo da.
- Columna derecha: tarjeta azul con un llamado («¿Arrancamos tu proyecto?»), una línea y el botón «Enviame un email» (`mailto:`). Si `available === true`, debajo va «Disponible para nuevos proyectos».
- Esquinas rectas como el resto del sitio; sin los círculos decorativos ni la barra bajo el título de la referencia (criterio limpio, §5.3).
- **Sin formulario:** la referencia no lo tiene. Se quitaron el formulario, la API de envío y Resend (están en el historial de git si se quieren recuperar).

### 6.6 Modo plano — descartado (2026-10-24)
Contradice el criterio limpio de §5.3.

## 7. Decisiones técnicas (del constructor, modificables)

- Next.js (App Router) + TypeScript + Tailwind CSS v4. Mismo stack que Plásticos Florida, para que el usuario pueda mantenerlo.
- Animaciones con CSS (transiciones y keyframes) más un `IntersectionObserver` propio para las apariciones; Lenis para scroll suave. Se descartó Motion: el sitio pesa menos y el contenido se ve aunque el JavaScript falle o tarde (las apariciones solo ocultan contenido cuando hay JS).
- `next/font` para las tres fuentes; `next/image` para imágenes.
- SEO: metadatos completos, imagen Open Graph generada con `next/og` usando la identidad visual, `sitemap.xml`, `robots.txt`, JSON-LD de tipo `Person`.
- Deploy en Vercel. El usuario todavía no tiene dominio: se publica en un subdominio de `vercel.app` y la URL base del sitio (metadatos, canonical, sitemap, imagen OG, JSON-LD) sale de una sola variable de entorno, para cambiarla cuando haya dominio propio.
- Contenido (proyectos, sobre mí, habilidades, contacto) en archivos de datos tipados bajo `src/content/`.

## 8. Contenido pendiente del usuario

1. ~~Nombre o marca~~ — Franco Cortez (2026-10-25).
2. Otros proyectos: nombre, enlace, rubro, rol, año y stack de cada uno.
3. Plásticos Florida: rol, año y qué enlace mostrar. El canonical del sitio apunta a `plasticosflorida.com.ar`, pero al 2026-10-23 ese dominio servía otro sitio desde otro servidor (no Vercel).
4. ~~Servicios y proceso~~ — no van como sección (2026-10-25); lo que ofrece entra en el párrafo de Sobre mí.
5. ~~"Sobre mí"~~ — el usuario pidió que lo redacte el constructor (2026-10-25); habilidades dadas por él. Queda a su revisión.
6. Canales de contacto (email, ubicación, WhatsApp, LinkedIn, GitHub). Formulario: no (2026-10-25).
7. Foto (opcional; por ahora no, 2026-10-25).
8. Si está disponible para proyectos (solo entonces se muestra un indicador de disponibilidad).

Todo este contenido lo aporta el usuario; no se toma nada del sitio de referencia. Lo que falte no bloquea las etapas: se usan los marcadores de §3 hasta tenerlo.

## 9. Etapas de implementación

1. **Base:** proyecto Next.js, tokens de color y tipografía, layout, encabezado (con menú móvil) y pie.
2. **Hero:** titular, propuesta y botones.
3. **Proyectos:** componente de lámina, archivo de datos, capturas y la lámina de Plásticos Florida.
4. **Sobre mí** (Servicios quitada en el checkpoint).
5. **Contacto:** canales, copiar email, formulario y envío.
6. **Pulido:** responsive en todos los tamaños, accesibilidad, SEO, imagen OG, 404, rendimiento.
7. *(Opcional, futuro)* Casos de estudio por proyecto, versión en inglés.

Cada etapa se muestra al usuario antes de pasar a la siguiente.

## 10. Lo que queda a criterio del constructor

- Disposición interna de cada proyecto. No hay maquetas aprobadas: el constructor la compone dentro de lo descrito y se valida con el usuario en la etapa 3.
- Estructura de carpetas y componentes, nombres de archivos.
- Valores finos de espaciado, escala tipográfica intermedia y tiempos de animación dentro de lo descrito.
- Diseño exacto del marco de navegador y del monograma (si hace falta).
- Herramienta para generar capturas.
- Breakpoints concretos, respetando el mínimo de 360 px.
