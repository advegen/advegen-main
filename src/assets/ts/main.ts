import "./contact";

document.documentElement.classList.add("has-js");

// ---------------------------------------------------------------------------
// Boot sequence: once per session, skipped by reduced motion or ?noboot
// ---------------------------------------------------------------------------
const boot = document.querySelector<HTMLElement>("[data-boot]");

if (boot) {
  let alreadyBooted = false;
  try {
    alreadyBooted = window.sessionStorage.getItem("advegen-boot") === "1";
  } catch {
    alreadyBooted = false;
  }

  // On a constrained connection the fixed CSS delays would outlast the mark
  // download. Skip the splash instead of showing a dark, empty frame.
  const connection = (
    navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean };
    }
  ).connection;
  const constrainedNetwork =
    Boolean(connection?.saveData) ||
    (typeof connection?.effectiveType === "string" &&
      /^(slow-2g|2g|3g)$/.test(connection.effectiveType));

  const skip =
    alreadyBooted ||
    constrainedNetwork ||
    new URLSearchParams(window.location.search).has("noboot") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (skip) {
    boot.remove();
  } else {
    try {
      window.sessionStorage.setItem("advegen-boot", "1");
    } catch {
      // Storage can be unavailable; the boot simply replays.
    }

    const remove = () => boot.remove();
    boot.addEventListener("animationend", (event) => {
      if (event.target === boot && event.animationName === "boot-out") remove();
    });
    window.setTimeout(remove, 1300);
    document.addEventListener("keydown", remove, { once: true, capture: true });
    document.addEventListener("pointerdown", remove, { once: true, capture: true });
  }
}

// ---------------------------------------------------------------------------
// Branding tidbit: one note per page load, first note without JavaScript
// ---------------------------------------------------------------------------
const tidbit = document.querySelector<HTMLElement>("[data-tidbit]");
const tidbitText = tidbit?.querySelector<HTMLElement>("[data-tidbit-text]");
const tidbitPool = tidbit?.dataset.tidbits?.split(" | ") ?? [];

if (tidbitText && tidbitPool.length > 1) {
  const current = tidbitText.textContent?.trim();
  const options = tidbitPool.filter((note) => note !== current);
  const pick = options[Math.floor(Math.random() * options.length)];
  if (pick) tidbitText.textContent = pick;
}

// ---------------------------------------------------------------------------
// Click ink: a square pulse on links and buttons, native cursor preserved
// ---------------------------------------------------------------------------
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches) {
  document.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest("a, button, summary, [data-start-open]")) return;

    const ink = document.createElement("span");
    ink.className = "click-ink";
    ink.style.left = `${event.clientX}px`;
    ink.style.top = `${event.clientY}px`;
    ink.addEventListener("animationend", () => ink.remove(), { once: true });
    document.body.append(ink);

    window.setTimeout(() => ink.remove(), 600);
  });
}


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
// Dialog: the compact Start menu
// ---------------------------------------------------------------------------
type DialogController = {
  dialog: HTMLDialogElement;
  open: (returnFocus?: HTMLElement) => void;
  close: (restoreFocus?: boolean) => void;
};

// Older browsers (and some in-app webviews) have <dialog> but no showModal.
// When that happens the triggers must keep working as ordinary links.
const canModal =
  typeof HTMLDialogElement !== "undefined" &&
  typeof HTMLDialogElement.prototype.showModal === "function";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "summary",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const bindDialog = (
  dialog: HTMLDialogElement | null,
  openSelector: string,
  closeSelector: string,
  fallbackHref?: string
): DialogController | undefined => {
  if (!dialog) return undefined;

  let returnFocus: HTMLElement | null = null;
  let suppressReturn = false;

  const focusable = () =>
    Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) =>
        element.getClientRects().length > 0 &&
        element.getAttribute("aria-hidden") !== "true"
    );

  const open = (origin?: HTMLElement) => {
    if (dialog.open) return;

    if (origin) {
      returnFocus = origin;
    } else {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== document.body) {
        returnFocus = active;
      }
    }

    dialog.showModal();
    document.body.classList.add("dialog-open");
    document.querySelectorAll<HTMLDetailsElement>("[data-site-menu][open]").forEach((menu) => {
      menu.open = false;
    });
  };

  const close = (restoreFocus = true) => {
    if (!dialog.open) return;
    suppressReturn = !restoreFocus;
    dialog.close();
  };

  // Advertise a popup only when a modal can actually open. Without JavaScript,
  // or without showModal, these controls are ordinary links and a dialog
  // affordance would be misleading.
  if (canModal) {
    document.querySelectorAll<HTMLElement>(openSelector).forEach((trigger) => {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", dialog.id);
    });
  }

  document
    .querySelectorAll<HTMLElement>(openSelector)
    .forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        // Let modified clicks open a new tab or window normally.
        if (
          event instanceof MouseEvent &&
          (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
        ) {
          return;
        }

        if (!canModal) {
          if (fallbackHref) window.location.href = fallbackHref;
          return;
        }

        event.preventDefault();
        open(trigger);
      });
    });

  dialog.querySelectorAll<HTMLButtonElement>(closeSelector).forEach((button) => {
    button.addEventListener("click", () => close());
  });

  dialog.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => close());
  });

  // Native modal dialogs make the page inert, but Tab still leaves the
  // document at the last control. Wrap focus inside the dialog explicitly.
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const elements = focusable();
    if (!elements.length) return;

    const first = elements[0];
    const last = elements[elements.length - 1];
    if (!first || !last) return;

    if (event.shiftKey) {
      if (document.activeElement === first || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !dialog.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");

    const target = returnFocus;
    const restore = !suppressReturn;
    returnFocus = null;
    suppressReturn = false;

    if (restore && target?.isConnected) target.focus();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  return { dialog, open, close };
};

bindDialog(
  document.querySelector<HTMLDialogElement>("#start-menu"),
  "[data-start-open]",
  "[data-start-close]",
  "/work/"
);

// ---------------------------------------------------------------------------
// Site menu: a native <details> dropdown. JavaScript only adds the expected
// close behaviours; the menu itself works with no script at all.
// ---------------------------------------------------------------------------
const siteMenus = Array.from(document.querySelectorAll<HTMLDetailsElement>("[data-site-menu]"));

const closeSiteMenus = (except?: HTMLDetailsElement) => {
  siteMenus.forEach((menu) => {
    if (menu !== except) menu.open = false;
  });
};

const setMenuLock = (locked: boolean) => {
  document.body.classList.toggle("menu-open", locked);
};

siteMenus.forEach((menu) => {
  const summary = menu.querySelector<HTMLElement>("summary");
  const panel = menu.querySelector<HTMLElement>(".site-menu-panel");
  const closeButton = menu.querySelector<HTMLElement>("[data-site-menu-close]");

  menu.addEventListener("toggle", () => {
    if (menu.open) {
      closeSiteMenus(menu);
      setMenuLock(true);
      window.requestAnimationFrame(() => {
        panel?.querySelector<HTMLElement>("a[href]")?.focus();
      });
    } else if (!siteMenus.some((item) => item.open)) {
      setMenuLock(false);
    }
  });

  menu.addEventListener("keydown", (event) => {
    if (!menu.open) return;

    if (event.key === "Escape") {
      event.preventDefault();
      menu.open = false;
      summary?.focus();
      return;
    }

    if (event.key !== "Tab" || !panel) return;

    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
    ).filter((element) => element.getClientRects().length > 0);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  closeButton?.addEventListener("click", () => {
    menu.open = false;
    summary?.focus();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.open = false;
    });
  });
});

document.addEventListener("pointerdown", (event) => {
  const target = event.target as Node | null;
  if (!target) return;
  siteMenus.forEach((menu) => {
    if (menu.open && !menu.contains(target)) menu.open = false;
  });
});

// A page restored from the back/forward cache keeps its DOM, including an open
// dialog and the scroll lock class. Close anything that was left open so Back
// always returns to a usable page.
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((dialog) => {
    dialog.close();
  });
  closeSiteMenus();
  document.body.classList.remove("dialog-open");
  document.body.classList.remove("menu-open");
});

// ---------------------------------------------------------------------------
// Scroll reveal: translate only, one IntersectionObserver path everywhere
// ---------------------------------------------------------------------------
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  const containers = Array.from(
    document.querySelectorAll<HTMLElement>("main > .section > .container")
  );

  if (containers.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.08 }
    );

    // Anything already at or above the viewport is settled before the class
    // that applies the offset is added, so nothing in view ever shifts.
    for (const container of containers) {
      if (container.getBoundingClientRect().top < window.innerHeight) {
        container.classList.add("is-revealed");
      } else {
        observer.observe(container);
      }
    }

    document.documentElement.classList.add("reveal-js");
  }
}

// Mark the current year where a page shows one without server rendering.
document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
