/* ==========================================================================
   Formulaires : validation accessible + envoi vers l'API (configurable)
   Brancher le back-office en déclarant, avant les scripts :
   window.ASSAFA_CONFIG = { endpoints: { lead: "/api/leads", rdv: "/api/rendez-vous", callback: "/api/rappel", newsletter: "/api/newsletter" } }
   Sans configuration, l'envoi est simulé et la confirmation l'indique.
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";
  const t = (k, v) => A.i18n.t(k, v);

  /* --- Adaptateur d'envoi ------------------------------------------------ */
  A.api = {
    async submit(type, payload) {
      const ep = window.ASSAFA_CONFIG && window.ASSAFA_CONFIG.endpoints && window.ASSAFA_CONFIG.endpoints[type];
      const body = { type, lang: A.i18n.lang, page: location.pathname, sentAt: new Date().toISOString(), ...payload };
      if (ep) {
        const res = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const json = await res.json().catch(() => ({}));
        return { demo: false, ref: json.reference || makeRef(type) };
      }
      await new Promise((r) => setTimeout(r, 600));
      return { demo: true, ref: makeRef(type) };
    }
  };
  function makeRef(type) {
    const p = { lead: "FIN", rdv: "RDV", callback: "RAP", newsletter: "NWS" }[type] || "BA";
    return "BA-" + p + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  /* --- Règles ------------------------------------------------------------ */
  const PHONE = /^(?:\+212|00212|0)([5-7]\d{8})$/;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function isoTomorrow() { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); }
  A.parseAmount = (s) => { const n = Number(String(s).replace(/[^\d]/g, "")); return Number.isFinite(n) ? n : NaN; };

  function validateField(el) {
    const v = (el.value || "").trim();
    if (el.type === "checkbox") return el.required && !el.checked ? t("err.consent") : "";
    if (el.type === "radio") {
      const group = el.form.querySelectorAll(`input[name="${el.name}"]`);
      return el.required && ![...group].some((r) => r.checked) ? t("err.slot") : "";
    }
    if (el.required && !v) return t("err.required");
    if (!v) return "";
    if (el.type === "email" && !EMAIL.test(v)) return t("err.email");
    const rule = el.dataset.validate;
    if (rule === "phone" && !PHONE.test(v.replace(/[\s.\-()]/g, ""))) return t("err.phone");
    if (rule === "amount" && !(A.parseAmount(v) > 0)) return t("err.number");
    if (rule === "workday") {
      if (v < isoTomorrow()) return t("err.past");
      const day = new Date(v + "T12:00:00").getDay();
      if (day === 0 || day === 6) return t("err.workday");
    }
    return "";
  }

  function errorEl(el) {
    if (el.type === "radio") return el.closest("fieldset").querySelector(".field__error");
    return document.getElementById(el.id + "-err");
  }
  function showError(el, msg) {
    const err = errorEl(el);
    const targets = el.type === "radio" ? el.form.querySelectorAll(`input[name="${el.name}"]`) : [el];
    targets.forEach((x) => {
      x.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) { if (!err.id) err.id = "err-" + Math.random().toString(36).slice(2, 8); x.setAttribute("aria-describedby", err.id); }
    });
    if (err) err.textContent = msg;
  }

  function validateForm(form) {
    const seen = new Set();
    let firstInvalid = null;
    form.querySelectorAll("input:not([type=hidden]), select, textarea").forEach((el) => {
      if (el.type === "radio") { if (seen.has(el.name)) return; seen.add(el.name); }
      const msg = validateField(el);
      showError(el, msg);
      if (msg && !firstInvalid) firstInvalid = el;
    });
    return firstInvalid;
  }

  function serialize(form) {
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = typeof v === "string" ? v.trim() : v; });
    if (data.phone) data.phone = data.phone.replace(/[\s.\-()]/g, "");
    return data;
  }

  function successMarkup(type, ref, demo) {
    const msg = { lead: "ok.lead", callback: "ok.callback", rdv: "ok.rdv", newsletter: "ok.newsletter" }[type] || "ok.lead";
    return `<div class="success-panel" role="status" tabindex="-1">
      <span class="success-panel__mark"><svg class="icon" width="26" height="26" aria-hidden="true"><use href="#i-check"/></svg></span>
      <h3>${t("ok.title")}</h3>
      <p>${t(msg)}</p>
      ${type !== "newsletter" ? `<p class="small">${t("ok.ref")} : <span class="success-panel__ref">${ref}</span></p>` : ""}
      ${demo ? `<p class="small">${t("ok.demo")}</p>` : ""}
    </div>`;
  }

  function resetForm(form) {
    const panel = form.parentElement.querySelector(".success-panel");
    if (panel) panel.remove();
    form.hidden = false;
    form.reset();
    form.dataset.touched = "";
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    form.querySelectorAll(".field__error").forEach((el) => { el.textContent = ""; });
  }

  function bind(form) {
    const type = form.dataset.form;
    form.querySelectorAll('input[data-validate="workday"]').forEach((d) => { d.min = isoTomorrow(); });
    const live = (e) => {
      if (!form.dataset.touched) return;
      const el = e.target;
      if (el.matches("input, select, textarea")) showError(el, validateField(el));
    };
    form.addEventListener("input", live);
    form.addEventListener("change", live);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.dataset.touched = "1";
      const invalid = validateForm(form);
      if (invalid) { invalid.focus(); A.ui.announce(t("err.form")); return; }
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true; btn.setAttribute("aria-busy", "true");
      try {
        const res = await A.api.submit(type, serialize(form));
        form.hidden = true;
        form.insertAdjacentHTML("afterend", successMarkup(type, res.ref, res.demo));
        form.parentElement.querySelector(".success-panel").focus();
        document.dispatchEvent(new CustomEvent("assafa:submitted", { detail: { type, ref: res.ref } }));
      } catch (err) {
        A.ui.announce(t("err.send"));
        console.error(err);
      } finally {
        btn.disabled = false; btn.removeAttribute("aria-busy");
      }
    });
  }

  A.forms = {
    init() {
      document.querySelectorAll("form[data-form]").forEach(bind);
      document.addEventListener("assafa:dialog-close", (e) => { e.detail.dialog.querySelectorAll("form[data-form]").forEach(resetForm); });
      document.addEventListener("assafa:lang", () => {
        document.querySelectorAll("form[data-form]").forEach((f) => { if (f.dataset.touched) validateForm(f); });
      });
    },
    validateForm, resetForm
  };
})(window.Assafa);
