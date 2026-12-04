import "./contact";

document.documentElement.classList.add("has-js");

// ---------------------------------------------------------------------------
// Boot sequence: once per session, skipped by reduced motion or ?noboot
// ---------------------------------------------------------------------------
const boot = document.querySelector<HTMLElement>("[data-boot]");
const markCoverReady = () => document.documentElement.classList.add("cover-ready");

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
    markCoverReady();
  } else {
    try {
      window.sessionStorage.setItem("advegen-boot", "1");
    } catch {
      // Storage can be unavailable; the boot simply replays.
    }

    const remove = () => {
      boot.remove();
      markCoverReady();
    };
    boot.addEventListener("animationend", (event) => {
      if (event.target === boot && event.animationName === "boot-out") remove();
    });
    window.setTimeout(remove, 1300);
    document.addEventListener("keydown", remove, { once: true, capture: true });
    document.addEventListener("pointerdown", remove, { once: true, capture: true });
  }
} else {
  markCoverReady();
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
  let closing = false;
  let closeTimer = 0;

  const focusable = () =>
    Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) =>
        element.getClientRects().length > 0 &&
        element.getAttribute("aria-hidden") !== "true"
    );

  const open = (origin?: HTMLElement) => {
    // A close in progress is cancelled if the menu is opened again.
    closing = false;
    window.clearTimeout(closeTimer);
    dialog.classList.remove("is-closing");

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
    if (!dialog.open || closing) return;

    suppressReturn = !restoreFocus;
    const finish = () => {
      closing = false;
      window.clearTimeout(closeTimer);
      dialog.classList.remove("is-closing");
      dialog.close();
    };

    if (prefersReducedMotion.matches) {
      finish();
      return;
    }

    closing = true;
    dialog.classList.add("is-closing");
    closeTimer = window.setTimeout(finish, 180);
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

  // Escape should use the same short exit as the close control.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("close", () => {
    closing = false;
    window.clearTimeout(closeTimer);
    dialog.classList.remove("is-closing");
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
// Start window: drag the title bar and keep the position for the session
// ---------------------------------------------------------------------------
const startWindow = document.querySelector<HTMLDialogElement>("#start-menu");
const startTitlebar = startWindow?.querySelector<HTMLElement>("[data-start-titlebar]");

if (startWindow && startTitlebar) {
  const margin = 8;
  const storageKey = "advegen-start-pos";
  const canDrag = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");

  const syncDragHandle = () => {
    if (canDrag.matches) {
      startTitlebar.tabIndex = 0;
      startTitlebar.setAttribute(
        "aria-label",
        "Start menu window. Drag the title bar or use the arrow keys to move it."
      );
    } else {
      startTitlebar.removeAttribute("tabindex");
      startTitlebar.setAttribute("aria-label", "Start menu window");
    }
  };

  syncDragHandle();
  canDrag.addEventListener("change", syncDragHandle);

  let windowX = 0;
  let windowY = 0;
  let drag:
    | { pointerId: number; startX: number; startY: number; originX: number; originY: number }
    | null = null;

  const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), Math.max(min, max));

  const placeWindow = (nextX: number, nextY: number) => {
    const rect = startWindow.getBoundingClientRect();
    windowX = clamp(nextX, margin, window.innerWidth - rect.width - margin);
    windowY = clamp(nextY, margin, window.innerHeight - rect.height - margin);
    startWindow.style.setProperty("--start-menu-x", `${Math.round(windowX)}px`);
    startWindow.style.setProperty("--start-menu-y", `${Math.round(windowY)}px`);
    startWindow.dataset.positioned = "true";
  };

  const rememberWindow = () => {
    try {
      window.sessionStorage.setItem(
        storageKey,
        JSON.stringify({ x: Math.round(windowX), y: Math.round(windowY) })
      );
    } catch {
      // Storage can be unavailable; the window still moves on this page.
    }
  };

  const settleWindow = () => {
    const rect = startWindow.getBoundingClientRect();
    windowX = rect.left;
    windowY = rect.top;
  };

  const restoreWindow = () => {
    if (!startWindow.open) return;

    if (!canDrag.matches) {
      startWindow.removeAttribute("data-positioned");
      return;
    }

    let stored: unknown;
    try {
      stored = JSON.parse(window.sessionStorage.getItem(storageKey) ?? "null");
    } catch {
      return;
    }

    if (
      stored &&
      typeof stored === "object" &&
      "x" in stored &&
      "y" in stored &&
      typeof (stored as { x: unknown }).x === "number" &&
      typeof (stored as { y: unknown }).y === "number"
    ) {
      const { x, y } = stored as { x: number; y: number };
      if (Number.isFinite(x) && Number.isFinite(y)) placeWindow(x, y);
    }
  };

  document.querySelectorAll<HTMLElement>("[data-start-open]").forEach((trigger) => {
    trigger.addEventListener("click", restoreWindow);
  });

  let dragMoved = false;
  let suppressClick = false;

  // A drag can end with the pointer over the dialog, which would make the
  // dialog's own click handler read it as a backdrop click and close. Swallow
  // that one click at the window capture phase; the next pointer down clears
  // the flag so ordinary clicks are never lost.
  window.addEventListener(
    "click",
    (event) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.stopPropagation();
      event.preventDefault();
    },
    true
  );
  window.addEventListener(
    "pointerdown",
    () => {
      suppressClick = false;
    },
    true
  );
  window.addEventListener(
    "keydown",
    () => {
      suppressClick = false;
    },
    true
  );

  const onPointerMove = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
    placeWindow(drag.originX + dx, drag.originY + dy);
  };

  const endDrag = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) return;

    const moved = dragMoved;
    drag = null;
    dragMoved = false;
    startWindow.classList.remove("is-dragging");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
    if (startTitlebar.hasPointerCapture(event.pointerId)) {
      startTitlebar.releasePointerCapture(event.pointerId);
    }
    rememberWindow();
    if (moved) suppressClick = true;
  };

  startTitlebar.addEventListener("pointerdown", (event) => {
    if (!canDrag.matches || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("[data-start-close]")) return;

    settleWindow();
    placeWindow(windowX, windowY);
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: windowX,
      originY: windowY,
    };
    dragMoved = false;
    try {
      startTitlebar.setPointerCapture(event.pointerId);
    } catch {
      // Window-level listeners still track the drag without capture.
    }
    startWindow.classList.add("is-dragging");
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    event.preventDefault();
  });

  startTitlebar.addEventListener("dblclick", (event) => {
    if (!canDrag.matches) return;
    if (event.target instanceof Element && event.target.closest("[data-start-close]")) return;
    const rect = startWindow.getBoundingClientRect();
    placeWindow(
      window.innerWidth - rect.width - margin,
      window.innerHeight - rect.height - margin
    );
    rememberWindow();
  });

  startTitlebar.addEventListener("keydown", (event) => {
    if (!canDrag.matches) return;

    const step = event.shiftKey ? 48 : 16;
    let dx = 0;
    let dy = 0;
    switch (event.key) {
      case "ArrowLeft":
        dx = -step;
        break;
      case "ArrowRight":
        dx = step;
        break;
      case "ArrowUp":
        dy = -step;
        break;
      case "ArrowDown":
        dy = step;
        break;
      default:
        return;
    }

    if (!startWindow.dataset.positioned) settleWindow();
    event.preventDefault();
    placeWindow(windowX + dx, windowY + dy);
    rememberWindow();
  });

  window.addEventListener("resize", () => {
    if (!canDrag.matches) {
      startWindow.removeAttribute("data-positioned");
      return;
    }

    if (startWindow.open && startWindow.dataset.positioned) {
      placeWindow(windowX, windowY);
    }
  });
}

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

// ---------------------------------------------------------------------------
// Start window clock: Karachi time, flat readout in the title bar
// ---------------------------------------------------------------------------
const startClock = document.querySelector<HTMLElement>("[data-start-clock]");

if (startClock) {
  const karachiTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const tickClock = () => {
    startClock.textContent = `KHI ${karachiTime.format(new Date())}`;
  };

  tickClock();
  window.setInterval(tickClock, 15000);
}

// ---------------------------------------------------------------------------
// Scroll progress: one flat hairline on every page with scrollable content
// ---------------------------------------------------------------------------
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");
document.body.append(progressBar);

let progressFrame = 0;

const paintProgress = () => {
  progressFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressBar.hidden = max <= 0;
  progressBar.style.transform = `scaleX(${progress})`;
};

const requestProgress = () => {
  if (!progressFrame) progressFrame = window.requestAnimationFrame(paintProgress);
};

window.addEventListener("scroll", requestProgress, { passive: true });
window.addEventListener("resize", requestProgress);
paintProgress();

// ---------------------------------------------------------------------------
// Desktop flairs: a magnetic primary button and a tilting cover icon.
// Both are pointer-only, fine-pointer-only and skipped for reduced motion.
// ---------------------------------------------------------------------------
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (finePointer.matches && !reducedMotion.matches) {
  document.querySelectorAll<HTMLElement>(".btn").forEach((button) => {
    const resetButton = () => {
      button.style.removeProperty("--magnet-x");
      button.style.removeProperty("--magnet-y");
    };

    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      button.style.setProperty("--magnet-x", `${(x * 6).toFixed(2)}px`);
      button.style.setProperty("--magnet-y", `${(y * 4).toFixed(2)}px`);
    });
    button.addEventListener("pointerleave", resetButton);
    button.addEventListener("blur", resetButton);
  });

  const coverStage = document.querySelector<HTMLElement>(".start-stage");
  if (coverStage) {
    let tiltFrame = 0;
    let tiltX = 0;
    let tiltY = 0;

    const paintTilt = () => {
      tiltFrame = 0;
      coverStage.style.setProperty("--tilt-x", tiltX.toFixed(3));
      coverStage.style.setProperty("--tilt-y", tiltY.toFixed(3));
    };

    const requestTilt = () => {
      if (!tiltFrame) tiltFrame = window.requestAnimationFrame(paintTilt);
    };

    coverStage.addEventListener("pointermove", (event) => {
      const rect = coverStage.getBoundingClientRect();
      tiltX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      tiltY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      requestTilt();
    });

    coverStage.addEventListener("pointerleave", () => {
      tiltX = 0;
      tiltY = 0;
      requestTilt();
    });
  }
}
