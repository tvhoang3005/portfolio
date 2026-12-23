/** In the order the toggle goes through them. Reader is never the system's own theme. */
export const themes = ["light", "reader", "dark"] as const;

export type Theme = (typeof themes)[number];

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "themechange";

/** Runs in <head> before first paint, so a saved choice never flashes. */
export const themeScript = `try{const t=localStorage.getItem("${STORAGE_KEY}");if(${JSON.stringify(themes)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;

function systemQuery() {
  return window.matchMedia("(prefers-color-scheme: dark)");
}

function isTheme(value: string | undefined): value is Theme {
  return themes.some((theme) => theme === value);
}

function systemTheme(): Theme {
  return systemQuery().matches ? "dark" : "light";
}

export function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  return isTheme(chosen) ? chosen : systemTheme();
}

export function nextTheme(theme: Theme): Theme {
  return themes[(themes.indexOf(theme) + 1) % themes.length];
}

/** Choosing the system's own theme clears the choice, so the page follows the system again. */
export function setTheme(theme: Theme) {
  const followsSystem = theme === systemTheme();

  if (followsSystem) {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }

  try {
    if (followsSystem) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, theme);
    }
  } catch {
    // Storage can be blocked. The choice then lasts until the page reloads.
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribe(onChange: () => void) {
  const query = systemQuery();
  query.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => {
    query.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
