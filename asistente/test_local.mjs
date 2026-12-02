import test from "node:test";
import assert from "node:assert/strict";
import worker from "./src/index.js";

const ORIGEN = "https://servicios.ejemplo.test";
const SESION = "abcdefghijklmnop1234";

function kv() {
  const m = new Map();
  return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); }, _m: m };
}

function entorno(extra = {}) {
  return { ALLOWED_ORIGINS: ORIGEN, ANTHROPIC_API_KEY: "k", DISCORD_WEBHOOK_URL: "https://discord.test/hook", CHAT_KV: kv(), ...extra };
}

/** Simula Anthropic y Discord. Devuelve las llamadas hechas. */
function simular(textoIA) {
  const llamadas = [];
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), init });
    if (String(url).includes("anthropic")) return new Response(JSON.stringify({ content: [{ type: "text", text: textoIA }] }), { status: 200 });
    return new Response(null, { status: 204 });
  };
  return llamadas;
}

const ctx = () => { const p = []; return { waitUntil: (x) => p.push(x), esperar: () => Promise.all(p) }; };

function pedir(env, cuerpo, { origen = ORIGEN, ip = "1.1.1.1", metodo = "POST", ruta = "/chat" } = {}) {
  const c = ctx();
  const req = new Request("https://asistente.test" + ruta, {
    method: metodo,
    headers: { "content-type": "application/json", Origin: origen, "CF-Connecting-IP": ip },
    body: metodo === "POST" ? JSON.stringify(cuerpo) : undefined,
  });
  return worker.fetch(req, env, c).then(async (r) => { await c.esperar(); return r; });
}

test("responde y espeja en Discord sin menciones", async () => {
  const llamadas = simular("El plan Negocio cuesta $350.");
  const r = await pedir(entorno(), { session: SESION, message: "¿Cuánto cuesta la web de 5 páginas? @everyone" });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.reply, "El plan Negocio cuesta $350.");
  assert.equal(d.asesor, false);
  const discord = llamadas.find((l) => l.url.includes("discord"));
  assert.ok(discord, "debe espejar en Discord");
  assert.deepEqual(JSON.parse(discord.init.body).allowed_mentions, { parse: [] });
});

test("el marcador [ASESOR] se quita y avisa al staff", async () => {
  const llamadas = simular("Claro, un asesor te contacta.\n[ASESOR]");
  const r = await pedir(entorno(), { session: SESION, message: "Quiero hablar con una persona" });
  const d = await r.json();
  assert.equal(d.asesor, true);
  assert.equal(d.reply, "Claro, un asesor te contacta.");
  assert.match(JSON.parse(llamadas.find((l) => l.url.includes("discord")).init.body).content, /Pide asesor/);
});

test("rechaza origen no permitido", async () => {
  simular("x");
  const r = await pedir(entorno(), { session: SESION, message: "hola" }, { origen: "https://malo.test" });
  assert.equal(r.status, 403);
});

test("valida sesión y mensaje", async () => {
  simular("x");
  assert.equal((await pedir(entorno(), { session: "corta", message: "hola" })).status, 400);
  assert.equal((await pedir(entorno(), { session: SESION, message: "" })).status, 400);
  assert.equal((await pedir(entorno(), { session: SESION, message: "a".repeat(601) })).status, 400);
});

test("sin configuración responde 503", async () => {
  simular("x");
  const r = await pedir(entorno({ ANTHROPIC_API_KEY: "" }), { session: SESION, message: "hola" });
  assert.equal(r.status, 503);
});

test("límite por sesión", async () => {
  simular("ok");
  const env = entorno();
  let ultimo;
  for (let i = 0; i < 31; i++) ultimo = await pedir(env, { session: SESION, message: "hola " + i });
  assert.equal(ultimo.status, 429);
});

test("si la IA falla, no rompe y deriva a un asesor", async () => {
  globalThis.fetch = async () => new Response("error", { status: 500 });
  const r = await pedir(entorno(), { session: SESION, message: "hola" });
  assert.equal(r.status, 502);
  assert.equal((await r.json()).asesor, true);
});

test("si Discord falla, el visitante igual recibe respuesta", async () => {
  globalThis.fetch = async (url) => {
    if (String(url).includes("anthropic")) return new Response(JSON.stringify({ content: [{ type: "text", text: "Hola" }] }), { status: 200 });
    throw new Error("discord caído");
  };
  const r = await pedir(entorno(), { session: SESION, message: "hola" });
  assert.equal(r.status, 200);
});

test("el historial se conserva entre mensajes", async () => {
  const llamadas = simular("ok");
  const env = entorno();
  await pedir(env, { session: SESION, message: "primero" });
  await pedir(env, { session: SESION, message: "segundo" });
  const ia = llamadas.filter((l) => l.url.includes("anthropic")).at(-1);
  const msgs = JSON.parse(ia.init.body).messages;
  assert.deepEqual(msgs.map((m) => m.content), ["primero", "ok", "segundo"]);
});

test("el prompt incluye el catálogo con entrega, pagos y reembolsos", async () => {
  const llamadas = simular("ok");
  await pedir(entorno(), { session: SESION, message: "hola" });
  const sys = JSON.parse(llamadas.find((l) => l.url.includes("anthropic")).init.body).system;
  assert.match(sys, /"precio":350/);
  assert.match(sys, /10 días hábiles/);
  assert.match(sys, /USDT/);
  assert.match(sys, /100% del anticipo/);
});
