"use client";
import { useLayoutEffect } from "react";

// A piece plays once its top rises above this fraction of the viewport height.
const TRIGGER_LINE = 0.88;
// Pieces that come into view together play one after another.
const STAGGER_MS = 130;

/**
 * Plays a section's pop-in entrance once per piece, as each comes into view,
 * and never in reverse. Marks the section [data-pop-ready] and each piece
 * [data-pop-in] (with a --pop-delay stagger); the CSS holds the motion.
 * Data attributes rather than classes, because React rewrites a component's
 * class attribute when it re-renders (an FAQ opening, say), which would hide
 * a piece again.
 */
export function PopIn({
  section: sectionId,
  targets,
  together,
  stagger = STAGGER_MS,
}: {
  section: string;
  targets: string;
  /** Gap between pieces that play in one sequence, in milliseconds. */
  stagger?: number;
  /** Optional container selector: once any piece inside one comes into view,
      all of its pieces play as one sequence, in reading order. */
  together?: string;
}) {
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    const pieces = Array.from(section.querySelectorAll<HTMLElement>(targets));
    let pending = pieces;
    let frame = 0;

    // Anything at or above the trigger line plays, including pieces skipped
    // over by a jump or a fast scroll, so none is ever left hidden.
    const reveal = () => {
      frame = 0;
      const line = window.innerHeight * TRIGGER_LINE;
      let entering = pending.filter((piece) => {
        const box = piece.getBoundingClientRect();
        return box.width > 0 && box.top < line;
      });
      if (together) {
        const groups = new Set(entering.map((piece) => piece.closest(together)).filter(Boolean));
        entering = pending.filter(
          (piece) => entering.includes(piece) || groups.has(piece.closest(together)),
        );
      }
      if (!entering.length) return;
      entering.forEach((piece, index) => {
        piece.style.setProperty("--pop-delay", `${index * stagger}ms`);
        piece.dataset.popIn = "";
      });
      pending = pending.filter((piece) => !entering.includes(piece));
      if (!pending.length) stop();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(reveal);
    };
    // Content opening or closing (an FAQ answer) moves pieces without any
    // scroll, so re-check whenever the section changes size too.
    const resizeObserver = new ResizeObserver(schedule);
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
    };

    section.dataset.popReady = "";
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    resizeObserver.observe(section);
    reveal();

    return () => {
      stop();
      cancelAnimationFrame(frame);
      delete section.dataset.popReady;
      pieces.forEach((piece) => {
        delete piece.dataset.popIn;
        piece.style.removeProperty("--pop-delay");
      });
    };
  }, [sectionId, targets, together, stagger]);

  return null;
}
