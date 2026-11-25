export const THEME_STORAGE_KEY = "tema";

/**
 * Roda no <head>, antes de a página aparecer, para não piscar branco. Sem
 * escolha salva, acompanha o aparelho; a escolha vale para todas as abas.
 */
export const THEME_SCRIPT = `(function () {
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    root.dataset.theme = saved === "dark" || saved === "light"
      ? saved
      : device.matches ? "dark" : "light";
  }
  apply();
  device.addEventListener("change", apply);
  window.addEventListener("storage", function (event) {
    if (event.key === key || event.key === null) apply();
  });
})();`;
