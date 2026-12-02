import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { AsistenteInactivo, preguntarAsistente } from "../lib/asistente";
import { useAsistente } from "./AsistenteContext";

/* Widget del asistente 24/7: chat de texto + voz (dictado y lectura en voz alta).
 * Todo el texto se pinta como texto de React (nunca HTML). */

type Quien = "bot" | "yo" | "nota";
type Mensaje = { id: number; texto: string; quien: Quien };

type Reconocedor = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};
type ConstructorReconocedor = new () => Reconocedor;

function reconocedorDisponible(): ConstructorReconocedor | undefined {
  const w = window as unknown as { SpeechRecognition?: ConstructorReconocedor; webkitSpeechRecognition?: ConstructorReconocedor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

const SIN_RESPUESTA = "No pude responder ahora. Escríbenos por Discord o WhatsApp.";
const INACTIVO = "El asistente todavía no está activo. Escríbenos por Discord o WhatsApp desde la sección de contacto.";

let siguienteId = 1;
const msg = (texto: string, quien: Quien): Mensaje => ({ id: siguienteId++, texto, quien });

export function AsistenteWidget() {
  const { abierto, alternar } = useAsistente();
  const [mensajes, setMensajes] = useState<Mensaje[]>(() => [
    msg("¡Hola! Pregúntame por precios, servicios o cómo crear tu web. También puedes hablarme con el micrófono.", "bot"),
  ]);
  const [texto, setTexto] = useState("");
  const [leer, setLeer] = useState(false);
  const [escuchando, setEscuchando] = useState(false);
  const [aviso, setAviso] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<Reconocedor | null>(null);
  const leerRef = useRef(leer);
  leerRef.current = leer;

  const hayVoz = typeof window !== "undefined" && "speechSynthesis" in window;
  const hayDictado = typeof window !== "undefined" && !!reconocedorDisponible();

  const agregar = (...m: Mensaje[]) => setMensajes((prev) => [...prev, ...m]);

  const hablar = (t: string) => {
    if (!leerRef.current || !hayVoz) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "es-ES";
    window.speechSynthesis.speak(u);
  };

  const chat = useMutation({
    mutationFn: preguntarAsistente,
    onSuccess: (d) => {
      const r = d.reply || SIN_RESPUESTA;
      agregar(msg(r, "bot"));
      hablar(r);
      if (d.asesor) agregar(msg("Avisé a un asesor del equipo para que continúe contigo.", "nota"));
    },
    onError: (e) => {
      agregar(msg(e instanceof AsistenteInactivo ? INACTIVO : "Sin conexión con el asistente. Inténtalo de nuevo en un momento.", "bot"));
    },
  });

  const enviar = (t: string) => {
    const limpio = t.trim();
    if (!limpio || chat.isPending) return;
    agregar(msg(limpio, "yo"));
    chat.mutate(limpio);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    enviar(texto);
    setTexto("");
  };

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [mensajes, chat.isPending]);

  useEffect(() => {
    if (abierto) inputRef.current?.focus();
  }, [abierto]);

  useEffect(() => () => recRef.current?.stop(), []);

  const alternarVoz = () => {
    setLeer((v) => {
      if (v && hayVoz) window.speechSynthesis.cancel();
      return !v;
    });
  };

  const alternarDictado = () => {
    const SR = reconocedorDisponible();
    if (!SR) return;
    if (escuchando) {
      recRef.current?.stop();
      return;
    }
    const rec = new SR();
    rec.lang = "es-ES";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (ev) => enviar(ev.results[0][0].transcript);
    rec.onend = () => {
      setEscuchando(false);
      setAviso("");
    };
    rec.onerror = () => {
      setEscuchando(false);
      setAviso("No pude oírte. Inténtalo otra vez.");
    };
    recRef.current = rec;
    try {
      rec.start();
      setEscuchando(true);
      setAviso("Escuchando…");
    } catch {
      /* ya estaba escuchando */
    }
  };

  const estado = chat.isPending ? "Escribiendo…" : aviso;
  const herramienta =
    "min-h-10 cursor-pointer rounded-[10px] border border-line px-3.5 text-sm font-medium text-ink aria-pressed:border-soft aria-pressed:bg-bubble";

  return (
    <>
      <button
        type="button"
        onClick={alternar}
        aria-expanded={abierto}
        aria-controls="asistente-panel"
        className="fixed right-5 bottom-5 z-50 min-h-12 cursor-pointer rounded-full bg-accent px-[22px] py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,.4)] hover:bg-accent-hover"
      >
        {abierto ? "Cerrar asistente" : "Habla con el asistente"}
      </button>

      <section
        id="asistente-panel"
        aria-label="Asistente de VANTS"
        hidden={!abierto}
        className="fixed right-5 bottom-20 z-50 flex max-h-[min(560px,calc(100vh-110px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_16px_48px_rgba(0,0,0,.5)] [&[hidden]]:hidden"
      >
        <header className="flex justify-between gap-3 border-b border-line px-[18px] py-3.5 text-white">
          <strong>Asistente VANTS</strong>
          <span className="text-[13px] text-soft" aria-live="polite">{estado}</span>
        </header>

        <div ref={logRef} role="log" aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4">
          {mensajes.map((m) => (
            <p
              key={m.id}
              className={
                m.quien === "yo"
                  ? "max-w-[88%] self-end rounded-[14px] rounded-br-[4px] bg-accent px-3.5 py-2.5 text-[15px] break-words text-white"
                  : m.quien === "nota"
                    ? "self-center text-center text-[13px] text-soft"
                    : "max-w-[88%] self-start rounded-[14px] rounded-bl-[4px] bg-bubble px-3.5 py-2.5 text-[15px] break-words"
              }
            >
              {m.texto}
            </p>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex gap-2 border-t border-line px-4 pt-3 pb-2">
          <label htmlFor="as-input" className="sr-only">Tu mensaje</label>
          <input
            id="as-input"
            ref={inputRef}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={600}
            autoComplete="off"
            placeholder="Escribe tu pregunta…"
            className="min-h-11 min-w-0 flex-1 rounded-[10px] border border-line bg-bg px-3.5 text-[15px] text-ink placeholder:text-dim"
          />
          <button
            type="submit"
            disabled={chat.isPending}
            className="min-h-11 cursor-pointer rounded-[10px] bg-accent px-4 text-[15px] font-semibold text-white disabled:opacity-60"
          >
            Enviar
          </button>
        </form>

        {(hayDictado || hayVoz) && (
          <div className="flex gap-2 px-4 pb-3.5">
            {hayDictado && (
              <button type="button" onClick={alternarDictado} aria-pressed={escuchando} aria-label="Dictar por voz" className={herramienta}>
                {escuchando ? "Detener" : "Hablar"}
              </button>
            )}
            {hayVoz && (
              <button type="button" onClick={alternarVoz} aria-pressed={leer} className={herramienta}>
                Voz: {leer ? "activada" : "desactivada"}
              </button>
            )}
          </div>
        )}
      </section>
    </>
  );
}
