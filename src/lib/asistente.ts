import { config } from "../config";

export type RespuestaAsistente = { reply?: string; asesor?: boolean };

/** Id de sesión estable por pestaña, con el formato que exige el Worker. */
export function sesionId(): string {
  let id = "";
  try {
    id = sessionStorage.getItem("vants_as") ?? "";
  } catch {
    /* almacenamiento bloqueado */
  }
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
    const a = new Uint8Array(18);
    crypto.getRandomValues(a);
    id = Array.from(a, (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 32);
    try {
      sessionStorage.setItem("vants_as", id);
    } catch {
      /* almacenamiento bloqueado */
    }
  }
  return id;
}

export class AsistenteInactivo extends Error {}

/** POST /chat { session, message } -> { reply, asesor } */
export async function preguntarAsistente(mensaje: string): Promise<RespuestaAsistente> {
  if (!config.asistenteApi) throw new AsistenteInactivo();
  const r = await fetch(config.asistenteApi, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session: sesionId(), message: mensaje }),
  });
  const d = (await r.json().catch(() => ({}))) as RespuestaAsistente;
  return d;
}
