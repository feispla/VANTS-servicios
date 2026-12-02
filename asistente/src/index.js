import { systemPrompt } from "./catalogo.js";

/**
 * Worker del asistente 24/7 de VANTS Servicios.
 *  POST /chat   { session, message } -> { reply, asesor }
 *  GET  /salud
 * Cada conversación se espeja en un canal de Discord (webhook). WhatsApp: fase siguiente.
 */

const MAX_MSG = 600;          // caracteres por mensaje del visitante
const MAX_HIST = 16;          // mensajes guardados por conversación
const TTL = 86400;            // 24 h
const LIM_SESION = 30;        // mensajes por sesión y día
const LIM_IP = 60;            // mensajes por IP y día
const LIM_DIA = 1000;         // mensajes globales por día (tope de gasto)
const SESION_OK = /^[A-Za-z0-9_-]{16,64}$/;

function origenes(env) {
  return String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
}

function cabeceras(env, req) {
  const o = req.headers.get("Origin") || "";
  const ok = origenes(env).includes(o);
  return {
    ok,
    h: {
      "Access-Control-Allow-Origin": ok ? o : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  };
}

const json = (obj, status, h) => new Response(JSON.stringify(obj), { status, headers: h });

async function contar(kv, clave, tope) {
  const n = Number((await kv.get(clave)) || 0);
  if (n >= tope) return false;
  await kv.put(clave, String(n + 1), { expirationTtl: TTL });
  return true;
}

async function preguntarIA(env, historial) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: env.MODELO || "claude-haiku-5-5", max_tokens: 400, system: systemPrompt(), messages: historial }),
  });
  if (!r.ok) throw new Error("ia_" + r.status);
  const d = await r.json();
  const t = (d.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  if (!t) throw new Error("ia_vacia");
  return t;
}

/** Espejo en Discord. Sin menciones: el texto del visitante nunca puede avisar a nadie. */
async function aDiscord(env, sesion, usuario, respuesta, asesor) {
  if (!env.DISCORD_WEBHOOK_URL) return;
  const codigo = sesion.slice(0, 6);
  const corto = (t, n) => (t.length > n ? t.slice(0, n) + "…" : t);
  const contenido = `${asesor ? "🔔 **Pide asesor** · " : ""}**Conversación ${codigo}**\n**Visitante:** ${corto(usuario, 700)}\n**Asistente:** ${corto(respuesta, 900)}`;
  try {
    await fetch(env.DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "Asistente VANTS", content: corto(contenido, 1900), allowed_mentions: { parse: [] } }),
    });
  } catch { /* el espejo es best-effort: nunca rompe la respuesta al visitante */ }
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const { ok, h } = cabeceras(env, req);

    if (req.method === "GET" && url.pathname === "/salud") {
      return json({ ok: true, ia: !!env.ANTHROPIC_API_KEY, discord: !!env.DISCORD_WEBHOOK_URL }, 200, h);
    }
    if (req.method === "OPTIONS") return new Response(null, { status: ok ? 204 : 403, headers: h });
    if (!(req.method === "POST" && url.pathname === "/chat")) return json({ error: "no_encontrado" }, 404, h);
    if (!ok) return json({ error: "origen_no_permitido" }, 403, h);
    if (!env.ANTHROPIC_API_KEY || !env.CHAT_KV) return json({ error: "no_configurado" }, 503, h);

    let cuerpo;
    try { cuerpo = await req.json(); } catch { return json({ error: "json_invalido" }, 400, h); }
    const sesion = typeof cuerpo?.session === "string" ? cuerpo.session : "";
    const mensaje = typeof cuerpo?.message === "string" ? cuerpo.message.trim() : "";
    if (!SESION_OK.test(sesion)) return json({ error: "sesion_invalida" }, 400, h);
    if (!mensaje || mensaje.length > MAX_MSG) return json({ error: "mensaje_invalido", max: MAX_MSG }, 400, h);

    const hoy = new Date().toISOString().slice(0, 10);
    const ip = req.headers.get("CF-Connecting-IP") || "sin-ip";
    const permitido =
      (await contar(env.CHAT_KV, `dia:${hoy}`, LIM_DIA)) &&
      (await contar(env.CHAT_KV, `ip:${ip}:${hoy}`, LIM_IP)) &&
      (await contar(env.CHAT_KV, `ses:${sesion}:${hoy}`, LIM_SESION));
    if (!permitido) return json({ error: "limite", reply: "Llegaste al límite de mensajes por hoy. Un asesor puede continuar contigo por Discord o WhatsApp." }, 429, h);

    const previo = JSON.parse((await env.CHAT_KV.get(`h:${sesion}`)) || "[]");
    const historial = [...previo, { role: "user", content: mensaje }].slice(-MAX_HIST);
    while (historial.length && historial[0].role !== "user") historial.shift();

    let texto;
    try { texto = await preguntarIA(env, historial); }
    catch { return json({ error: "ia_no_disponible", reply: "Ahora mismo no puedo responder. Un asesor te atenderá en breve.", asesor: true }, 502, h); }

    const asesor = /\[ASESOR\]\s*$/.test(texto);
    const reply = texto.replace(/\[ASESOR\]\s*$/, "").trim();

    await env.CHAT_KV.put(`h:${sesion}`, JSON.stringify([...historial, { role: "assistant", content: reply }].slice(-MAX_HIST)), { expirationTtl: TTL });
    ctx.waitUntil(aDiscord(env, sesion, mensaje, reply, asesor));
    return json({ reply, asesor }, 200, h);
  },
};
