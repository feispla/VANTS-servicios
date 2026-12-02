import { createContext, useContext } from "react";

export type AsistenteCtx = { abierto: boolean; abrir: () => void; cerrar: () => void; alternar: () => void };

export const AsistenteContext = createContext<AsistenteCtx | null>(null);

export function useAsistente(): AsistenteCtx {
  const c = useContext(AsistenteContext);
  if (!c) throw new Error("useAsistente fuera de AsistenteContext");
  return c;
}
