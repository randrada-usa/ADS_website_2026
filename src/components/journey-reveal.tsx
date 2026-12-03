"use client";
import { useLayoutEffect } from "react";

// The pen that draws the timeline sits this far down the viewport.
const PEN = 0.8;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
// Same curve as cubic-bezier(0.22, 1, 0.36, 1): fast start, long soft landing.
const easeOut = (t: number) => 1 - (1 - t) ** 5;

/* Each piece, measured in pixels scrolled past the moment the pen reaches the
   row's year badge: [start, end, opacity reaches 1 at this share]. */
const PIECES = {
  badge: [-40, 120, 0.6],
  connector: [0, 200, 0],
  card: [-20, 260, 0.55],
  photo: [60, 360, 0.55],
} as const;

/**
 * Our Journey entrance: follows the scroll on the way down and never plays
 * back. Progress per piece only ever rises, and once every row is complete
 * the section returns to its plain, unanimated styles.
 */
export function JourneyReveal() {
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = document.getElementById("our-journey");
    if (!section) return;
    const rows = Array.from(section.querySelectorAll<HTMLElement>(".journey-item")).map(
      (element) => ({
        element,
        badge: element.querySelector<HTMLElement>(".journey-year-badge"),
        // Highest progress reached so far, per piece.
        seen: { line: 0, badge: 0, connector: 0, card: 0, photo: 0 } as Record<string, number>,
      }),
    );
    let frame = 0;

    const raise = (row: (typeof rows)[number], key: string, value: number) => {
      if (value <= row.seen[key]) return false;
      row.seen[key] = value;
      return true;
    };

    const update = () => {
      frame = 0;
      const pen = window.innerHeight * PEN;
      for (const row of rows) {
        const { element, badge } = row;
        const box = element.getBoundingClientRect();

        // The line segment fills exactly as far as the pen has passed, so the
        // rows' segments join into one continuous stroke.
        const after = getComputedStyle(element, "::after");
        if (after.content !== "none") {
          const top = box.top + parseFloat(after.top);
          const height = parseFloat(after.height) || 1;
          if (raise(row, "line", clamp((pen - top) / height)))
            element.style.setProperty("--journey-line", row.seen.line.toFixed(4));
        } else row.seen.line = 1;

        const badgeBox = badge?.getBoundingClientRect();
        const past = pen - (badgeBox ? badgeBox.top + badgeBox.height / 2 : box.top);
        for (const [key, [start, end, fadeShare]] of Object.entries(PIECES)) {
          if (!raise(row, key, easeOut(clamp((past - start) / (end - start))))) continue;
          const value = row.seen[key];
          element.style.setProperty(`--journey-${key}`, value.toFixed(4));
          if (fadeShare)
            element.style.setProperty(
              `--journey-${key}-opacity`,
              clamp(value / fadeShare).toFixed(4),
            );
        }
      }
      if (rows.every((row) => Object.values(row.seen).every((value) => value >= 1))) finish();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
    const reset = () => {
      section.classList.remove("is-animated");
      rows.forEach(({ element }) => {
        for (const name of Array.from(element.style))
          if (name.startsWith("--journey-")) element.style.removeProperty(name);
      });
    };
    // Everything has played: drop the animation styles altogether.
    const finish = () => {
      stop();
      reset();
    };

    section.classList.add("is-animated");
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      stop();
      reset();
    };
  }, []);

  return null;
}
