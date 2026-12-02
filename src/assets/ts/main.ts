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
// Custom pointer — constructed only for fine pointers, moved into dialogs so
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
// Dialogs — the index (site) and start menu (ecosystem)
// ---------------------------------------------------------------------------
type DialogController = {
  dialog: HTMLDialogElement;
  open: () => void;
  close: () => void;
};

// Older browsers (and some in-app webviews) have <dialog> but no showModal.
// When that happens the triggers must keep working as ordinary links.
const canModal =
  typeof HTMLDialogElement !== "undefined" &&
  typeof HTMLDialogElement.prototype.showModal === "function";

const bindDialog = (
  dialog: HTMLDialogElement | null,
  openSelector: string,
  closeSelector: string,
  fallbackHref?: string
): DialogController | undefined => {
  if (!dialog) return undefined;

  const open = () => {
    if (dialog.open) return;
    dialog.showModal();
    document.body.classList.add("dialog-open");
    placeCursor(dialog);
  };

  const close = () => {
    if (!dialog.open) return;
    dialog.close();
  };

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
        open();
      });
    });

  dialog.querySelectorAll<HTMLButtonElement>(closeSelector).forEach((button) => {
    button.addEventListener("click", close);
  });

  dialog.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    placeCursor();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  return { dialog, open, close };
};

const indexDialog = bindDialog(
  document.querySelector<HTMLDialogElement>("#index-drawer"),
  "[data-index-open]",
  "[data-index-close]"
);

const startDialog = bindDialog(
  document.querySelector<HTMLDialogElement>("#start-menu"),
  "[data-start-open]",
  "[data-start-close]",
  "/index/#ecosystem"
);

document.querySelectorAll<HTMLButtonElement>("[data-switch]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.switch === "start" ? startDialog : indexDialog;
    button.closest("dialog")?.close();
    window.requestAnimationFrame(() => target?.open());
  });
});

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
