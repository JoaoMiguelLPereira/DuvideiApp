export const THEME_STORAGE_KEY = "tema";
/** "1" quando a conta é premium: os outros temas só valem com ele. */
export const THEME_PREMIUM_KEY = "tema-premium";

/** Temas do plano grátis; os demais são do premium. */
export const FREE_THEMES: readonly ThemeId[] = ["solstice", "obsidian"];

export function isPremiumTheme(id: ThemeId): boolean {
  return !FREE_THEMES.includes(id);
}

export type ThemeId =
  | "solstice"
  | "obsidian"
  | "netflix"
  | "violet"
  | "cobalt"
  | "midnight"
  | "dusk"
  | "dawn"
  | "marigold";

export type ThemeOption = {
  id: ThemeId;
  label: string;
  description: string;
  mode: "light" | "dark";
  /** [fundo, destaque primário, destaque secundário] */
  swatches: [string, string, string];
};

export const THEMES: ThemeOption[] = [
  {
    id: "solstice",
    label: "Solaris",
    description: "Claro quente com cobalto e coral",
    mode: "light",
    swatches: ["#f7f5f2", "#2454f3", "#f2643b"],
  },
  {
    id: "obsidian",
    label: "Obsidian",
    description: "Escuro fosco com brilhos coral e azul",
    mode: "dark",
    swatches: ["#111216", "#f67449", "#527dff"],
  },
  {
    id: "netflix",
    label: "Netflix",
    description: "Escuro carvão e vermelho cinema",
    mode: "dark",
    swatches: ["#141414", "#e50914", "#8a0c14"],
  },
  {
    id: "violet",
    label: "Violeta",
    description: "Fundo roxo com azul e rosa claro",
    mode: "dark",
    swatches: ["#4b0090", "#cbe2fe", "#ffe8f0"],
  },
  {
    id: "cobalt",
    label: "Cobalto",
    description: "Claro clássico de estúdio acadêmico",
    mode: "light",
    swatches: ["#f5f7fa", "#2340ed", "#141a26"],
  },
  {
    id: "midnight",
    label: "Noite",
    description: "Escuro azulado de alto contraste",
    mode: "dark",
    swatches: ["#0e131d", "#5d88fc", "#202a3c"],
  },
  {
    id: "dusk",
    label: "Crepúsculo",
    description: "Gradiente do azul elétrico ao vermelho",
    mode: "dark",
    swatches: ["#0f1222", "#3d6dff", "#ff3d55"],
  },
  {
    id: "dawn",
    label: "Alvorada",
    description: "Gradiente do azul profundo ao amarelo",
    mode: "dark",
    swatches: ["#0c1426", "#2f6bff", "#ffc93c"],
  },
  {
    id: "marigold",
    label: "Calêndula",
    description: "Claro pérola com azul-marinho e calêndula",
    mode: "light",
    swatches: ["#fbebd3", "#2f4366", "#e59e2c"],
  },
];

export const THEME_MODE_MAP: Record<ThemeId, "light" | "dark"> = {
  solstice: "light",
  obsidian: "dark",
  netflix: "dark",
  violet: "dark",
  cobalt: "light",
  midnight: "dark",
  dusk: "dark",
  dawn: "dark",
  marigold: "light",
};

/**
 * Roda no <head>, antes de a página aparecer, para não piscar. Converte escolhas
 * antigas ("light"/"dark") para os temas novos e acompanha o aparelho se vazio.
 */
export const THEME_SCRIPT = `(function () {
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var premiumKey = ${JSON.stringify(THEME_PREMIUM_KEY)};
  var modes = ${JSON.stringify(THEME_MODE_MAP)};
  var free = ${JSON.stringify(FREE_THEMES)};
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  function fallback() {
    return device.matches ? "obsidian" : "solstice";
  }
  function normalize(value, premium) {
    if (value === "light") return "solstice";
    if (value === "dark") return "obsidian";
    if (value && Object.prototype.hasOwnProperty.call(modes, value)) {
      // tema do premium sem o premium: volta para um grátis
      return premium || free.indexOf(value) !== -1 ? value : fallback();
    }
    return fallback();
  }
  function apply() {
    var saved = null;
    var premium = false;
    try {
      saved = localStorage.getItem(key);
      premium = localStorage.getItem(premiumKey) === "1";
    } catch (e) {}
    var theme = normalize(saved, premium);
    root.dataset.theme = theme;
    root.dataset.mode = modes[theme];
  }
  apply();
  device.addEventListener("change", apply);
  window.addEventListener("storage", function (event) {
    if (event.key === key || event.key === premiumKey || event.key === null) apply();
  });
})();`;
