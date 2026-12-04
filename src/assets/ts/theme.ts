(() => {
  const root = document.documentElement;
  root.classList.add("has-js");
  const key = "advegen-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  try {
    const saved = window.localStorage.getItem(key);
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {
    // Storage can be unavailable; system preference still applies.
  }

  const current = (): "light" | "dark" => {
    const set = root.dataset.theme;
    if (set === "light" || set === "dark") return set;
    return media.matches ? "dark" : "light";
  };

  const sync = () => {
    const theme = current();
    document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    });

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#151019" : "#ffffff";
  };

  const init = () => {
    document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = current() === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          window.localStorage.setItem(key, next);
        } catch {
          // The choice simply does not persist.
        }
        sync();
      });
    });
    sync();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  media.addEventListener("change", () => {
    if (!root.dataset.theme) sync();
  });
})();
