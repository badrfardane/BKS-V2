/* ==========================================================================
   Point d'entrée
   ========================================================================== */
(function (A) {
  "use strict";
  function boot() {
    A.i18n.init();
    A.ui.init();
    A.agencies.init();
    A.forms.init();
    A.simulator.init();

    /* Préremplissage du rendez-vous selon le bouton qui l'ouvre */
    document.addEventListener("assafa:dialog-open", (e) => {
      if (e.detail.id !== "dlg-rdv" || !e.detail.trigger) return;
      const dlg = e.detail.dialog, tr = e.detail.trigger;
      if (tr.dataset.agency) dlg.querySelector("[data-agency-select]").value = tr.dataset.agency;
      if (tr.dataset.rdvTopic) dlg.querySelector('[name="topic"]').value = tr.dataset.rdvTopic;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(window.Assafa);
