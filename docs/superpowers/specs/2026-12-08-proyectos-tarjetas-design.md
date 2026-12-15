# Proyectos en tarjetas — diseño corto

Fecha: 2026-12-08. Aprobado por el usuario en el chat ("probemos de esa manera y luego te digo que corregimos").

## Intención

La sección Proyectos ocupa mucho alto con láminas grandes que alternan lados. El usuario la quiere más compacta y
más estética: título centrado y cada proyecto en su propia tarjeta. El público del portfolio son reclutadores; los
tres proyectos (Plásticos Florida, El Galpón, FABRIL) son demostrativos.

## Enfoques considerados

- **3 columnas (elegido por el usuario):** las tres tarjetas lado a lado, captura arriba y texto abajo. Lo más compacto;
  la captura queda más chica y se saca el celular superpuesto.
- **Una debajo de otra:** tarjetas de ancho completo, captura a un lado y texto al otro. Capturas más grandes, pero
  ocupa más alto.

## Diseño

- Título "Proyectos" centrado y debajo, centrada, la línea "Proyectos demostrativos que diseñé y desarrollé."
  (propuesta mía, aceptada). Si algún día hay un proyecto que no sea demostrativo, la línea pasa a "Proyectos que
  diseñé y desarrollé." y ese aviso vuelve a cada tarjeta.
- Tarjeta (de arriba hacia abajo): captura de escritorio en el marco de navegador (16:10, recorre la página al pasar
  el mouse, como ahora); rubro en mono mayúscula azul; nombre; descripción; tecnologías como etiquetas redondeadas;
  "Ver sitio ↗" al pie, alineado entre tarjetas.
- No se muestran "Rol" ni el celular superpuesto. Un proyecto con `device: 'phone'` muestra la captura móvil asomando
  en el mismo recuadro.
- Estilo como las tarjetas de Certificaciones: `rounded-2xl`, borde `linea`, el borde se oscurece al pasar el mouse.
- Grilla: una columna en celular y tablet, tres en escritorio (`lg`).

## Fuera de alcance

Textos del resto de la página para reclutadores (queda para después, según lo que diga el usuario).

## Decisiones mías

Una columna en tablet (en dos columnas la tercera tarjeta quedaría sola); la línea bajo el título; ocultar "Rol"
porque es igual en los tres.
