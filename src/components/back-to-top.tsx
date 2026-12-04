"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Arrow } from "@/components/icons";

// Following NN/g's back-to-top guidelines: only on long pages (about four
// screens or more), shown after a few screens of scrolling once the reader
// heads back up, and kept out of the way while they read downward.
const MIN_PAGE_SCREENS = 4;
const SHOW_AFTER_SCREENS = 2;
const DIRECTION_DEAD_ZONE = 8;

export function BackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const lastY = useRef(0);
  // True while our own smooth scroll heads up, so it doesn't re-show itself.
  const returning = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const viewport = window.innerHeight;
      const y = window.scrollY;
      const isLong =
        document.documentElement.scrollHeight >= MIN_PAGE_SCREENS * viewport;
      const delta = y - lastY.current;

      // Reaching the top, or the reader taking over and scrolling down, ends it.
      if (y < viewport || delta > DIRECTION_DEAD_ZONE)
        returning.current = false;

      if (!isLong || y < viewport || returning.current) {
        setVisible(false);
      } else if (delta > DIRECTION_DEAD_ZONE) {
        setVisible(false);
      } else if (
        delta < -DIRECTION_DEAD_ZONE &&
        y > SHOW_AFTER_SCREENS * viewport
      ) {
        setVisible(true);
      }

      if (Math.abs(delta) > DIRECTION_DEAD_ZONE) lastY.current = y;
    };

    // A new page starts hidden; the first frame settles the state.
    // Scroll events already arrive once per frame, so update runs directly.
    const frame = requestAnimationFrame(() => {
      returning.current = false;
      setVisible(false);
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const scrollToTop = (event: MouseEvent<HTMLButtonElement>) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    returning.current = true;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setVisible(false);

    // Keyboard activation (no pointer click): bring focus back to the top too.
    if (event.detail === 0) {
      document
        .querySelector<HTMLElement>(".site-header .brand")
        ?.focus({ preventScroll: true });
    }
  };

  return (
    <button
      type="button"
      className="back-to-top"
      data-visible={visible}
      onClick={scrollToTop}
    >
      <Arrow />
      <span>Back to top</span>
    </button>
  );
}
