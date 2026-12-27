"use client";

import { useRef } from "react";

export default function ThemeToggle() {
  const active = useRef<ViewTransition | null>(null);
  const fadeTimer = useRef<number | undefined>(undefined);

  function toggle(button: HTMLButtonElement) {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // The theme still works when storage is disabled.
      }
    };
    active.current?.skipTransition();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    if (typeof document.startViewTransition !== "function") {
      window.clearTimeout(fadeTimer.current);
      root.classList.add("theme-fade");
      apply();
      fadeTimer.current = window.setTimeout(
        () => root.classList.remove("theme-fade"),
        400,
      );
      return;
    }

    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
    );
    root.style.setProperty("--reveal-origin", x + "px " + y + "px");
    root.style.setProperty("--reveal-radius", radius + "px");
    root.classList.add("theme-reveal");
    const transition = document.startViewTransition(apply);
    active.current = transition;
    // A superseding click or a background tab can skip the animation.
    transition.ready.catch(() => {});
    transition.finished.then(() => {
      if (active.current !== transition) return;
      active.current = null;
      root.classList.remove("theme-reveal");
      root.style.removeProperty("--reveal-origin");
      root.style.removeProperty("--reveal-radius");
    });
  }

  return (
    <button
      type="button"
      className="theme"
      aria-label="Toggle light and dark theme"
      onClick={(event) => toggle(event.currentTarget)}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <mask id="crescent">
          <rect width="24" height="24" fill="white" />
          <circle className="cutout" cx="16" cy="8" r="8.2" fill="black" />
        </mask>
        <circle
          className="disc"
          cx="12"
          cy="12"
          r="9"
          fill="currentColor"
          mask="url(#crescent)"
        />
        <path
          className="rays"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"
        />
      </svg>
    </button>
  );
}
