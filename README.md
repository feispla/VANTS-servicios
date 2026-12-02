# VANTS · Servicios

Web de servicios de **VANTS GAMES**: creación de páginas web, precios y planes, estilo y proceso de creación, soporte del servicio y asistente con voz 24/7 sincronizado con Discord y WhatsApp.

> Este sitio es **independiente** de `vants.cc` (comunidad y torneos, repo `VANTSGAMES/VANTSGames-web`). No comparte código ni despliegue con él.

## Estado

Borrador en Preview. **No está publicado en ningún dominio.** Publicar requiere autorización expresa.

## Estructura

| Archivo | Qué es |
| --- | --- |
| `index.html` | Página completa (inicio, servicios, precios, proceso, asistente, soporte, FAQ, contacto) |
| `styles.css` | Estilos (oscuro, adaptable a móvil) |

HTML y CSS puros, sin dependencias ni paso de build. Para verla en local: `python3 -m http.server 8000` y abrir `http://localhost:8000`.

## Pendiente de completar (marcado entre corchetes en `index.html`)

- Nombre, precio y contenido de cada plan: `[PLAN 1..3]`, `[PRECIO]`, `[QUÉ INCLUYE]`
- Tiempo de entrega, métodos de pago y política de cambios
- Enlaces reales de contacto: `[ENLACE DE DISCORD]`, `[ENLACE DE WHATSAPP]`

No se usan datos ficticios: lo que no está definido queda como marcador.

## Siguiente fase (requiere autorización)

- Dominio o subdominio de publicación (por ejemplo `servicios.vants.cc`)
- Asistente 24/7 con voz, reutilizando el bot de Discord (`VANTSbot-cf`) y el núcleo de IA (`feispla/vantscore`)
- Sincronización de conversaciones con Discord y WhatsApp
