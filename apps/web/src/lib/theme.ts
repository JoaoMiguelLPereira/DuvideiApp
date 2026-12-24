export const THEME_STORAGE_KEY = "tema";
/** "1" quando a conta é premium: os outros temas só valem com ele. */
export const THEME_PREMIUM_KEY = "tema-premium";

/** Temas padrão: quem nunca escolheu recebe um deles conforme o aparelho. */
export const DEFAULT_LIGHT_THEME: ThemeId = "cobalt";
export const DEFAULT_DARK_THEME: ThemeId = "midnight";

/** Temas do plano grátis; os demais são do premium. */
export const FREE_THEMES: readonly ThemeId[] = ["cobalt", "midnight"];

/** Tema padrão (Claro ou Escuro) para o modo dado. */
export function defaultTheme(mode: "light" | "dark"): ThemeId {
  return mode === "dark" ? DEFAULT_DARK_THEME : DEFAULT_LIGHT_THEME;
}

export function isPremiumTheme(id: ThemeId): boolean {
  return !FREE_THEMES.includes(id);
}

export type ThemeId =
  | "solstice"
  | "obsidian"
  | "netflix"
  | "cobalt"
  | "midnight"
  | "dusk"
  | "dawn"
  | "marigold"
  | "sakura"
  | "amethyst"
  | "cloud"
  | "matcha"
  | "terracotta"
  | "flamingo"
  | "dune"
  | "coffee"
  | "neon"
  | "paper";

export type ThemeOption = {
  id: ThemeId;
  label: string;
  description: string;
  mode: "light" | "dark";
  /** [fundo, destaque primário, destaque secundário] */
  swatches: [string, string, string];
};

/**
 * Os IDs ficam em inglês porque já estão guardados no aparelho das pessoas;
 * só os rótulos mudam. O antigo "violet" (Violeta) saiu: quem o tinha salvo
 * cai no tema padrão.
 */
export const THEMES: ThemeOption[] = [
  {
    id: "cobalt",
    label: "Claro",
    description: "Claro clássico com azul cobalto",
    mode: "light",
    swatches: ["#f5f7fa", "#2340ed", "#141a26"],
  },
  {
    id: "midnight",
    label: "Escuro",
    description: "Escuro azulado de alto contraste",
    mode: "dark",
    swatches: ["#0e131d", "#5d88fc", "#202a3c"],
  },
  {
    id: "solstice",
    label: "Areia",
    description: "Claro quente com azul e coral",
    mode: "light",
    swatches: ["#f7f5f2", "#2454f3", "#f2643b"],
  },
  {
    id: "obsidian",
    label: "Grafite",
    description: "Escuro fosco com brilhos coral e azul",
    mode: "dark",
    swatches: ["#111216", "#f67449", "#527dff"],
  },
  {
    id: "netflix",
    label: "Rubi",
    description: "Escuro carvão e vermelho intenso",
    mode: "dark",
    swatches: ["#141414", "#e50914", "#8a0c14"],
  },
  {
    id: "dusk",
    label: "Ocaso",
    description: "Gradiente do azul elétrico ao vermelho",
    mode: "dark",
    swatches: ["#0f1222", "#3d6dff", "#ff3d55"],
  },
  {
    id: "dawn",
    label: "Aurora",
    description: "Gradiente do azul profundo ao amarelo",
    mode: "dark",
    swatches: ["#0c1426", "#2f6bff", "#ffc93c"],
  },
  {
    id: "marigold",
    label: "Âmbar",
    description: "Claro creme com azul-marinho e âmbar",
    mode: "light",
    swatches: ["#fbebd3", "#2f4366", "#e59e2c"],
  },
  {
    id: "sakura",
    label: "Sakura",
    description: "Claro rosado com ameixa e pétala",
    mode: "light",
    swatches: ["#fdf6f8", "#c44569", "#f3a6b8"],
  },
  {
    id: "matcha",
    label: "Matcha",
    description: "Claro botânico com verde-chá e pêssego",
    mode: "light",
    swatches: ["#f3f6f1", "#3d6b4f", "#d98a5f"],
  },
  {
    id: "cloud",
    label: "Nuvem",
    description: "Claro monocromático minimalista",
    mode: "light",
    swatches: ["#f6f7f8", "#18181b", "#71717a"],
  },
  {
    id: "amethyst",
    label: "Ametista",
    description: "Escuro índigo com roxo vibrante e ciano",
    mode: "dark",
    swatches: ["#13101d", "#8b5cf6", "#38bdf8"],
  },
  {
    id: "terracotta",
    label: "Terracota",
    description: "Claro creme com preto-tinta e laranja queimado",
    mode: "light",
    swatches: ["#f3eee3", "#d9541e", "#111111"],
  },
  {
    id: "dune",
    label: "Duna",
    description: "Claro areia com carvão",
    mode: "light",
    swatches: ["#ece5d8", "#1e1e1c", "#d8cbb3"],
  },
  {
    id: "flamingo",
    label: "Flamingo",
    description: "Escuro azul-marinho com rosa-choque",
    mode: "dark",
    swatches: ["#0f1b3d", "#ff3d6b", "#ffffff"],
  },
  {
    id: "paper",
    label: "Papel",
    description: "Claro sépia de livro antigo, para leituras longas",
    mode: "light",
    swatches: ["#f4ecd8", "#5b4636", "#a0522d"],
  },
  {
    id: "coffee",
    label: "Café",
    description: "Escuro grafite com destaques cor de café e creme",
    mode: "dark",
    swatches: ["#1a1a1c", "#b98660", "#e6d8c6"],
  },
  {
    id: "neon",
    label: "Neon",
    description: "Preto com verde-limão e ciano, estilo terminal",
    mode: "dark",
    swatches: ["#0b0b10", "#a3e635", "#22d3ee"],
  },
];

export const THEME_MODE_MAP: Record<ThemeId, "light" | "dark"> = {
  solstice: "light",
  obsidian: "dark",
  netflix: "dark",
  cobalt: "light",
  midnight: "dark",
  dusk: "dark",
  dawn: "dark",
  marigold: "light",
  sakura: "light",
  amethyst: "dark",
  cloud: "light",
  matcha: "light",
  terracotta: "light",
  flamingo: "dark",
  dune: "light",
  coffee: "dark",
  neon: "dark",
  paper: "light",
};

/**
 * Roda no <head>, antes de a página aparecer, para não piscar. Converte escolhas
 * antigas ("light"/"dark") para os temas padrão e acompanha o aparelho se vazio.
 * Valores que não existem mais (como o antigo "violet") também caem no padrão.
 */
export const THEME_SCRIPT = `(function () {
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var premiumKey = ${JSON.stringify(THEME_PREMIUM_KEY)};
  var holidayOffKeys = { christmas: "tema-natal-off", newyear: "tema-ano-novo-off" };
  var modes = ${JSON.stringify(THEME_MODE_MAP)};
  var free = ${JSON.stringify(FREE_THEMES)};
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  var light = ${JSON.stringify(DEFAULT_LIGHT_THEME)};
  var dark = ${JSON.stringify(DEFAULT_DARK_THEME)};
  function fallback() {
    return device.matches ? dark : light;
  }
  function normalize(value, premium) {
    if (value === "light") return light;
    if (value === "dark") return dark;
    if (value && Object.prototype.hasOwnProperty.call(modes, value)) {
      // tema do premium sem o premium: volta para um grátis
      return premium || free.indexOf(value) !== -1 ? value : fallback();
    }
    return fallback();
  }
  function activeHoliday() {
    var now = new Date();
    var m = now.getMonth();
    var d = now.getDate();
    if (m === 11 && d >= 1 && d <= 26) return "christmas";
    if ((m === 11 && d >= 27) || (m === 0 && d <= 6)) return "newyear";
    return null;
  }
  function apply() {
    var saved = null;
    var premium = false;
    var holiday = activeHoliday();
    var holidayOff = false;
    try {
      saved = localStorage.getItem(key);
      premium = localStorage.getItem(premiumKey) === "1";
      if (holiday) {
        holidayOff = localStorage.getItem(holidayOffKeys[holiday]) === "1";
      }
    } catch (e) {}
    var theme = normalize(saved, premium);
    root.dataset.theme = theme;
    root.dataset.mode = modes[theme];
    if (holiday && !holidayOff) {
      root.dataset.holiday = holiday;
    } else {
      delete root.dataset.holiday;
    }
  }
  apply();
  device.addEventListener("change", apply);
  window.addEventListener("storage", function (event) {
    if (
      event.key === key ||
      event.key === premiumKey ||
      event.key === holidayOffKeys.christmas ||
      event.key === holidayOffKeys.newyear ||
      event.key === null
    ) {
      apply();
    }
  });
})();`;
