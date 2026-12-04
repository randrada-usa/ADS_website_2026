"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Arrow } from "@/components/icons";

// The button waits until the reader reaches the home page FAQ, the last
// section before the footer, so it doesn't invite them to leave the page
// before they've explored it. It stays through the footer.
const HOME_PATH = "/";
const FAQ_ID = "faq";
// The FAQ counts as reached once its top passes 60% down the screen.
const REACHED_AT = 0.6;

export function BackToTop() {
  const pathname = usePathname();
  const isHome = pathname === HOME_PATH;
  const [visible, setVisible] = useState(false);
  // True while our own smooth scroll heads up, so it doesn't re-show itself.
  const returning = useRef(false);

  useEffect(() => {
    if (!isHome) return;

    const update = () => {
      const faq = document.getElementById(FAQ_ID);
      const reached =
        !!faq &&
        faq.getBoundingClientRect().top < window.innerHeight * REACHED_AT;
      if (!reached) returning.current = false;
      setVisible(reached && !returning.current);
    };

    // Settle the state once the page (or a restored scroll position) is in.
    // Scroll events already arrive once per frame, so update runs directly.
    const frame = requestAnimationFrame(() => {
      returning.current = false;
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  if (!isHome) return null;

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
