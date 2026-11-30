"use client";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

// Phones only: wider screens show the photo beside the card instead.
const PHONE = "(max-width: 550px)";

function FlipIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path
        d="M2.5 6.5a5.5 5.5 0 0 1 9.6-2.6M13.5 9.5a5.5 5.5 0 0 1-9.6 2.6M12.6 1.5v2.8H9.8M3.4 14.5v-2.8h2.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A milestone card that, on phones, flips over to show the milestone photo. */
export function JourneyFlipCard({
  label,
  badge,
  photo,
  children,
}: {
  label: string;
  badge: ReactNode;
  photo: ReactNode;
  children: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);

  // Leaving the phone layout always shows the story side again.
  useEffect(() => {
    const query = matchMedia(PHONE);
    const reset = () => {
      if (!query.matches) setFlipped(false);
    };
    query.addEventListener("change", reset);
    return () => query.removeEventListener("change", reset);
  }, []);

  const toggle = () => setFlipped((value) => !value);

  // Tapping anywhere on the card flips it; the buttons handle themselves.
  const onCardClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("button")) return;
    if (matchMedia(PHONE).matches) toggle();
  };

  return (
    <div
      className={`journey-flip${flipped ? " is-flipped" : ""}`}
      onClick={onCardClick}
    >
      <div className="journey-flip-inner">
        <div className="journey-card journey-flip-front" inert={flipped}>
          {badge}
          {children}
          <button
            type="button"
            className="journey-flip-toggle"
            aria-label={`See photo: ${label}`}
            onClick={toggle}
          >
            <FlipIcon />
          </button>
        </div>
        <div className="journey-photo journey-flip-back" inert={!flipped}>
          {badge}
          {photo}
          <button
            type="button"
            className="journey-flip-toggle"
            aria-label={`Back to story: ${label}`}
            onClick={toggle}
          >
            <FlipIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
