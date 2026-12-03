/* ==========================================================================
   Simulateur Mourabaha (Assafa Sakane / Assafa Sayarat)
   Redevance constante estimée à partir d'une marge de référence interne
   (A.SIM[type].margin), jamais affichée : aucun taux n'est présenté.
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";
  const METER_MAX = 0.60;

  function redevance(financed, margin, years) {
    const n = years * 12, r = margin / 12;
    if (financed <= 0) return 0;
    return r === 0 ? financed / n : (financed * r) / (1 - Math.pow(1 + r, -n));
  }

  function create(root) {
    const q = (s) => root.querySelector(s);
    const qa = (s) => Array.from(root.querySelectorAll(s));
    const fixedType = root.dataset.simFixed;
    const state = { type: fixedType || "home", price: 0, down: 0, years: 0, income: 20000, charges: 0, result: null };
    const cfg = () => A.SIM[state.type];
    const maxDown = () => Math.round((state.price * cfg().down.maxRatio) / cfg().down.step) * cfg().down.step;

    function setupRanges() {
      const c = cfg();
      const setR = (key, min, max, step) => { const r = q(`[data-sim-range="${key}"]`); if (r) { r.min = min; r.max = max; r.step = step; } };
      setR("price", c.price.min, c.price.max, c.price.step);
      setR("down", c.down.min, maxDown(), c.down.step);
      setR("years", c.years.min, c.years.max, c.years.step);
    }

    function setType(type) {
      if (!A.SIM[type] || type === "debtLimit") return;
      state.type = type;
      const c = cfg();
      state.price = c.price.value; state.years = c.years.value; state.down = c.down.value;
      qa("[data-sim-type]").forEach((b) => { const on = b.dataset.simType === type; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
      render();
    }

    function clamp() {
      const c = cfg();
      state.price = Math.min(Math.max(state.price, c.price.min), c.price.max);
      state.years = Math.min(Math.max(Math.round(state.years), c.years.min), c.years.max);
      state.down = Math.min(Math.max(state.down, 0), maxDown());
      state.income = Math.max(state.income || 0, 0);
      state.charges = Math.max(state.charges || 0, 0);
    }

    function render(skipKey) {
      clamp();
      setupRanges();
      const { fmtMoney, fmtNumber, fmtPercent, t, tp } = A.i18n;
      const c = cfg();
      const financed = Math.max(state.price - state.down, 0);
      const n = state.years * 12;
      const m = Math.round(redevance(financed, c.margin, state.years));
      const total = m * n;

      ["price", "down", "years"].forEach((k) => {
        const r = q(`[data-sim-range="${k}"]`);
        if (r) {
          r.value = state[k];
          r.style.setProperty("--p", ((state[k] - r.min) / ((r.max - r.min) || 1)) * 100 + "%");
          r.setAttribute("aria-valuetext", k === "years" ? tp("yrs", state[k]) : fmtMoney(state[k]));
        }
        const inp = q(`[data-sim-num="${k}"]`);
        if (inp && k !== skipKey) inp.value = fmtNumber(state[k]);
      });
      ["income", "charges"].forEach((k) => { const inp = q(`[data-sim-num="${k}"]`); if (inp && k !== skipKey) inp.value = state[k] ? fmtNumber(state[k]) : (k === "charges" ? "0" : ""); });

      const set = (sel, v) => { const el = q(sel); if (el) el.textContent = v; };
      set('[data-sim-min="price"]', fmtMoney(c.price.min)); set('[data-sim-max="price"]', fmtMoney(c.price.max));
      set('[data-sim-min="down"]', fmtMoney(0)); set('[data-sim-max="down"]', fmtMoney(maxDown()));
      set('[data-sim-min="years"]', tp("yrs", c.years.min)); set('[data-sim-max="years"]', tp("yrs", c.years.max));
      const lbl = q('[data-sim-label="price"]'); if (lbl) lbl.textContent = t("sim.price." + state.type);

      const out = q('[data-sim-out="monthly"]');
      if (out) out.innerHTML = `${fmtNumber(m)}<small>${t("u.cur")}${t("u.month")}</small>`;
      set('[data-sim-out="monthly-short"]', fmtMoney(m) + t("u.month"));
      set('[data-sim-out="rateline"]', t("sim.rateline", { y: tp("yrs", state.years), n: fmtNumber(n) }));
      set('[data-sim-out="loan"]', fmtMoney(financed));
      set('[data-sim-out="total"]', fmtMoney(total));
      const bd = q('[data-sim-bar="down"]'), bf = q('[data-sim-bar="financed"]');
      if (bd && bf) { const p = state.price || 1; bd.style.width = (state.down / p) * 100 + "%"; bf.style.width = (financed / p) * 100 + "%"; }

      const meter = q("[data-sim-meter]");
      if (state.income > 0) {
        const ratio = (m + state.charges) / state.income;
        set('[data-sim-out="debt"]', fmtPercent(ratio * 100, 0));
        set('[data-sim-out="debtmsg"]', t(ratio <= A.SIM.debtLimit ? "sim.debt.ok" : "sim.debt.warn"));
        if (meter) { meter.style.width = Math.min(ratio / METER_MAX, 1) * 100 + "%"; meter.classList.toggle("warn", ratio > A.SIM.debtLimit); }
      } else {
        set('[data-sim-out="debt"]', "–");
        set('[data-sim-out="debtmsg"]', t("sim.debt.none"));
        if (meter) meter.style.width = "0";
      }
      state.result = { financed, monthly: m, total };
    }

    /* Événements */
    qa("form").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));
    qa("[data-sim-range]").forEach((r) => r.addEventListener("input", () => { state[r.dataset.simRange] = Number(r.value); render(); }));
    qa("[data-sim-num]").forEach((inp) => {
      const key = inp.dataset.simNum;
      inp.addEventListener("input", () => {
        const v = A.parseAmount(inp.value);
        if (Number.isNaN(v)) return;
        state[key] = v;
        if (key === "income" || key === "charges") render(key);
      });
      inp.addEventListener("change", () => render());
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); inp.blur(); render(); } });
    });
    qa("[data-sim-type]").forEach((b) => b.addEventListener("click", () => setType(b.dataset.simType)));
    const tablist = q('[role="tablist"]');
    if (tablist) A.ui.bindTabKeys(tablist, false);
    qa("[data-sim-request]").forEach((b) => b.addEventListener("click", () => request(b)));

    function summaryHTML() {
      const { fmtMoney, t, tp } = A.i18n;
      return [
        [t("sim.s.product"), t("sim.product." + state.type)],
        [t("sim.s.price"), fmtMoney(state.price)],
        [t("sim.s.down"), fmtMoney(state.down)],
        [t("sim.s.years"), tp("yrs", state.years)],
        [t("sim.s.monthly"), fmtMoney(state.result.monthly) + t("u.month")]
      ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    }

    function request(trigger) {
      const inline = document.querySelector("form[data-sim-target]");
      if (inline) {
        const setV = (name, v) => { const el = inline.elements[name]; if (el) el.value = v; };
        setV("amount", A.i18n.fmtNumber(state.price));
        setV("down", A.i18n.fmtNumber(state.down));
        if (state.income) setV("income", A.i18n.fmtNumber(state.income));
        setV("duration", state.years);
        const sum = document.querySelector("[data-sim-summary-inline]");
        if (sum) { sum.innerHTML = summaryHTML(); sum.hidden = false; }
        inline.scrollIntoView({ behavior: "smooth", block: "start" });
        const first = inline.querySelector("select, input:not([type=hidden])");
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 500);
        return;
      }
      const dlg = document.getElementById("dlg-lead");
      if (!dlg) return;
      dlg.querySelector("[data-sim-summary]").innerHTML = summaryHTML();
      const f = (k, v) => { const el = dlg.querySelector(`[data-sim-field="${k}"]`); if (el) el.value = v; };
      f("product", state.type); f("price", state.price); f("down", state.down); f("duration", state.years);
      A.ui.openDialog("dlg-lead", trigger);
    }

    /* Barre collante mobile : visible quand le résultat est hors écran */
    const sticky = q("[data-sim-sticky]");
    const result = q(".sim__result");
    if (sticky && result && "IntersectionObserver" in window) {
      let inSection = false, resultVisible = false;
      const update = () => { const on = inSection && !resultVisible; sticky.classList.toggle("is-visible", on); sticky.setAttribute("aria-hidden", String(!on)); };
      const controlsObserver = new IntersectionObserver(([e]) => { inSection = e.isIntersecting; update(); }, { threshold: 0.05 });
      const resultObserver = new IntersectionObserver(([e]) => { resultVisible = e.isIntersecting; update(); }, { threshold: 0.25 });
      controlsObserver.observe(q(".sim__controls"));
      resultObserver.observe(result);
    }

    document.addEventListener("assafa:lang", () => render());
    setType(state.type);
    return { setType, get state() { return state; } };
  }

  A.simulator = {
    instances: [],
    init() {
      document.querySelectorAll("[data-sim]").forEach((root) => this.instances.push(create(root)));
      document.addEventListener("click", (e) => {
        const a = e.target.closest("[data-sim-preset]");
        if (a && this.instances[0]) this.instances[0].setType(a.dataset.simPreset);
      });
    }
  };
})(window.Assafa);
