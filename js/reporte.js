/* Cancionero MV - reporte de problemas (crea un ticket en GitLab, sin cuenta).
 *
 * Flujo: formulario -> Worker de Cloudflare (REPORT_ENDPOINT) -> GitLab Issues.
 * El token de GitLab vive SOLO en el Worker; esta web nunca lo ve.
 * Mientras REPORT_ENDPOINT este vacio, el boton cae al correo de contacto de siempre.
 */
(function () {
  "use strict";

  // === CONFIGURACION (se completa al desplegar el Worker, ver README del Worker) ===
  var REPORT_ENDPOINT = ""; // p. ej. "https://cancionero-tickets.TU-SUBDOMINIO.workers.dev/report"
  var TURNSTILE_SITE_KEY = ""; // clave PUBLICA de Cloudflare Turnstile (opcional, recomendada)
  // ================================================================================

  var MAX_DESC = 2000;
  var MIN_DESC = 10;
  var MAX_IMG = 2.5 * 1024 * 1024;
  var IMG_TYPES = ["image/png", "image/jpeg", "image/webp"];

  var T = {
    es: { title: "Reportar un problema", sub: "No necesitas ninguna cuenta", type: "Tipo", bug: "Error en la app", mejora: "Sugerencia de mejora", pregunta: "Pregunta", contenido: "Error en un canto o contenido", desc: "¿Qué pasó?", descPh: "Cuéntanos qué hacías y qué ocurrió (mínimo 10 caracteres)", email: "Tu correo (opcional, solo para responderte)", img: "Captura de pantalla (opcional)", send: "Enviar reporte", sending: "Enviando…", ok: "¡Gracias! Recibimos tu reporte.", okRef: "Referencia", err: "No pudimos enviar el reporte. Inténtalo de nuevo en un rato.", short: "Escribe al menos 10 caracteres.", bigImg: "La imagen es muy grande (máximo 2,5 MB).", badImg: "Usa una imagen PNG, JPG o WEBP.", close: "Cerrar", privacy: "Se adjuntan datos técnicos básicos (versión, navegador, idioma). Tu descripción puede publicarse en GitHub: no escribas datos personales.", retry: "Demasiados intentos. Espera un momento.", sub2: "sin cuenta" },
    en: { title: "Report a problem", sub: "No account needed", type: "Type", bug: "App bug", mejora: "Improvement idea", pregunta: "Question", contenido: "Song or content error", desc: "What happened?", descPh: "Tell us what you were doing and what happened (at least 10 characters)", email: "Your email (optional, only to reply)", img: "Screenshot (optional)", send: "Send report", sending: "Sending…", ok: "Thank you! We received your report.", okRef: "Reference", err: "We couldn't send the report. Please try again in a while.", short: "Write at least 10 characters.", bigImg: "The image is too large (max 2.5 MB).", badImg: "Use a PNG, JPG or WEBP image.", close: "Close", privacy: "Basic technical data (version, browser, language) is attached. Your description may be published on GitHub: do not include personal data.", retry: "Too many attempts. Please wait a moment." },
    it: { title: "Segnala un problema", sub: "Non serve nessun account", type: "Tipo", bug: "Errore dell'app", mejora: "Idea di miglioramento", pregunta: "Domanda", contenido: "Errore in un canto o contenuto", desc: "Cos'è successo?", descPh: "Raccontaci cosa facevi e cosa è successo (almeno 10 caratteri)", email: "La tua email (facoltativa, solo per risponderti)", img: "Schermata (facoltativa)", send: "Invia segnalazione", sending: "Invio…", ok: "Grazie! Abbiamo ricevuto la segnalazione.", okRef: "Riferimento", err: "Non siamo riusciti a inviare la segnalazione. Riprova tra poco.", short: "Scrivi almeno 10 caratteri.", bigImg: "L'immagine è troppo grande (max 2,5 MB).", badImg: "Usa un'immagine PNG, JPG o WEBP.", close: "Chiudi", privacy: "Vengono allegati dati tecnici di base (versione, browser, lingua). La descrizione può essere pubblicata su GitHub: non scrivere dati personali.", retry: "Troppi tentativi. Attendi un momento." },
    pt: { title: "Relatar um problema", sub: "Não precisa de conta", type: "Tipo", bug: "Erro no app", mejora: "Ideia de melhoria", pregunta: "Pergunta", contenido: "Erro em um canto ou conteúdo", desc: "O que aconteceu?", descPh: "Conte o que você fazia e o que aconteceu (mínimo 10 caracteres)", email: "Seu e-mail (opcional, só para responder)", img: "Captura de tela (opcional)", send: "Enviar relatório", sending: "Enviando…", ok: "Obrigado! Recebemos seu relatório.", okRef: "Referência", err: "Não foi possível enviar o relatório. Tente de novo daqui a pouco.", short: "Escreva pelo menos 10 caracteres.", bigImg: "A imagem é muito grande (máx. 2,5 MB).", badImg: "Use uma imagem PNG, JPG ou WEBP.", close: "Fechar", privacy: "Dados técnicos básicos (versão, navegador, idioma) são anexados. Sua descrição pode ser publicada no GitHub: não escreva dados pessoais.", retry: "Muitas tentativas. Aguarde um momento." },
    fr: { title: "Signaler un problème", sub: "Aucun compte nécessaire", type: "Type", bug: "Bug de l'app", mejora: "Idée d'amélioration", pregunta: "Question", contenido: "Erreur dans un chant ou contenu", desc: "Que s'est-il passé ?", descPh: "Dites-nous ce que vous faisiez et ce qui s'est passé (10 caractères minimum)", email: "Votre e-mail (facultatif, pour vous répondre)", img: "Capture d'écran (facultative)", send: "Envoyer le signalement", sending: "Envoi…", ok: "Merci ! Nous avons reçu votre signalement.", okRef: "Référence", err: "Impossible d'envoyer le signalement. Réessayez dans un moment.", short: "Écrivez au moins 10 caractères.", bigImg: "L'image est trop grande (max 2,5 Mo).", badImg: "Utilisez une image PNG, JPG ou WEBP.", close: "Fermer", privacy: "Des données techniques de base (version, navigateur, langue) sont jointes. Votre description peut être publiée sur GitHub : n'écrivez pas de données personnelles.", retry: "Trop de tentatives. Patientez un instant." },
    de: { title: "Problem melden", sub: "Kein Konto nötig", type: "Art", bug: "App-Fehler", mejora: "Verbesserungsidee", pregunta: "Frage", contenido: "Fehler in Lied oder Inhalt", desc: "Was ist passiert?", descPh: "Beschreibe, was du getan hast und was passiert ist (mind. 10 Zeichen)", email: "Deine E-Mail (optional, nur für die Antwort)", img: "Screenshot (optional)", send: "Meldung senden", sending: "Wird gesendet…", ok: "Danke! Wir haben deine Meldung erhalten.", okRef: "Referenz", err: "Die Meldung konnte nicht gesendet werden. Bitte später erneut versuchen.", short: "Schreibe mindestens 10 Zeichen.", bigImg: "Das Bild ist zu groß (max. 2,5 MB).", badImg: "Verwende ein PNG-, JPG- oder WEBP-Bild.", close: "Schließen", privacy: "Technische Basisdaten (Version, Browser, Sprache) werden angehängt. Deine Beschreibung kann auf GitHub veröffentlicht werden: keine persönlichen Daten angeben.", retry: "Zu viele Versuche. Bitte kurz warten." }
  };

  function lang() {
    var l = (typeof idiomaApp === "string" ? idiomaApp : document.documentElement.lang || "es").split("-")[0];
    return T[l] ? l : "es";
  }
  function tx(k) { var d = T[lang()]; return d[k] != null ? d[k] : T.es[k]; }

  var modal = null;
  var openedAt = 0;
  var turnstileId = null;
  var turnstileToken = "";
  var appVersion = "";

  function injectStyles() {
    if (document.getElementById("rptStyles")) return;
    var s = document.createElement("style");
    s.id = "rptStyles";
    s.textContent =
      ".rpt-form{display:flex;flex-direction:column;gap:10px;padding:4px 2px}" +
      ".rpt-form label{font-size:12.5px;font-weight:600;display:flex;flex-direction:column;gap:4px}" +
      ".rpt-form select,.rpt-form textarea,.rpt-form input[type=email],.rpt-form input[type=file]{font:inherit;font-size:13px;padding:8px 10px;border-radius:10px;border:1px solid rgba(128,128,128,.35);background:rgba(128,128,128,.10);color:inherit}" +
      ".rpt-form textarea{min-height:110px;resize:vertical}" +
      ".rpt-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}" +
      ".rpt-msg{font-size:12.5px;min-height:18px}" +
      ".rpt-msg.err{color:#ff6b6b}.rpt-msg.ok{color:#4cd08a;font-weight:600}" +
      ".rpt-note{font-size:11px;opacity:.65}" +
      ".rpt-send{font:inherit;font-weight:700;padding:10px 14px;border:0;border-radius:12px;cursor:pointer;background:var(--boton-tema,#1da1f2);color:#fff}" +
      ".rpt-send[disabled]{opacity:.6;cursor:default}" +
      "#rptModal .about-body{overflow:auto}";
    document.head.appendChild(s);
  }

  function build() {
    injectStyles();
    var m = document.createElement("div");
    m.id = "rptModal";
    m.className = "modal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-hidden", "true");
    m.setAttribute("aria-labelledby", "rptTitle");
    m.innerHTML =
      '<div class="modal-content about-modal">' +
      '<div class="about-head">' +
      '<button type="button" class="about-close" id="rptClose" aria-label="Cerrar">✕</button>' +
      '<div class="about-badge">🛠️</div>' +
      '<h2 id="rptTitle"></h2><div class="about-meta" id="rptSub"></div></div>' +
      '<div class="about-body"><form class="rpt-form" id="rptForm" novalidate>' +
      '<label><span id="rptLType"></span><select id="rptType" name="tipo">' +
      '<option value="bug"></option><option value="mejora"></option><option value="pregunta"></option><option value="contenido"></option></select></label>' +
      '<label><span id="rptLDesc"></span><textarea id="rptDesc" name="descripcion" maxlength="' + MAX_DESC + '" required></textarea></label>' +
      '<label><span id="rptLEmail"></span><input type="email" id="rptEmail" name="email" maxlength="120" autocomplete="email"></label>' +
      '<label><span id="rptLImg"></span><input type="file" id="rptImg" name="captura" accept="image/png,image/jpeg,image/webp"></label>' +
      '<div class="rpt-hp" aria-hidden="true"><label>Website<input type="text" id="rptWeb" name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<div id="rptTurnstile"></div>' +
      '<div class="rpt-msg" id="rptMsg" role="status" aria-live="polite"></div>' +
      '<button type="submit" class="rpt-send" id="rptSend"></button>' +
      '<div class="rpt-note" id="rptNote"></div>' +
      '</form></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(); });
    m.querySelector("#rptClose").addEventListener("click", closeModal);
    m.querySelector("#rptForm").addEventListener("submit", onSubmit);
    return m;
  }

  function texts() {
    var q = function (id) { return modal.querySelector(id); };
    q("#rptTitle").textContent = tx("title");
    q("#rptSub").textContent = tx("sub");
    q("#rptLType").textContent = tx("type");
    q("#rptLDesc").textContent = tx("desc");
    q("#rptLEmail").textContent = tx("email");
    q("#rptLImg").textContent = tx("img");
    q("#rptDesc").placeholder = tx("descPh");
    var opts = q("#rptType").options;
    ["bug", "mejora", "pregunta", "contenido"].forEach(function (k, i) { opts[i].textContent = tx(k); });
    q("#rptSend").textContent = tx("send");
    q("#rptNote").textContent = tx("privacy");
    q("#rptClose").setAttribute("aria-label", tx("close"));
  }

  function setMsg(text, cls) {
    var el = modal.querySelector("#rptMsg");
    el.textContent = text || "";
    el.className = "rpt-msg" + (cls ? " " + cls : "");
  }

  function loadTurnstile() {
    if (!TURNSTILE_SITE_KEY) return;
    function render() {
      if (turnstileId !== null || !window.turnstile) return;
      turnstileId = window.turnstile.render("#rptTurnstile", {
        sitekey: TURNSTILE_SITE_KEY,
        callback: function (t) { turnstileToken = t; },
        "expired-callback": function () { turnstileToken = ""; },
        "error-callback": function () { turnstileToken = ""; }
      });
    }
    if (window.turnstile) return render();
    if (document.getElementById("rptTurnstileJs")) return;
    var s = document.createElement("script");
    s.id = "rptTurnstileJs";
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = render;
    document.head.appendChild(s);
  }

  function loadVersion() {
    if (appVersion) return;
    fetch("version.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { appVersion = (j.version || "") + (j.build ? " (build " + j.build + ")" : ""); })
      .catch(function () {});
  }

  function openModal() {
    if (!modal) modal = build();
    texts();
    setMsg("");
    var send = modal.querySelector("#rptSend");
    send.disabled = false;
    openedAt = Date.now();
    loadVersion();
    loadTurnstile();
    if (typeof cerrarContactoModal === "function") { try { cerrarContactoModal(); } catch (e) {} }
    modal.style.display = "block";
    modal.setAttribute("aria-hidden", "false");
    setTimeout(function () { var d = modal.querySelector("#rptDesc"); if (d) d.focus(); }, 50);
  }

  function closeModal() {
    if (!modal) return;
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  }

  function technicalData() {
    var standalone = false;
    try { standalone = !!(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); } catch (e) {}
    return {
      version: appVersion,
      idioma: typeof idiomaApp === "string" ? idiomaApp : "",
      navegador: navigator.userAgent,
      pantalla: screen.width + "x" + screen.height + " @" + (window.devicePixelRatio || 1),
      ventana: window.innerWidth + "x" + window.innerHeight,
      pwa: standalone,
      online: navigator.onLine,
      tema: document.documentElement.getAttribute("data-theme") || ""
    };
  }

  function onSubmit(ev) {
    ev.preventDefault();
    var desc = modal.querySelector("#rptDesc").value.trim();
    var email = modal.querySelector("#rptEmail").value.trim();
    var file = modal.querySelector("#rptImg").files[0];
    var send = modal.querySelector("#rptSend");

    if (desc.length < MIN_DESC) { setMsg(tx("short"), "err"); return; }
    if (file) {
      if (IMG_TYPES.indexOf(file.type) === -1) { setMsg(tx("badImg"), "err"); return; }
      if (file.size > MAX_IMG) { setMsg(tx("bigImg"), "err"); return; }
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) { setMsg(tx("err"), "err"); return; }

    var fd = new FormData();
    fd.append("app", "cancionero");
    fd.append("tipo", modal.querySelector("#rptType").value);
    fd.append("descripcion", desc);
    if (email) fd.append("email", email);
    if (file) fd.append("captura", file, file.name);
    fd.append("website", modal.querySelector("#rptWeb").value); // honeypot
    fd.append("elapsed", String(Date.now() - openedAt));
    fd.append("tecnico", JSON.stringify(technicalData()));
    if (turnstileToken) fd.append("cf-turnstile-response", turnstileToken);

    send.disabled = true;
    setMsg(tx("sending"));
    fetch(REPORT_ENDPOINT, { method: "POST", body: fd })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; }); })
      .then(function (res) {
        if (res.status === 201 && res.body && res.body.ok) {
          setMsg(tx("ok") + (res.body.ref ? " " + tx("okRef") + ": #" + res.body.ref : ""), "ok");
          modal.querySelector("#rptForm").reset();
          turnstileToken = "";
          if (window.turnstile && turnstileId !== null) { try { window.turnstile.reset(turnstileId); } catch (e) {} }
          setTimeout(closeModal, 3500);
        } else {
          setMsg(res.status === 429 ? tx("retry") : tx("err"), "err");
          send.disabled = false;
          if (window.turnstile && turnstileId !== null) { try { window.turnstile.reset(turnstileId); } catch (e) {} turnstileToken = ""; }
        }
      })
      .catch(function () { setMsg(tx("err"), "err"); send.disabled = false; });
  }

  // El modal de contacto se carga dinamicamente: delegamos el clic en el documento.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("#contactoReporteLink") : null;
    if (!a || !REPORT_ENDPOINT) return; // sin backend configurado: cae al enlace de correo
    e.preventDefault();
    openModal();
  }, true);

  window.abrirReporteModal = openModal;
  window.cerrarReporteModal = closeModal;
})();
