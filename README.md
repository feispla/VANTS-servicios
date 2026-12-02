# VANTS · Servicios

Web de servicios de **VANTS GAMES**: creación de páginas web, precios y planes, estilo y proceso de creación, soporte del servicio y asistente con voz 24/7 sincronizado con Discord y WhatsApp.

> Este sitio es **independiente** de `vants.cc` (comunidad y torneos, repo `VANTSGAMES/VANTSGames-web`). No comparte código ni despliegue con él.

## Estado

Destino: **servicios.vants.cc**, servido por el Worker de Cloudflare `vants-servicios` (`wrangler.toml` de la raíz: recursos estáticos de `dist/` con fallback de SPA y dominio propio). Publicar: `npm run deploy` (requiere `wrangler login` o `CLOUDFLARE_API_TOKEN`) y autorización expresa del propietario.

## Estructura

Stack: **React + TypeScript + Vite + Tailwind CSS (v4) + wouter + TanStack Query**.

| Ruta / archivo | Qué es |
| --- | --- |
| `/` → `src/pages/Home.tsx` | Portada: inicio, servicios, precios, proceso, asistente, resumen de soporte, contacto |
| `/soporte` → `src/pages/Soporte.tsx` | Centro de soporte: temas, preguntas frecuentes, contacto |
| `src/data/catalogo.ts` | Todo el contenido: servicios, planes y precios, pasos, FAQ |
| `src/components/AsistenteWidget.tsx` | Widget del asistente: chat de texto (mutación de TanStack Query), dictado por voz y lectura en voz alta |
| `src/index.css` | Tema de Tailwind (colores y fuentes de la marca) |
| `asistente/` | Worker de Cloudflare del asistente 24/7 (`/chat`), con pruebas (`npm run test:asistente`) |

```bash
npm install
npm run dev     # http://localhost:8000 (el origen que el Worker permite hoy)
npm run lint    # tsc
npm run build   # dist/
```

Los valores públicos de producción (URL del asistente, WhatsApp, invitación de Discord) están en `src/config.ts`; un `.env` (ver `.env.example`) puede sobrescribirlos. Un enlace vacío hace que el botón muestre «Próximamente». **Nunca** poner un webhook de Discord en la web: es un secreto del Worker del asistente.

## Servicios y precios (propuesta)

Precios en USD, ajustables en `src/data/catalogo.ts`. Dominio y alojamiento los paga el cliente.

| Servicio | Plan | Precio |
| --- | --- | --- |
| Creación de páginas web (pago único) | Inicio / Negocio / Pro | $150 / $350 / $700 |
| Soporte del servicio (mensual) | Básico / Estándar / Premium | $15 / $35 / $70 por mes |
| Optimización de la web (pago único) | Diagnóstico / Completa | $60 / $180 |
| Asistente 24/7 adicional | — | $30 por mes |

Estos precios son una propuesta basada en rangos de mercado para freelancers en Latinoamérica; el propietario decide los definitivos.

## Condiciones definidas

| Tema | Definición |
| --- | --- |
| Entrega | Inicio 5 días hábiles · Negocio 10 · Pro 20 · Diagnóstico 3 · Optimización completa 7 · Asistente adicional 3. Cuentan desde el anticipo y el material del cliente. |
| Pagos | Pago móvil y transferencia en Venezuela (bolívares, tasa oficial del día), USDT (Binance Pay), Zinli, Wally, PayPal. |
| Esquema de pago | Pago único: 50% al empezar y 50% al aprobar, antes de publicar. Diagnóstico: 100% por adelantado. Soporte y asistente: mensual por adelantado, sin permanencia (5 días de aviso). |
| Cambios | Rondas incluidas según plan; ronda adicional $20. Errores de lo entregado: gratis por 15 días. |
| Reembolsos | Antes del primer avance: 100% del anticipo. Después: no se devuelve, se entrega lo avanzado. Diagnóstico entregado y mes de soporte en curso: sin reembolso. |

Estas condiciones las definió el asistente por orden del propietario; se editan en `src/data/catalogo.ts` (precios y preguntas frecuentes) y en `asistente/src/catalogo.js`, que deben mantenerse iguales.

## Pendiente de completar

- Invitación de Discord (`discordUrl` en `src/config.ts`). WhatsApp ya está: `wa.me/584244248387`
- Confirmar que las cuentas de cobro (Binance Pay, Zinli, PayPal, Pago móvil) existen a nombre del propietario
- Confirmar el costo real del asistente 24/7 (uso de IA y mensajería) antes de fijar su precio

No se usan datos ficticios: los enlaces que no existen quedan como marcador.

## Asistente 24/7

- **Web:** botón «Habla con el asistente». Escribe o habla (micrófono del navegador) y puede leer las respuestas en voz alta. La voz usa el navegador: sin costo extra, pero depende de Chrome, Edge o Safari.
- **Worker (`asistente/`):** recibe el mensaje, responde con Claude usando solo el catálogo de servicios y precios (`src/catalogo.js`), guarda el historial 24 h y **espeja cada conversación en un canal de Discord** por webhook. Si el visitante pide una persona o contratar, avisa al staff con «Pide asesor». Sin menciones: el texto del visitante nunca puede notificar a nadie.
- **Protecciones:** solo el origen permitido, tope de mensajes por sesión, por IP y por día global (tope de gasto), mensajes de máximo 600 caracteres, el visitante no puede cambiar las reglas del asistente.
- **Estado:** programado y probado (10 pruebas), **no desplegado**. En la web se activa con `VITE_ASISTENTE_API`.

### Para activarlo (requiere autorización del propietario)

1. Crear el KV: `wrangler kv namespace create CHAT_KV` y pegar su id en `asistente/wrangler.toml`.
2. Secretos: `wrangler secret put ANTHROPIC_API_KEY` y `wrangler secret put DISCORD_WEBHOOK_URL` (webhook de un canal **privado** del staff).
3. Poner el dominio real de la web en `ALLOWED_ORIGINS`.
4. `wrangler deploy` dentro de `asistente/` y poner la URL `/chat` en `VITE_ASISTENTE_API` (`.env`).

## Siguiente fase

- Sincronización con **WhatsApp** (WhatsApp Business Cloud API de Meta: requiere cuenta de empresa verificada, un número y plantillas aprobadas)
- Dominio o subdominio de publicación (por ejemplo `servicios.vants.cc`)
- Costo real por conversación (uso de IA) para fijar el precio del asistente adicional
