// VANTS Servicios — Cloudflare Worker (Static SPA Assets + Discord OAuth2 SSO across *.vants.cc)
const SESSION_COOKIE = "vt_session";
const STATE_COOKIE = "vt_oauth_state";
const SESSION_TTL_SEC = 60 * 60 * 24 * 30;

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try { out[k] = decodeURIComponent(v); } catch { out[k] = v; }
  }
  return out;
}

function b64uEncode(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64uDecode(str) {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function randomHex(nBytes = 16) {
  const buf = new Uint8Array(nBytes);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function getHmacKey(env) {
  const secret = env.SESSION_SECRET || env.DISCORD_CLIENT_SECRET || "vants-servicios-fallback";
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

async function signSession(payload, env) {
  const key = await getHmacKey(env);
  const data = b64uEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return `${data}.${b64uEncode(new Uint8Array(sigBuf))}`;
}

async function verifySession(token, env) {
  if (!token || !token.includes(".")) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  try {
    const key = await getHmacKey(env);
    const ok = await crypto.subtle.verify("HMAC", key, b64uDecode(sig), new TextEncoder().encode(data));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(b64uDecode(data)));
    if (!payload?.id || (payload.exp && Date.now() > payload.exp)) return null;
    return payload;
  } catch {
    return null;
  }
}

function cookieStr(name, value, maxAgeSec, host = "") {
  const domainAttr = host === "vants.cc" || host.endsWith(".vants.cc") ? "; Domain=.vants.cc" : "";
  return `${name}=${encodeURIComponent(value)}; Path=/${domainAttr}; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSec}`;
}

function jsonNoStore(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const clientId = env.DISCORD_CLIENT_ID || "1564805627979632730";
    const redirectUri = `${url.origin}/api/auth/discord/callback`;
    const oauthConfigured = Boolean(clientId && env.DISCORD_CLIENT_SECRET);

    if (url.pathname === "/api/auth/discord/login" && request.method === "GET") {
      if (!oauthConfigured) {
        return Response.redirect(`${url.origin}/?auth_setup=1`, 302);
      }
      const oauthState = randomHex(16);
      const authUrl = new URL("https://discord.com/oauth2/authorize");
      authUrl.searchParams.set("client_id", clientId);
      authUrl.searchParams.set("response_type", "code");
      authUrl.searchParams.set("redirect_uri", redirectUri);
      authUrl.searchParams.set("scope", "identify");
      authUrl.searchParams.set("state", oauthState);
      return new Response(null, {
        status: 302,
        headers: {
          Location: authUrl.toString(),
          "Set-Cookie": cookieStr(STATE_COOKIE, oauthState, 600),
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/auth/discord/callback" && request.method === "GET") {
      if (!oauthConfigured) return Response.redirect(`${url.origin}/?auth_setup=1`, 302);
      const errParam = url.searchParams.get("error");
      if (errParam) return Response.redirect(`${url.origin}/?discord_error=${encodeURIComponent(errParam)}`, 302);

      const code = url.searchParams.get("code");
      const returnedState = url.searchParams.get("state");
      const cookies = parseCookies(request.headers.get("Cookie") || "");
      if (!code || !returnedState || !cookies[STATE_COOKIE] || cookies[STATE_COOKIE] !== returnedState) {
        return Response.redirect(`${url.origin}/?discord_error=invalid_state`, 302);
      }

      try {
        const body = new URLSearchParams({
          client_id: clientId,
          client_secret: env.DISCORD_CLIENT_SECRET,
          grant_type: "authorization_code",
          code,
          redirect_uri: redirectUri,
        });
        const tokRes = await fetch("https://discord.com/api/v10/oauth2/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        });
        if (!tokRes.ok) return Response.redirect(`${url.origin}/?discord_error=token_exchange_failed`, 302);
        const tok = await tokRes.json();

        const meRes = await fetch("https://discord.com/api/v10/users/@me", {
          headers: { Authorization: `Bearer ${tok.access_token}` },
        });
        if (!meRes.ok) return Response.redirect(`${url.origin}/?discord_error=user_fetch_failed`, 302);
        const me = await meRes.json();
        const uid = String(me.id);
        const avatarUrl = me.avatar
          ? `https://cdn.discordapp.com/avatars/${uid}/${me.avatar}.png?size=256`
          : `https://cdn.discordapp.com/embed/avatars/${Number(BigInt(uid) >> 22n) % 6}.png`;

        const sessionToken = await signSession({
          id: uid,
          username: me.username,
          displayName: me.global_name || me.username,
          avatar: avatarUrl,
          exp: Date.now() + SESSION_TTL_SEC * 1000,
        }, env);

        const headers = new Headers({
          Location: `${url.origin}/?discord_login=ok`,
          "Cache-Control": "no-store",
        });
        headers.append("Set-Cookie", cookieStr(SESSION_COOKIE, sessionToken, SESSION_TTL_SEC, url.hostname));
        headers.append("Set-Cookie", cookieStr(STATE_COOKIE, "", 0));
        return new Response(null, { status: 302, headers });
      } catch {
        return Response.redirect(`${url.origin}/?discord_error=oauth_exception`, 302);
      }
    }

    if (url.pathname === "/api/auth/me" && request.method === "GET") {
      const cookies = parseCookies(request.headers.get("Cookie") || "");
      const sess = await verifySession(cookies[SESSION_COOKIE], env);
      if (!sess) {
        return jsonNoStore({ authenticated: false, oauthConfigured, clientId, redirectUri, user: null });
      }
      return jsonNoStore({
        authenticated: true,
        oauthConfigured,
        clientId,
        redirectUri,
        user: {
          discordId: sess.id,
          username: sess.username,
          displayName: sess.displayName || sess.username,
          avatar: sess.avatar,
        },
      });
    }

    if (url.pathname === "/api/auth/logout" && (request.method === "POST" || request.method === "GET")) {
      const headers = new Headers({ "Cache-Control": "no-store" });
      headers.append("Set-Cookie", cookieStr(SESSION_COOKIE, "", 0, url.hostname));
      headers.append("Set-Cookie", cookieStr(SESSION_COOKIE, "", 0));
      if (request.method === "GET") {
        headers.set("Location", `${url.origin}/`);
        return new Response(null, { status: 302, headers });
      }
      headers.set("Content-Type", "application/json; charset=utf-8");
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    return env.ASSETS.fetch(request);
  },
};
