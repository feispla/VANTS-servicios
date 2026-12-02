/** Configuración por variables de entorno de Vite (ver .env.example). */
export const config = {
  asistenteApi: (import.meta.env.VITE_ASISTENTE_API ?? "").trim(),
  discordUrl: (import.meta.env.VITE_DISCORD_URL ?? "").trim(),
  whatsappUrl: (import.meta.env.VITE_WHATSAPP_URL ?? "").trim(),
};
