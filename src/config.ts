/** Configuración pública de la web. Las variables de entorno de Vite (ver .env.example)
 * sobrescriben estos valores; sin ellas se usan los de producción. */
export const config = {
  asistenteApi: (import.meta.env.VITE_ASISTENTE_API ?? "https://vants-asistente.vants.workers.dev/chat").trim(),
  discordUrl: (import.meta.env.VITE_DISCORD_URL ?? "").trim(),
  whatsappUrl: (import.meta.env.VITE_WHATSAPP_URL ?? "https://wa.me/584244248387").trim(),
};
