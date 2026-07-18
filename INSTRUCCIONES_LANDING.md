# Instrucciones — Landing Page lávamelo todo

Crea un sitio web informativo de una sola página (con secciones) para "lávamelo todo", un servicio de lavado y detallado de vehículos a domicilio en El Salvador. No hay backend, no hay base de datos, no hay sistema de reservas — todo botón de acción abre WhatsApp con un mensaje pre-armado.

## Stack

- Next.js 14+ (App Router), TypeScript, TailwindCSS.
- Un solo proyecto, sin monorepo, sin apps/api, sin Prisma, sin Docker.
- Deploy objetivo: Vercel (o `next export` si se pide estático puro).

## Link de WhatsApp (usar en TODOS los CTA del sitio)

```
https://wa.me/50370047971?text=Hola%2C%20quiero%20agendar%20un%20lavado%20a%20domicilio%20con%20l%C3%A1vamelo%20todo
```

Debe abrir en una pestaña nueva (`target="_blank" rel="noopener noreferrer"`).

## Secciones de la página (una sola ruta `/`, scroll con anchors)

1. **Hero**
   - Headline: "Tu carro limpio, sin perder tu tiempo ni el control"
   - Subheadline: "Agenda tu lavado en minutos por WhatsApp. Elige tu paquete, confirma tu dirección y un técnico llega a ti."
   - Botón principal: "Agenda tu cita" → link de WhatsApp de arriba.
   - Sellos de confianza (badges pequeños): "Servicio a domicilio" · "Equipo y productos premium" · "Historial de tu vehículo"

2. **Paquetes** (tarjetas: Básico, Premium, Detailing)
   - Cada tarjeta: nombre, breve descripción de qué incluye, y un botón secundario "Agendar este paquete" → mismo link de WhatsApp pero con el texto del mensaje ajustado al paquete (ej. agrega `%20-%20Paquete%20Premium` al final del `text=`).

3. **Cómo funciona** (3 pasos, con íconos)
   - Paso 1: Escríbenos por WhatsApp y cuéntanos qué necesitas.
   - Paso 2: Coordinamos fecha, hora y dirección.
   - Paso 3: Un técnico llega a tu domicilio con equipo propio.

4. **Por qué lávamelo todo** (diferenciadores, 3-4 puntos cortos)
   - Basados en la propuesta de valor real del proyecto: servicio confiable, sin coordinación informal, equipo estandarizado, seguimiento del servicio.

5. **Footer**
   - Botón de WhatsApp repetido.
   - Zona de cobertura (ej. Santa Tecla, Antiguo Cuscatlán, Santa Elena — ajustable).
   - Redes sociales (placeholders de Instagram/Facebook, pueden ser `#`).

## Sistema de diseño

- Paleta: primario `#0B1D3A` (azul marino), secundario `#C9D6E3`, acento `#3B82F6`, fondo `#F7F9FB`, texto `#111827`.
- Tipografía: encabezados Poppins (SemiBold/Bold), cuerpo Inter.
- Mobile-first — la mayoría de quienes hagan clic en "Agenda tu cita" vendrán desde el celular directo a WhatsApp.

## Al terminar

Dame el comando para correrlo local (`npm run dev`) y confirma que el botón de WhatsApp abre correctamente con el mensaje pre-cargado antes de darlo por terminado.
