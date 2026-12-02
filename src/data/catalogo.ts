/* Contenido de la web. Precios y condiciones deben coincidir con asistente/src/catalogo.js
 * (lo que responde el asistente 24/7). Si cambias uno, cambia el otro. */

export type Servicio = { num: string; href: string; titulo: string; desc: string };
export type Plan = { nombre: string; precio: string; periodo: string; desc: string; incluye: string[] };
export type GrupoPlanes = { id: string; titulo: string; tipo: string; planes: Plan[]; nota?: string };
export type Paso = { titulo: string; desc: string };
export type Item = { titulo: string; desc: string };
export type Pregunta = { q: string; a: string };

export const servicios: Servicio[] = [
  { num: "01", href: "planes-web", titulo: "Creación de páginas web", desc: "Diseñamos y construimos tu web completa con el estilo de tu negocio, lista para publicar." },
  { num: "02", href: "planes-soporte", titulo: "Soporte del servicio", desc: "Cambios, correcciones y ayuda mensual para que tu web siempre funcione." },
  { num: "03", href: "planes-opt", titulo: "Optimización de la web", desc: "Más velocidad, mejor posicionamiento en buscadores y una web que se ve bien en el móvil." },
  { num: "+", href: "asistente", titulo: "Asistente 24/7 con voz", desc: "Responde a tus clientes a toda hora y sincroniza todo con Discord y WhatsApp." },
];

export const gruposPlanes: GrupoPlanes[] = [
  {
    id: "planes-web",
    titulo: "Creación de páginas web",
    tipo: "pago único",
    planes: [
      { nombre: "Inicio", precio: "$150", periodo: " único", desc: "Una página para presentar tu negocio.", incluye: ["1 página adaptable a móvil", "Diseño con tus colores y logo", "Botón de contacto a WhatsApp", "1 ronda de cambios"] },
      { nombre: "Negocio", precio: "$350", periodo: " único", desc: "La web completa de tu negocio.", incluye: ["Hasta 5 secciones o páginas", "Formulario de contacto y mapa", "SEO básico para buscadores", "2 rondas de cambios"] },
      { nombre: "Pro", precio: "$700", periodo: " único", desc: "Web completa con asistente 24/7.", incluye: ["Hasta 10 páginas", "Asistente con voz 24/7", "Sincronización con Discord y WhatsApp", "3 rondas de cambios"] },
    ],
  },
  {
    id: "planes-soporte",
    titulo: "Soporte del servicio",
    tipo: "mensual",
    planes: [
      { nombre: "Básico", precio: "$15", periodo: "/mes", desc: "Para mantener tu web al día.", incluye: ["Corrección de fallas", "Hasta 2 cambios pequeños al mes", "Respuesta en 48 horas"] },
      { nombre: "Estándar", precio: "$35", periodo: "/mes", desc: "Soporte con revisión mensual.", incluye: ["Hasta 6 cambios al mes", "Revisión mensual de velocidad y errores", "Respuesta en 24 horas"] },
      { nombre: "Premium", precio: "$70", periodo: "/mes", desc: "Atención prioritaria.", incluye: ["Hasta 15 cambios al mes", "Asistente 24/7 incluido", "Prioridad en la atención"] },
    ],
    nota: "¿Tu plan no incluye el asistente 24/7? Puedes añadirlo por $30/mes.",
  },
  {
    id: "planes-opt",
    titulo: "Optimización de la web",
    tipo: "pago único",
    planes: [
      { nombre: "Diagnóstico", precio: "$60", periodo: " único", desc: "Saber qué mejorar en tu web.", incluye: ["Informe de velocidad y SEO técnico", "Errores y problemas en móvil", "Lista de mejoras priorizada"] },
      { nombre: "Optimización completa", precio: "$180", periodo: " único", desc: "Aplicamos las mejoras por ti.", incluye: ["Diagnóstico incluido", "Imágenes, carga y SEO técnico", "Informe de antes y después"] },
    ],
  },
];

export const pasos: Paso[] = [
  { titulo: "Cuéntanos tu idea", desc: "Nos dices qué necesitas y a quién va dirigida tu web." },
  { titulo: "Definimos el estilo", desc: "Eliges colores, tipografía y secciones. Te mostramos una propuesta." },
  { titulo: "Construimos tu web", desc: "La creamos y puedes ver el avance antes de publicar." },
  { titulo: "Activamos el asistente", desc: "Conectamos el asistente de voz con tu Discord y WhatsApp." },
  { titulo: "Entrega y soporte", desc: "Publicamos y seguimos atentos a lo que necesites." },
];

export const ventajasAsistente: string[] = [
  "Activo las 24 horas, todos los días",
  "Atiende por texto y por voz en tu web",
  "Información enviada y sincronizada a Discord y WhatsApp",
  "Pasa el caso a una persona cuando hace falta",
];

export const canales: Item[] = [
  { titulo: "Texto y voz", desc: "El cliente escribe o habla con el asistente desde tu web." },
  { titulo: "Discord", desc: "Cada consulta llega a tu servidor, en el canal que elijas." },
  { titulo: "WhatsApp", desc: "Las conversaciones también se sincronizan con tu WhatsApp." },
  { titulo: "Equipo humano", desc: "Un asesor toma el caso cuando el cliente lo pide." },
];

export const temasSoporte: Item[] = [
  { titulo: "Cambios en tu web", desc: "Textos, imágenes, precios y secciones nuevas." },
  { titulo: "Fallas y errores", desc: "Si algo no funciona, lo revisamos y lo corregimos." },
  { titulo: "Ajustes del asistente", desc: "Respuestas, voz y horarios de atención." },
  { titulo: "Discord y WhatsApp", desc: "Conexión, canales y avisos de tus clientes." },
  { titulo: "Pagos y facturación", desc: "Planes, renovaciones y comprobantes." },
  { titulo: "Dudas generales", desc: "Lo que necesites saber de tu servicio." },
];

export const preguntas: Pregunta[] = [
  { q: "¿Cuánto tarda en estar lista mi web?", a: "Plan Inicio: 5 días hábiles. Plan Negocio: 10 días hábiles. Plan Pro: 20 días hábiles. Diagnóstico: 3 días y Optimización completa: 7 días hábiles. Los días cuentan desde que recibimos el anticipo y tu material (logo, textos y fotos). Te confirmamos la fecha exacta antes de empezar." },
  { q: "¿Qué incluye el asistente de voz 24/7?", a: "Responde por texto y voz las preguntas de tus clientes, a toda hora, y comparte cada conversación con Discord y WhatsApp." },
  { q: "¿Cómo me llegan los mensajes de mis clientes?", a: "Se sincronizan en tu servidor de Discord y en WhatsApp, así puedes verlos y responder desde donde ya estás." },
  { q: "¿Qué métodos de pago aceptan?", a: "Pago móvil y transferencia bancaria en Venezuela (en bolívares, a la tasa oficial del día), USDT por Binance Pay, Zinli, Wally y PayPal. Los datos de cobro te los damos al contratar. En los pagos únicos pagas 50% para empezar y 50% al aprobar el resultado, antes de publicar. El Diagnóstico se paga completo por adelantado. El soporte y el asistente se pagan cada mes por adelantado, sin permanencia: los cancelas con 5 días de aviso." },
  { q: "¿Puedo pedir cambios después de la entrega?", a: "Sí. Los errores de lo entregado se corrigen gratis durante 15 días. Los ajustes posteriores van en tu plan de soporte según su cantidad de cambios al mes. Cada plan de creación incluye sus rondas de cambios antes de publicar, y una ronda adicional cuesta $20." },
  { q: "¿Y si quiero cancelar o que me devuelvan el dinero?", a: "Si cancelas antes de recibir el primer avance, te devolvemos el 100% del anticipo. Si cancelas después, el anticipo no se devuelve porque cubre el trabajo hecho, pero te entregamos todo lo avanzado. El Diagnóstico no se reembolsa una vez entregado el informe, y el mes de soporte en curso tampoco." },
];
