/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ASISTENTE_API?: string;
  readonly VITE_DISCORD_URL?: string;
  readonly VITE_WHATSAPP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
