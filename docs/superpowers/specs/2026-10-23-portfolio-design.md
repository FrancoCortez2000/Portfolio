# Portfolio personal — Documento de diseño

Fecha: 2026-10-23
Estado: aprobado por el usuario el 2026-10-23 como base para empezar; se irá refinando etapa por etapa. Contenido personal pendiente.

## 1. Intención

Un portfolio personal dedicado **exclusivamente** al diseño y desarrollo de sitios web y aplicaciones. Su trabajo es convencer a **potenciales clientes** de que el autor puede construirles un sitio o una app de calidad, y llevarlos a contactarlo.

El concepto se llama **«A medida»**: lo que se ofrece es lo contrario de una plantilla, y el propio sitio lo demuestra con el lenguaje visual del oficio (planos, cotas, retículas, anotaciones técnicas), como si mostrara cómo está construido.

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
| — | — | Encabezado fijo | Nombre o logo, enlaces Proyectos · Servicios · Sobre mí · Contacto, botón "Hablemos". |
| 00 | `#inicio` | Hero | Titular, frase de propuesta, dos botones, retícula y cotas animadas. |
| 01 | `#proyectos` | Proyectos | Láminas grandes numeradas; Plásticos Florida primero. |
| 02 | `#servicios` | Servicios | 3–4 servicios + forma de trabajar en pasos. |
| 03 | `#sobre-mi` | Sobre mí | Párrafo breve, foto opcional, habilidades agrupadas. |
| 04 | `#contacto` | Contacto | Sección invertida (fondo tinta), canales y formulario corto. |
| — | — | Pie | Nombre, enlaces, "volver arriba", año. |

Además: página 404 con la misma identidad (un plano "sin construir" y botón para volver).

## 5. Dirección visual (decidida)

### 5.1 Paleta

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#F2EEE6` | Fondo general (cálido, no blanco). |
| `--tinta` | `#151412` | Texto principal; fondo de secciones invertidas. |
| `--azul` | `#2B3BFF` | Único acento: enlaces, marcas, cotas, foco, detalles. Contraste sobre papel ≈ 5,7:1. |
| `--linea` | `#CFC8BB` | Retícula, separadores, bordes finos. |
| `--tinta-suave` | derivado de tinta (≈ 70 %) | Texto secundario; debe mantener AA. |

En secciones invertidas: fondo `--tinta`, texto `--papel`, acento azul aclarado lo necesario para mantener AA sobre fondo oscuro. Sin modo oscuro global (el contraste entre secciones claras e invertidas ya da el ritmo).

### 5.2 Tipografía (todas en Google Fonts, cargadas con `next/font`)

- **Display:** Bricolage Grotesque — titulares enormes, interlineado apretado (~0,9), tracking ligeramente negativo.
- **Acento:** Fraunces itálica — solo para palabras clave dentro de los titulares (p. ej. "a medida"), en azul.
- **Texto:** Instrument Sans — cuerpo ~17 px, interlineado 1,6.
- **Anotaciones:** JetBrains Mono — 12 px, mayúsculas, tracking amplio. Rótulos de sección (`01 — PROYECTOS`), cotas, fichas técnicas, `FIG. 01`.

Escala orientativa: titular del hero `clamp(3.5rem, 11vw, 10rem)`; títulos de sección `clamp(2.5rem, 6vw, 5.5rem)`.

### 5.3 Elementos propios del concepto

- **Retícula visible:** líneas guía verticales de 1 px en `--linea`, que se dibujan al cargar el hero y quedan muy tenues en el resto del sitio como textura.
- **Cotas y anotaciones:** pequeñas marcas técnicas en mono junto a titulares e imágenes (`↔ 1440`, `h1 · 160px`, `FIG. 01`). Decorativas: `aria-hidden`, y deben ser ciertas (si dice `h1 · 160px`, el h1 mide eso en ese ancho, o se usa una anotación no numérica).
- **Láminas de proyecto:** cada proyecto se presenta como una lámina técnica numerada con ficha (ver §6.2).
- **Modo plano** (etapa opcional final, ver §6.6).

### 5.4 Movimiento

Sutil y preciso. Solo `transform` y `opacity`.
- Titulares: aparición línea por línea con máscara (desplazamiento vertical desde 100 %), ~0,8 s, curva `cubic-bezier(.22,1,.36,1)`, escalonado ~0,08 s.
- Líneas de retícula y cotas: se trazan (escala 0 → 1) al entrar en pantalla.
- Bloques de contenido: aparición suave al entrar en pantalla, una sola vez.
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
- Rótulo: `01 / NOMBRE DEL PROYECTO` y `FIG. 01`.
- Captura grande de escritorio dentro de un marco de navegador minimalista, más una captura de móvil superpuesta en una esquina.
- Descripción de 2–3 líneas como máximo.
- Ficha técnica en mono: **Rubro**, **Rol**, **Año**, **Stack**.
- Enlace "Ver sitio ↗" (abre en pestaña nueva, con indicación accesible de ello).

Disposición: en escritorio, imagen y ficha alternan de lado en cada lámina; en móvil, imagen arriba y ficha debajo.

**Cantidad de proyectos** (decisión del constructor): como máximo 4 proyectos **destacados** se muestran como láminas grandes. Si hay más, el resto va en un **índice compacto** debajo, con una fila por proyecto (número, nombre, rubro, stack, año, enlace) y una vista previa pequeña de la captura al pasar el mouse en escritorio. Así la página no se alarga de más y se cuida el peso de las imágenes.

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

### 6.3 Servicios
- 3–4 servicios definidos por el usuario, cada uno con nombre, una línea de descripción y un número (`02.1`, `02.2`…).
- "Cómo trabajo": los pasos del proceso del usuario en una línea horizontal con cotas (vertical en móvil). Propuesta a confirmar: Charla inicial → Diseño → Desarrollo → Lanzamiento.

### 6.4 Sobre mí
- Un párrafo breve en primera persona, escrito a partir de lo que dé el usuario.
- Foto opcional, tratada en duotono tinta/papel para integrarse a la paleta.
- Habilidades en grupos (Diseño, Frontend, Backend, Herramientas) como listas en mono. Sin barras de porcentaje, niveles ni cifras.

### 6.5 Contacto
- Sección invertida (fondo tinta). Titular grande: "¿Tenés un proyecto? *Hablemos.*"
- Email con botón "Copiar" (confirma con un aviso breve y accesible) y enlace `mailto:`.
- WhatsApp, LinkedIn y GitHub según lo que dé el usuario.
- Formulario corto: nombre, email, tipo de proyecto (sitio web / app / otro), mensaje. Validación en el cliente y en el servidor, estados de envío, éxito y error claros, campo trampa anti-spam.
- Envío del formulario: Route Handler de Next.js que manda el mensaje por email con Resend (decisión del constructor; ver §8). Sin dominio verificado, Resend solo puede enviar desde `onboarding@resend.dev` al email del dueño de la cuenta, que alcanza para recibir las consultas. Con dominio propio se verifica y se envía desde una dirección del dominio.

### 6.6 Modo plano (etapa opcional final)
Un interruptor en el encabezado ("Ver plano") que pone `data-mode="plano"` en `<html>`:
- Muestra una retícula de columnas superpuesta.
- Dibuja el contorno de cada componente principal en azul con su nombre en mono (`Hero / h1`, `Lámina 01 / Captura`), tomado de atributos `data-label`.
- Las imágenes pasan a cajas de trama con su tamaño.
- Accesible por teclado; la preferencia se recuerda en el navegador del visitante; se apaga con el mismo botón o Esc.

## 7. Decisiones técnicas (del constructor, modificables)

- Next.js (App Router) + TypeScript + Tailwind CSS v4. Mismo stack que Plásticos Florida, para que el usuario pueda mantenerlo.
- Animaciones con CSS (transiciones y keyframes) más un `IntersectionObserver` propio para las apariciones; Lenis para scroll suave. Se descartó Motion: el sitio pesa menos y el contenido se ve aunque el JavaScript falle o tarde (las apariciones solo ocultan contenido cuando hay JS).
- `next/font` para las cuatro fuentes; `next/image` para imágenes.
- SEO: metadatos completos, imagen Open Graph generada con `next/og` usando la identidad visual, `sitemap.xml`, `robots.txt`, JSON-LD de tipo `Person`.
- Deploy en Vercel. El usuario todavía no tiene dominio: se publica en un subdominio de `vercel.app` y la URL base del sitio (metadatos, canonical, sitemap, imagen OG, JSON-LD) sale de una sola variable de entorno, para cambiarla cuando haya dominio propio.
- Contenido (proyectos, servicios, habilidades, contacto) en archivos de datos tipados bajo `src/content/`.

## 8. Contenido pendiente del usuario

1. Nombre o marca a mostrar, y logo si existe (si no hay, se diseña un monograma con la tipografía display).
2. Otros proyectos: nombre, enlace, rubro, rol, año y stack de cada uno.
3. Plásticos Florida: rol, año y qué enlace mostrar. El canonical del sitio apunta a `plasticosflorida.com.ar`, pero al 2026-10-23 ese dominio servía otro sitio desde otro servidor (no Vercel).
4. Servicios concretos que ofrece y su proceso de trabajo real.
5. Texto o datos para "Sobre mí" y lista de habilidades.
6. Canales de contacto (email, WhatsApp, LinkedIn, GitHub) y si quiere formulario.
7. Foto (opcional).
8. Si está disponible para proyectos (solo entonces se muestra un indicador de disponibilidad).

Todo este contenido lo aporta el usuario; no se toma nada del sitio de referencia. Lo que falte no bloquea las etapas: se usan los marcadores de §3 hasta tenerlo.

## 9. Etapas de implementación

1. **Base:** proyecto Next.js, tokens de color y tipografía, retícula, layout, encabezado (con menú móvil) y pie.
2. **Hero:** titular, propuesta, botones, retícula y cotas animadas.
3. **Proyectos:** componente de lámina, archivo de datos, capturas y la lámina de Plásticos Florida.
4. **Servicios y Sobre mí.**
5. **Contacto:** canales, copiar email, formulario y envío.
6. **Pulido:** responsive en todos los tamaños, accesibilidad, SEO, imagen OG, 404, rendimiento.
7. *(Opcional)* Modo plano.
8. *(Opcional, futuro)* Casos de estudio por proyecto, versión en inglés.

Cada etapa se muestra al usuario antes de pasar a la siguiente.

## 10. Lo que queda a criterio del constructor

- Composición del hero (posición del titular, número de columnas de la retícula, ubicación de las cotas) y disposición interna de la lámina. No hay maquetas aprobadas: el constructor las compone dentro de lo descrito y se validan con el usuario en la revisión de las etapas 2 y 3.
- Redacción provisoria del titular y la frase del hero, a validar con el usuario en la etapa 2.
- Estructura de carpetas y componentes, nombres de archivos.
- Valores finos de espaciado, escala tipográfica intermedia y tiempos de animación dentro de lo descrito.
- Diseño exacto del marco de navegador, de las cotas y del monograma (si hace falta).
- Herramienta para generar capturas.
- Breakpoints concretos, respetando el mínimo de 360 px.
