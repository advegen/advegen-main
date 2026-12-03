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
// Custom pointer: constructed only for fine pointers, moved into dialogs so
// it stays above the top layer while a menu is open.
// ---------------------------------------------------------------------------
const cursor = document.createElement("div");
cursor.className = "cursor";
cursor.setAttribute("aria-hidden", "true");
cursor.innerHTML =
  '<span class="cursor-ring"></span><span class="cursor-dot"></span><span class="cursor-label"></span>';
document.body.appendChild(cursor);

const cursorLabel = cursor.querySelector<HTMLElement>(".cursor-label");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const placeCursor = (host?: HTMLElement) => {
  (host ?? document.body).appendChild(cursor);
};

{
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let renderedX = x;
  let renderedY = y;
  let visible = false;
  let frame = 0;

  const render = () => {
    const ease = reducedMotion.matches ? 1 : 0.22;
    renderedX += (x - renderedX) * ease;
    renderedY += (y - renderedY) * ease;
    cursor.style.transform = `translate3d(${renderedX}px, ${renderedY}px, 0)`;

    if (Math.abs(x - renderedX) > 0.15 || Math.abs(y - renderedY) > 0.15) {
      frame = window.requestAnimationFrame(render);
    } else {
      frame = 0;
    }
  };

  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(render);
  };

  const show = (event: PointerEvent) => {
    if (!visible) {
      renderedX = event.clientX;
      renderedY = event.clientY;
      visible = true;
      cursor.classList.add("is-visible");
      document.documentElement.classList.add("has-custom-cursor");
    }
    x = event.clientX;
    y = event.clientY;
    schedule();
  };

  const hide = () => {
    visible = false;
    cursor.classList.remove("is-visible", "is-target", "is-press", "is-nav");
    document.documentElement.classList.remove("has-custom-cursor");
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") show(event);
  });

  document.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) hide();
  });

  document.addEventListener("pointerover", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const field = target.closest("input, textarea, select");
    cursor.classList.toggle("is-field", Boolean(field));

    if (field) {
      cursor.classList.remove("is-target");
      if (cursorLabel) cursorLabel.textContent = "";
      return;
    }

    const hit = target.closest<HTMLElement>("a, button, summary, label, [data-cursor]");
    if (!hit) {
      cursor.classList.remove("is-target");
      if (cursorLabel) cursorLabel.textContent = "";
      return;
    }

    if (cursorLabel) {
      cursorLabel.textContent =
        hit.dataset.cursorLabel || (hit.tagName === "BUTTON" ? "Select" : "Open");
    }
    cursor.classList.add("is-target");
  });

  document.addEventListener("pointerdown", () => {
    if (visible) cursor.classList.add("is-press");
  });

  const releasePress = () => {
    window.setTimeout(() => cursor.classList.remove("is-press"), 140);
  };

  document.addEventListener("pointerup", releasePress);
  document.addEventListener("pointercancel", releasePress);

  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target?.closest("a[href]")) return;
    cursor.classList.add("is-nav");
    window.setTimeout(() => cursor.classList.remove("is-nav"), 360);
  });

  window.addEventListener("blur", hide);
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
    placeCursor(dialog);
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
    placeCursor();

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

siteMenus.forEach((menu) => {
  const summary = menu.querySelector<HTMLElement>("summary");

  menu.addEventListener("toggle", () => {
    if (menu.open) closeSiteMenus(menu);
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    event.preventDefault();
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
  placeCursor();
});

// ---------------------------------------------------------------------------
// Start-screen intro: plays once per session, skipped on reduced motion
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
