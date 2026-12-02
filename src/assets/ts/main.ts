import "./contact";

document.documentElement.classList.add("has-js");

// ---------------------------------------------------------------------------
// Services ticker pause control
// ---------------------------------------------------------------------------
const servicesTape = document.querySelector<HTMLElement>(".services-tape");
const tickerToggle = document.querySelector<HTMLButtonElement>("[data-ticker-toggle]");

if (servicesTape && tickerToggle) {
  tickerToggle.hidden = false;

  tickerToggle.addEventListener("click", () => {
    const paused = servicesTape.classList.toggle("is-paused");
    tickerToggle.setAttribute("aria-pressed", String(paused));
    tickerToggle.textContent = paused ? "Play" : "Pause";
  });
}

// ---------------------------------------------------------------------------
// Index drawer
// ---------------------------------------------------------------------------
const drawer = document.querySelector<HTMLDialogElement>("#index-drawer");

if (drawer) {
  const openers = document.querySelectorAll<HTMLButtonElement>("[data-index-open]");
  const closers = drawer.querySelectorAll<HTMLButtonElement>("[data-index-close]");

  const openDrawer = () => {
    if (drawer.open) return;
    drawer.showModal();
    document.body.classList.add("drawer-open");
  };

  const closeDrawer = () => {
    if (!drawer.open) return;
    drawer.close();
    document.body.classList.remove("drawer-open");
  };

  openers.forEach((button) => {
    button.addEventListener("click", openDrawer);
  });

  closers.forEach((button) => {
    button.addEventListener("click", closeDrawer);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  drawer.addEventListener("close", () => {
    document.body.classList.remove("drawer-open");
  });

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeDrawer();
  });
}

// ---------------------------------------------------------------------------
// Start-screen intro — plays once per session, skipped on reduced motion
// ---------------------------------------------------------------------------
const startScreen = document.querySelector<HTMLElement>(".start-screen");

if (startScreen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let seen = false;
  try {
    seen = window.sessionStorage.getItem("advegen-intro") === "1";
  } catch {
    seen = false;
  }

  if (!seen) {
    startScreen.classList.add("is-intro");

    const settle = () => {
      startScreen.classList.remove("is-intro");
    };

    const timer = window.setTimeout(settle, 1400);

    document.addEventListener(
      "pointerdown",
      () => {
        window.clearTimeout(timer);
        settle();
      },
      { once: true, capture: true }
    );

    try {
      window.sessionStorage.setItem("advegen-intro", "1");
    } catch {
      // Storage can be unavailable; the intro simply replays.
    }
  }
}

// Mark the current year where a page shows one without server rendering.
document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
