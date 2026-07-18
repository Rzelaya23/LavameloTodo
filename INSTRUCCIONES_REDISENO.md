# Instrucciones — Rediseño visual de la landing (lávamelo todo)

El sitio funciona correctamente (WhatsApp, estructura, contenido), pero el diseño actual es plano y genérico: texto sobre fondo sólido, badges sin jerarquía, cero movimiento, cero elementos visuales más allá de tipografía. Vamos a resolver eso.

Antes de tocar código, actúa como el director de diseño de un estudio que le da a cada cliente una identidad visual irrepetible. Este cliente ya rechazó una versión que se sentía "hecha con plantilla" — este rediseño tiene que sentirse deliberado, no genérico.

## El sujeto real (úsalo para inspirarte, no solo el copy)

lávamelo todo es un servicio de lavado y detallado de vehículos **a domicilio** en El Salvador, posicionado como premium: el diferenciador es que un técnico llega a tu casa con equipo propio, en vez de que tú vayas a un carwash informal. El mundo visual de este negocio es: agua, brillo, precisión, superficie limpia reflejando luz, la comodidad de no moverte de tu casa. Evita el cliché de "app de servicios genérica" — esto se parece más a detailing automotriz de alta gama que a un Uber cualquiera.

## Paso 1 — Antes de escribir código, dame un plan de diseño compacto

Preséntame:
- **Paleta:** 4-6 colores con hex, cada uno con su rol (no solo "azul y blanco" — dime por qué cada tono).
- **Tipografía:** una fuente display con carácter (usada con moderación) + una fuente de cuerpo complementaria. Evita defaults típicos de IA (nada de fondo crema #F4F1EA con acento terracota, nada de negro puro con un solo acento neón).
- **Layout:** concepto de cada sección en una frase + un wireframe ASCII rápido.
- **Elemento firma:** UNA cosa visual memorable que represente el negocio — puede ser una ilustración SVG (silueta de un auto con un efecto de "barrido de brillo"), un patrón de gotas de agua sutil, una animación de scroll específica. Solo una — el resto de la página debe quedar tranquilo alrededor de ese elemento.

Espera mi confirmación de este plan antes de generar el código completo.

## Paso 2 — Al construir

- **Movimiento con propósito, no decoración:** hover states reales en botones y tarjetas (elevación, cambio sutil de color), scroll-reveal en las secciones al entrar en viewport, quizás una animación de carga en el hero. Nada de animación por animación — si no ayuda a transmitir "premium", no va.
- **Jerarquía visual real:** las tres tarjetas de paquetes necesitan profundidad (sombra, borde sutil, la de "Premium" debe destacar claramente sobre las otras dos — no solo con texto sino con tratamiento visual). Los badges de confianza del hero no deben verse como pastillas sueltas — dales un propósito visual (íconos, o intégralos de otra forma).
- **Sin fotos reales disponibles:** ya que no tenemos banco de fotos del negocio, usa ilustración vectorial (SVG) propia relacionada al mundo del detailing/agua en vez de dejar solo texto — no uses stock photos genéricas de sitios de terceros.
- Mobile-first, respeta `prefers-reduced-motion`, mantén el foco de teclado visible en los CTA.
- Los 5 links de WhatsApp ya funcionan — no los toques, solo el diseño alrededor de ellos.

## Al terminar

Corre `npm run dev`, toma capturas del resultado en desktop y mobile, y critica tu propio trabajo en 2-3 líneas antes de dármelo: ¿qué se ve deliberado y qué todavía se siente genérico?
