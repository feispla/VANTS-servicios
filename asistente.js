/* Widget del asistente 24/7: chat de texto + voz (dictado y lectura en voz alta).
 * Configuración en index.html: window.VANTS_ASISTENTE = { api: "https://.../chat" }.
 * Con api vacío el widget avisa que aún no está activo. El texto del visitante y de
 * la IA se muestra siempre con textContent (nunca innerHTML). */
(function () {
  var cfg = window.VANTS_ASISTENTE || {};
  var panel = document.getElementById("asistente-panel");
  var abrir = document.getElementById("asistente-abrir");
  if (!panel || !abrir) return;

  var log = panel.querySelector(".as-log");
  var form = panel.querySelector("form");
  var input = panel.querySelector("input[name=mensaje]");
  var btnMic = panel.querySelector(".as-mic");
  var btnVoz = panel.querySelector(".as-voz");
  var estado = panel.querySelector(".as-estado");
  var ocupado = false;
  var leer = false;

  function sesion() {
    var id = "";
    try { id = sessionStorage.getItem("vants_as") || ""; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
      var a = new Uint8Array(18);
      crypto.getRandomValues(a);
      id = Array.prototype.map.call(a, function (b) { return b.toString(36).padStart(2, "0"); }).join("").slice(0, 32);
      try { sessionStorage.setItem("vants_as", id); } catch (e) {}
    }
    return id;
  }

  function burbuja(texto, quien) {
    var p = document.createElement("p");
    p.className = "as-msg " + quien;
    p.textContent = texto;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  }

  function hablar(texto) {
    if (!leer || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = "es-ES";
    window.speechSynthesis.speak(u);
  }

  async function enviar(texto) {
    if (ocupado || !texto) return;
    burbuja(texto, "yo");
    if (!cfg.api) {
      burbuja("El asistente todavía no está activo. Escríbenos por Discord o WhatsApp desde la sección de contacto.", "bot");
      return;
    }
    ocupado = true;
    estado.textContent = "Escribiendo…";
    try {
      var r = await fetch(cfg.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session: sesion(), message: texto }),
      });
      var d = await r.json().catch(function () { return {}; });
      var resp = d.reply || "No pude responder ahora. Escríbenos por Discord o WhatsApp.";
      burbuja(resp, "bot");
      hablar(resp);
      if (d.asesor) burbuja("Avisé a un asesor del equipo para que continúe contigo.", "nota");
    } catch (e) {
      burbuja("Sin conexión con el asistente. Inténtalo de nuevo en un momento.", "bot");
    } finally {
      ocupado = false;
      estado.textContent = "";
    }
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var t = input.value.trim();
    input.value = "";
    enviar(t);
  });

  abrir.addEventListener("click", function () {
    var visible = panel.hasAttribute("hidden");
    if (visible) { panel.removeAttribute("hidden"); input.focus(); } else { panel.setAttribute("hidden", ""); }
    abrir.setAttribute("aria-expanded", String(visible));
  });

  // Lectura en voz alta
  if (!("speechSynthesis" in window)) btnVoz.hidden = true;
  btnVoz.addEventListener("click", function () {
    leer = !leer;
    btnVoz.setAttribute("aria-pressed", String(leer));
    btnVoz.textContent = leer ? "Voz: activada" : "Voz: desactivada";
    if (!leer && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  // Dictado por voz
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { btnMic.hidden = true; return; }
  var rec = new SR();
  rec.lang = "es-ES";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  var escuchando = false;
  rec.onresult = function (ev) {
    var t = ev.results[0][0].transcript;
    input.value = t;
    enviar(t.trim());
    input.value = "";
  };
  rec.onend = function () { escuchando = false; btnMic.setAttribute("aria-pressed", "false"); estado.textContent = ""; };
  rec.onerror = function () { escuchando = false; btnMic.setAttribute("aria-pressed", "false"); estado.textContent = "No pude oírte. Inténtalo otra vez."; };
  btnMic.addEventListener("click", function () {
    if (escuchando) { rec.stop(); return; }
    try { rec.start(); escuchando = true; btnMic.setAttribute("aria-pressed", "true"); estado.textContent = "Escuchando…"; } catch (e) {}
  });
})();
