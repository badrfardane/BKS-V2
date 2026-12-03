/* ==========================================================================
   Réseau d'agences : carte SVG du Royaume (une pastille par ville),
   liste groupée par ville, recherche, géolocalisation, fiche agence
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const VIEW = { w: 610, h: 660, pad: 20, lonMin: -17.2, latMax: 36.1, k: 40, kx: 0.875 };
  const project = (lon, lat) => [VIEW.pad + (lon - VIEW.lonMin) * VIEW.k * VIEW.kx, VIEW.pad + (VIEW.latMax - lat) * VIEW.k];
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[ً-ْـ]/g, "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Encart zoomé sur l'axe Casablanca – Rabat – Kénitra (agences très proches) */
  const INSET = { x: 24, y: 36, w: 250, h: 190, lonMin: -7.78, lonMax: -6.47, latMin: 33.47, latMax: 34.36 };
  const projectInset = (lon, lat) => [INSET.x + ((lon - INSET.lonMin) / (INSET.lonMax - INSET.lonMin)) * INSET.w, INSET.y + ((INSET.latMax - lat) / (INSET.latMax - INSET.latMin)) * INSET.h];
  const inInset = (c) => c.lon >= INSET.lonMin && c.lon <= INSET.lonMax && c.lat >= INSET.latMin && c.lat <= INSET.latMax;
  /* Villes trop proches à l'échelle du pays : regroupées sur la carte */
  const GROUP = { "Inzegane": "Agadir" };
  /* Étiquettes : [dx, dy, ancre] */
  const LABELS = {
    "Tanger": [-12, -6, "end"], "Tétouan": [10, 10], "Fès": [12, -10], "Meknès": [6, 22], "Oujda": [-10, 20, "end"],
    "Marrakech": [12, 4], "Agadir": [14, 4], "Laâyoune": [12, 4], "Dakhla": [12, 4], "El Jadida": [-10, 18, "end"],
    "Casablanca": [14, 4], "Mohammedia": [12, 4], "Rabat": [14, 9], "Salé": [12, -4], "Témara": [-10, 6, "end"], "Kénitra": [-10, 17, "end"]
  };

  function haversine(a, b) {
    const R = 6371, toR = (d) => (d * Math.PI) / 180;
    const dLat = toR(b.lat - a.lat), dLon = toR(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function init() {
    const root = document.querySelector("[data-agencies]");
    if (!root) return;
    const list = root.querySelector("[data-ag-list]");
    const count = root.querySelector("[data-ag-count]");
    const status = root.querySelector("[data-ag-status]");
    const search = root.querySelector("[data-ag-search]");
    const mapBox = root.querySelector("[data-ag-map]");
    const data = A.AGENCIES;
    const state = { q: "", origin: null, active: "casa-abdelmoumen" };
    const t = (k, v) => A.i18n.t(k, v);
    const isAr = () => A.i18n.lang === "ar";
    const cityName = (a) => (isAr() ? a.cityAr : a.city);
    const agencyName = (a) => (isAr() ? `${a.cityAr} – ${a.districtAr}` : `${a.city} – ${a.district}`);

    /* Pastilles : une par ville (ou groupe de villes voisines), centre = moyenne des agences */
    const cities = [];
    data.forEach((ag) => {
      const key = GROUP[ag.city] || ag.city;
      let c = cities.find((x) => x.fr === key);
      if (!c) { const ref = data.find((d) => d.city === key) || ag; c = { fr: key, ar: ref.cityAr, items: [] }; cities.push(c); }
      c.items.push(ag);
    });
    cities.forEach((c) => {
      c.lat = c.items.reduce((s, x) => s + x.lat, 0) / c.items.length;
      c.lon = c.items.reduce((s, x) => s + x.lon, 0) / c.items.length;
      c.inset = inInset(c);
      [c.x, c.y] = c.inset ? projectInset(c.lon, c.lat) : project(c.lon, c.lat);
    });
    const clusterOf = (ag) => cities.find((c) => c.items.some((i) => i.id === ag.id));

    /* --- Carte ----------------------------------------------------------- */
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${VIEW.w} ${VIEW.h}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("class", "map-svg");
    svg.setAttribute("role", "group");
    svg.setAttribute("direction", "ltr");
    const path = (proj) => A.MOROCCO.map(([lon, lat], i) => (i ? "L" : "M") + proj(lon, lat).map((v) => v.toFixed(1)).join(" ")).join("") + "Z";
    const [mx1, my1] = project(INSET.lonMin, INSET.latMax), [mx2, my2] = project(INSET.lonMax, INSET.latMin);
    svg.innerHTML = `<defs><clipPath id="map-inset-clip"><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="10"/></clipPath></defs>
      <path class="map-land" d="${path(project)}"/>
      <rect class="map-inset-mark" x="${mx1}" y="${my1}" width="${mx2 - mx1}" height="${my2 - my1}" rx="3"/>
      <line class="map-inset-lead" x1="${mx1}" y1="${my1 + (my2 - my1) / 2}" x2="${INSET.x + INSET.w}" y2="${INSET.y + INSET.h / 2}"/>
      <rect class="map-inset-bg" x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="10"/>
      <path class="map-land" d="${path(projectInset)}" clip-path="url(#map-inset-clip)"/>
      <text class="map-inset-title" x="${INSET.x + 12}" y="${INSET.y + 20}" data-inset-title></text>
      <text class="map-city map-sea-label" x="70" y="330" font-style="italic" data-sea="atl"></text>
      <text class="map-city map-sea-label" x="500" y="30" font-style="italic" data-sea="med"></text>
      <g data-labels></g><g data-pins></g>`;
    mapBox.appendChild(svg);
    const pinsG = svg.querySelector("[data-pins]");
    const labelsG = svg.querySelector("[data-labels]");

    cities.forEach((c) => {
      const n = c.items.length;
      const r = n > 1 ? 7 + Math.sqrt(n) * 1.6 : 5.5;
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "map-pin");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.dataset.city = c.fr;
      g.innerHTML = `<circle class="halo" cx="${c.x}" cy="${c.y}" r="${r + 6}"/><circle class="dot" cx="${c.x}" cy="${c.y}" r="${r}"/>${n > 1 ? `<text class="count" x="${c.x}" y="${c.y + 0.5}">${n}</text>` : ""}`;
      g.addEventListener("click", () => selectCity(c.fr));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCity(c.fr); } });
      pinsG.appendChild(g);
    });

    function renderLabels() {
      const lang = A.i18n.lang;
      labelsG.innerHTML = cities.filter((c) => LABELS[c.fr]).map((c) => {
        const [dx, dy, anchor] = LABELS[c.fr];
        return `<text class="map-city${c.inset ? " is-inset" : ""}" x="${c.x + dx}" y="${c.y + dy}"${anchor ? ` text-anchor="${anchor}"` : ""}>${esc(lang === "ar" ? c.ar : c.fr)}</text>`;
      }).join("");
      svg.querySelector("[data-inset-title]").textContent = lang === "ar" ? "محور الدار البيضاء – الرباط" : lang === "en" ? "Casablanca – Rabat corridor" : "Axe Casablanca – Rabat";
      svg.querySelector('[data-sea="atl"]').textContent = lang === "ar" ? "المحيط الأطلسي" : lang === "en" ? "Atlantic Ocean" : "Océan Atlantique";
      svg.querySelector('[data-sea="med"]').textContent = lang === "ar" ? "البحر الأبيض المتوسط" : lang === "en" ? "Mediterranean Sea" : "Mer Méditerranée";
      svg.setAttribute("aria-label", t("ag.map"));
      pinsG.querySelectorAll(".map-pin").forEach((g) => {
        const c = cities.find((x) => x.fr === g.dataset.city);
        g.setAttribute("aria-label", `${lang === "ar" ? c.ar : c.fr} : ${A.i18n.tp("ag.count", c.items.length)}`);
      });
    }

    /* --- Filtrage -------------------------------------------------------- */
    function results() {
      const q = norm(state.q.trim());
      let r = data.filter((a) => !q || norm([a.city, a.cityAr, a.district, a.districtAr, a.address].join(" ")).includes(q));
      if (state.origin) r = r.map((a) => ({ ...a, dist: haversine(state.origin, a) })).sort((x, y) => x.dist - y.dist);
      return r;
    }

    function renderList() {
      const r = results();
      const ids = new Set(r.map((a) => a.id));
      const visibleCities = new Set(r.map((a) => (clusterOf(a) || {}).fr));
      count.textContent = A.i18n.tp("ag.count", r.length);
      if (!r.length) {
        list.innerHTML = `<li class="agencies__empty">${t("ag.empty")}</li>`;
      } else if (state.origin) {
        list.innerHTML = r.map(itemHTML).join("");
      } else {
        let html = "", current = "";
        r.forEach((a) => {
          if (a.city !== current) { current = a.city; html += `<li class="agency-city" aria-hidden="true">${esc(cityName(a))}</li>`; }
          html += itemHTML(a);
        });
        list.innerHTML = html;
      }
      pinsG.querySelectorAll(".map-pin").forEach((g) => g.classList.toggle("is-dim", !visibleCities.has(g.dataset.city)));
      if (r.length && !ids.has(state.active)) select(r[0].id, false);
      else select(state.active, false);
    }

    /* Itinéraires : Google Maps à partir de l'adresse de l'agence ;
       Waze à partir de sa position GPS (carte officielle), ou de l'adresse si la position est estimée */
    const gmapsURL = (a) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(`Bank Assafa, ${a.address}, ${a.city}, Maroc`);
    /* Adresses simplifiées pour la recherche Waze des agences sans position GPS officielle */
    const NAV = { "safi": "Avenue Kennedy, Plateau, Safi", "marrakech-gueliz": "172 Avenue Abdelkrim El Khattabi, Guéliz, Marrakech", "sale-al-jadida": "Avenue Atlas, Sala Al Jadida, Salé" };
    const wazeURL = (a) => a.approx
      ? "https://waze.com/ul?q=" + encodeURIComponent(`${NAV[a.id] || a.address + ", " + a.city}, Maroc`) + "&navigate=yes"
      : `https://waze.com/ul?ll=${a.lat},${a.lon}&navigate=yes`;

    function phonesHTML(a) {
      return a.phone.split("·").map((p) => {
        const s = p.trim(); const tel = "+212" + s.split("/")[0].replace(/\D/g, "").replace(/^0/, "");
        return `<a href="tel:${tel}" class="ltr">${esc(s)}</a>`;
      }).join('<span aria-hidden="true"> · </span>');
    }

    function itemHTML(a) {
      const name = esc(agencyName(a));
      return `<li class="agency-item" data-item="${a.id}">
        <button type="button" class="agency-item__head" data-id="${a.id}" aria-current="${a.id === state.active}">
          <strong>${name}</strong>
          <span class="small">${esc(a.address)}</span>
          ${a.dist != null ? `<span class="dist">${t("ag.km", { d: A.i18n.fmtNumber(a.dist, a.dist < 10 ? 1 : 0) })}</span>` : ""}
        </button>
        <div class="agency-item__body">
          <p class="agency-item__tel"><svg class="icon" aria-hidden="true"><use href="#i-call"/></svg><span>${phonesHTML(a)}</span></p>
          <div class="agency-item__actions">
            <span class="agency-item__label">${t("ag.route")}</span>
            <a class="mini-btn" href="${gmapsURL(a)}" target="_blank" rel="noopener" aria-label="${esc(t("ag.route.g", { n: agencyName(a) }))}"><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>Google Maps</a>
            <a class="mini-btn" href="${wazeURL(a)}" target="_blank" rel="noopener" aria-label="${esc(t("ag.route.w", { n: agencyName(a) }))}"><svg class="icon" aria-hidden="true"><use href="#i-car"/></svg>Waze</a>
            <button type="button" class="mini-btn mini-btn--solid" data-open="dlg-rdv" data-agency="${a.id}" aria-label="${esc(t("ag.rdv.for", { n: agencyName(a) }))}"><svg class="icon" aria-hidden="true"><use href="#i-calendar"/></svg>${t("ag.rdv.short")}</button>
          </div>
        </div>
      </li>`;
    }

    function select(id, fromUser) {
      state.active = id;
      const a = data.find((d) => d.id === id);
      const cl = a && clusterOf(a);
      pinsG.querySelectorAll(".map-pin").forEach((g) => g.classList.toggle("is-active", !!cl && g.dataset.city === cl.fr));
      list.querySelectorAll("button[data-id]").forEach((b) => b.setAttribute("aria-current", String(b.dataset.id === id)));
      list.querySelectorAll("[data-item]").forEach((li) => li.classList.toggle("is-active", li.dataset.item === id));
      const item = list.querySelector(`[data-item="${id}"]`);
      if (item && fromUser) {
        const top = item.offsetTop - list.offsetTop - 40;
        if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - item.offsetHeight) list.scrollTo({ top, behavior: "smooth" });
      }
    }

    function selectCity(city) {
      if (state.q) { state.q = ""; search.value = ""; }
      const cl = cities.find((x) => x.fr === city);
      const first = results().find((a) => cl && cl.items.some((i) => i.id === a.id));
      renderList();
      if (first) select(first.id, true);
    }

    /* --- Événements ------------------------------------------------------ */
    root.querySelector(".agencies__search").addEventListener("submit", (e) => { e.preventDefault(); state.q = search.value; renderList(); });
    list.addEventListener("click", (e) => { const b = e.target.closest("button[data-id]"); if (b) select(b.dataset.id, false); });
    let timer;
    search.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { state.q = search.value; renderList(); }, 120); });
    root.querySelector("[data-ag-locate]").addEventListener("click", () => {
      status.textContent = t("ag.locating");
      if (!("geolocation" in navigator)) { status.textContent = t("ag.geoerr"); return; }
      let answered = false;
      const fallback = setTimeout(() => { if (!answered) status.textContent = t("ag.geoerr"); }, 10000);
      navigator.geolocation.getCurrentPosition((pos) => {
        answered = true; clearTimeout(fallback);
        state.origin = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        status.textContent = t("ag.sorted");
        state.active = null;
        renderList();
        const first = results()[0];
        if (first) select(first.id, true);
      }, () => { answered = true; clearTimeout(fallback); status.textContent = t("ag.geoerr"); }, { timeout: 8000, maximumAge: 600000 });
    });
    document.addEventListener("assafa:lang", () => { renderLabels(); renderList(); });

    renderLabels();
    renderList();
  }

  /* Liste des agences (groupées par ville) dans le formulaire de rendez-vous */
  function fillAgencySelects() {
    const ar = A.i18n.lang === "ar";
    document.querySelectorAll("select[data-agency-select]").forEach((sel) => {
      const v = sel.value;
      const groups = {};
      A.AGENCIES.forEach((a) => { (groups[a.city] = groups[a.city] || { label: ar ? a.cityAr : a.city, items: [] }).items.push(a); });
      sel.innerHTML = `<option value="">${A.i18n.t("f.choose")}</option>` + Object.values(groups).map((g) =>
        `<optgroup label="${esc(g.label)}">${g.items.map((a) => `<option value="${a.id}">${esc(ar ? `${a.cityAr} – ${a.districtAr}` : `${a.city} – ${a.district}`)}</option>`).join("")}</optgroup>`).join("");
      sel.value = v;
    });
  }

  A.agencies = { init() { init(); fillAgencySelects(); document.addEventListener("assafa:lang", fillAgencySelects); } };
})(window.Assafa);
