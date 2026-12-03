/* ==========================================================================
   UI : header, menu mobile, langues, dialogues, onglets, vidéo
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function announce(msg) {
    const el = $("[data-announcer]");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(() => { el.textContent = msg; });
  }

  /* --- Header sticky + menu mobile -------------------------------------- */
  function initHeader() {
    const header = $("[data-header]");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const btn = $(".menu-btn", header);
    const panel = $("#mobile-nav");
    if (!btn || !panel) return;
    const setOpen = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      btn.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
      document.body.style.overflow = open ? "hidden" : "";
    };
    btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
    panel.addEventListener("click", (e) => { if (e.target.closest("a, [data-open]")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
    window.matchMedia("(min-width: 1240px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  /* --- Sélecteur de langue ---------------------------------------------- */
  function initLang() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (b) A.i18n.setLang(b.dataset.lang);
    });
  }

  /* --- Dialogues natifs (<dialog> : focus piégé, Échap) ----------------- */
  let lastTrigger = null;
  function openDialog(id, trigger) {
    const dlg = document.getElementById(id);
    if (!dlg) return;
    /* Ouvert depuis un autre dialogue : on ferme d'abord celui-ci */
    const parent = trigger && trigger.closest && trigger.closest("dialog[open]");
    if (parent && parent !== dlg) { lastTrigger = null; parent.close(); }
    else lastTrigger = trigger || document.activeElement;
    document.dispatchEvent(new CustomEvent("assafa:dialog-open", { detail: { id, dialog: dlg, trigger } }));
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    const first = dlg.querySelector("input:not([type=hidden]), select, textarea, button:not([data-close])");
    if (first && window.matchMedia("(pointer: fine)").matches) first.focus();
  }
  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }
  function initDialogs() {
    document.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-open]");
      if (opener) { e.preventDefault(); openDialog(opener.dataset.open, opener); return; }
      const closer = e.target.closest("[data-close]");
      if (closer) { const dlg = closer.closest("dialog"); if (closer.tagName !== "A") e.preventDefault(); closeDialog(dlg); }
    });
    $$("dialog").forEach((dlg) => {
      dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDialog(dlg); });
      dlg.addEventListener("close", () => {
        if (!$("dialog[open]")) document.body.style.overflow = "";
        if (lastTrigger && document.contains(lastTrigger) && !$("dialog[open]")) lastTrigger.focus({ preventScroll: true });
        document.dispatchEvent(new CustomEvent("assafa:dialog-close", { detail: { id: dlg.id, dialog: dlg } }));
      });
    });
  }

  /* --- Onglets (clavier : flèches, Début, Fin ; inversés en RTL) -------- */
  function bindTabKeys(list, vertical) {
    list.addEventListener("keydown", (e) => {
      const tabs = $$('[role="tab"]', list);
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const rtl = document.documentElement.dir === "rtl";
      const next = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
      const prev = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
      let j = null;
      if (e.key === next) j = (i + 1) % tabs.length;
      else if (e.key === prev) j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      tabs[j].focus();
      tabs[j].click();
    });
  }

  /* --- Fonctionnalités Assafa Mobile (écran du téléphone) --------------- */
  function initFeatures() {
    const list = $("[data-features]");
    if (!list) return;
    const tabs = $$('[role="tab"]', list);
    const select = (tab) => {
      tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      $$("[data-screen-panel]").forEach((p) => {
        const on = p.dataset.screenPanel === tab.dataset.screen;
        p.hidden = !on;
        p.classList.toggle("is-active", on);
      });
    };
    tabs.forEach((t, i) => { t.tabIndex = i === 0 ? 0 : -1; t.addEventListener("click", () => select(t)); });
    bindTabKeys(list, true);
  }

  /* --- Vidéo du hero : pause / lecture, son, mouvement réduit ----------- */
  function initVideo() {
    const video = $("[data-hero-video]");
    if (!video) return;
    const toggle = $("[data-video-toggle]");
    const sound = $("[data-video-sound]");
    const sync = () => {
      const playing = !video.paused;
      toggle.querySelector("use").setAttribute("href", playing ? "#i-pause" : "#i-play");
      toggle.setAttribute("aria-label", A.i18n.t(playing ? "video.pause" : "video.play"));
      sound.querySelector("use").setAttribute("href", video.muted ? "#i-volume-off" : "#i-volume");
      sound.setAttribute("aria-label", A.i18n.t(video.muted ? "video.unmute" : "video.mute"));
    };
    toggle.addEventListener("click", () => { if (video.paused) video.play().then(sync).catch(() => {}); else video.pause(); sync(); });
    sound.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.paused) video.play().catch(() => {});
      sync();
    });
    ["play", "pause", "volumechange"].forEach((ev) => video.addEventListener(ev, sync));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { video.removeAttribute("autoplay"); video.pause(); }
    document.addEventListener("assafa:lang", sync);
    sync();
  }

  /* --- Listes de villes dans les formulaires ---------------------------- */
  function fillCities() {
    const ar = A.i18n.lang === "ar";
    $$("select[data-cities]").forEach((sel) => {
      const v = sel.value;
      sel.innerHTML = `<option value="">${A.i18n.t("f.choose")}</option>` +
        A.CITIES.map((c) => `<option value="${c.fr}">${ar ? c.ar : c.fr}</option>`).join("");
      sel.value = v;
    });
  }

  A.ui = { $, $$, announce, openDialog, closeDialog, bindTabKeys, fillCities,
    init() { initHeader(); initLang(); initDialogs(); initFeatures(); initVideo(); fillCities(); document.addEventListener("assafa:lang", fillCities); } };
})(window.Assafa);
