"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const targetsSelector = [
  ".page-intro-back",
  ".page-intro > h1",
  ".page-intro > p",
  ".page-intro > .page-intro-addy",
  ".featured-event",
  ".about-story > .story-art",
  ".about-story > div:last-child",
  ".about-statement-cards > article",
  ".filter-row",
  ".activity-grid > *",
  ".section-heading",
  ".department-intro .page-intro-back",
  ".department-hero > div:first-child > *",
  ".department-emblem",
  ".department-photo",
  ".department-links > *",
].join(", ");

// Same feel as the homepage events pop: cubic-bezier(0.34, 1.56, 0.64, 1).
const SPRING = "back.out(1.6)";

// The pieces inside a popped element that follow it in, in order.
type PieceKind = "pop" | "rise";
const INNER_PIECES: [container: string, pieces: string, kind: PieceKind][] = [
  [".about-statement-cards > article", ".statement-tab", "pop"],
  [".about-statement-cards > article", ".statement-copy", "rise"],
  [".story-art", ":scope > span", "pop"],
  [".story-art", ":scope > p", "rise"],
];

function springPop(
  element: HTMLElement,
  {
    rotation,
    x,
    y,
    compact,
    emblem,
    order,
    columns,
  }: {
    rotation: number;
    x: number;
    y: number;
    compact: boolean;
    emblem: boolean;
    order: number;
    columns: number;
  },
) {
  gsap.set(element, { transition: "none" }); // see the note below
  // Cards side by side follow one another; stacked ones play on arrival.
  const delay = columns > 1 ? (order % columns) * 0.13 : 0;
  const tilt = emblem ? -12 : order % 2 ? 4 : -4;
  const timeline = gsap.timeline({
    paused: true,
    delay,
    onComplete: () => {
      gsap.set([element, ...inner.map(([piece]) => piece)], {
        clearProps: emblem
          ? "opacity,transform,transition,animation"
          : "opacity,transform,transition",
      });
    },
  });
  timeline
    .fromTo(
      element,
      { x, y: y + (compact ? 28 : 36), scale: emblem ? 0.72 : 0.86, rotation: rotation + tilt },
      { x, y, scale: 1, rotation, duration: 0.85, ease: SPRING },
      0,
    )
    .fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" }, 0);

  const inner: [HTMLElement, PieceKind][] = [];
  for (const [container, pieces, kind] of INNER_PIECES)
    if (element.matches(container))
      element
        .querySelectorAll<HTMLElement>(pieces)
        .forEach((piece) => inner.push([piece, kind]));
  // CSS hover transitions on transform would trail every frame GSAP writes
  // and make the pop feel laggy: off while it plays, back on afterwards.
  gsap.set([element, ...inner.map(([piece]) => piece)], { transition: "none" });
  inner.forEach(([piece, kind], index) => {
    const at = 0.14 + index * 0.08;
    const pieceRotation = Number(gsap.getProperty(piece, "rotation"));
    if (kind === "pop")
      timeline.fromTo(
        piece,
        { opacity: 0, scale: 0.65, rotation: pieceRotation },
        { opacity: 1, scale: 1, rotation: pieceRotation, duration: 0.65, ease: SPRING },
        at,
      );
    else
      timeline.fromTo(
        piece,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        at,
      );
  });
  return timeline;
}

export function PageEntrance() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = markerRef.current?.parentElement;
    if (!root) return;
    root.dataset.pageEntrance = "true";
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const context = gsap.context(() => {}, root);
        const animations = new Map<HTMLElement, gsap.core.Animation>();
        let ready = false;
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting || !ready) return;
              observer.unobserve(entry.target);
              animations.get(entry.target as HTMLElement)?.play();
            });
          },
          { threshold: 0.08 },
        );

        context.add("scan", () => {
          root
            .querySelectorAll<HTMLElement>(targetsSelector)
            .forEach((element) => {
              if (
                animations.has(element) ||
                element.closest("#team-roster") ||
                (element.matches(
                  "[aria-hidden='true'], [aria-hidden='true'] *",
                ) &&
                  !element.matches(".story-art"))
              )
                return;
              element.dataset.pagePop = "true";
              const isBack = element.matches(".page-intro-back");
              const isAdy = element.matches(
                ".page-intro-addy, .about-intro-addy",
              );
              const isRowPopCard = element.parentElement?.matches(
                ".activity-grid-row-pop",
              );
              const card = element.matches(
                ".activity-card, .department-card, .about-statement-cards > article",
              );
              const emblem = element.matches(".department-emblem");
              // Let the entrance own the transform, then resume the existing float.
              if (emblem) gsap.set(element, { animation: "none" });
              const artwork = element.matches(
                ".story-art, .department-emblem, .department-photo",
              );
              const compact = matchMedia("(max-width: 850px)").matches;
              const siblings = Array.from(
                element.parentElement?.children ?? [],
              );
              const index = siblings.indexOf(element);
              const columns = getComputedStyle(
                element.parentElement!,
              ).gridTemplateColumns.split(/\s+/).length;
              const column = index % Math.max(columns, 1);
              const rotation = Number(gsap.getProperty(element, "rotation"));
              const x = Number(gsap.getProperty(element, "x"));
              const y = Number(gsap.getProperty(element, "y"));
              // About's statement cards and story art, and the Initiatives
              // cards, use the springier pop shared with the homepage events:
              // spring up from a tilt and settle. Inside pieces follow only
              // where INNER_PIECES lists them (not on the Initiatives cards,
              // which arrive whole).
              if (
                element.matches(
                  ".about-statement-cards > article, .story-art, .activity-grid > .activity-card",
                )
              ) {
                animations.set(
                  element,
                  springPop(element, {
                    rotation,
                    x,
                    y,
                    compact,
                    emblem,
                    order: siblings
                      .filter((sibling) => sibling.matches(element.tagName))
                      .indexOf(element),
                    columns,
                  }),
                );
                if (ready) observer.observe(element);
                return;
              }
              const tween = gsap.fromTo(
                element,
                {
                  opacity: 0,
                  x: x + (isBack ? -14 : artwork && !compact ? -24 : 0),
                  y:
                    y +
                    (isAdy
                      ? compact
                        ? 30
                        : 45
                      : isBack
                        ? 16
                        : card || artwork
                          ? compact
                            ? isRowPopCard
                              ? 42
                              : 35
                            : isRowPopCard
                              ? 64
                              : 55
                          : 28),
                  scale: emblem
                    ? 0.72
                    : isAdy
                      ? 0.88
                      : card || artwork
                        ? 0.94
                        : isBack
                          ? 0.96
                          : 0.98,
                  rotation:
                    rotation +
                    (emblem
                      ? -12
                      : isAdy
                        ? -3
                        : card
                          ? isRowPopCard
                            ? column % 2
                              ? 2.5
                              : -2.5
                            : index % 2
                              ? 2
                              : -2
                          : artwork
                            ? -2
                            : 0),
                },
                {
                  opacity: 1,
                  x,
                  y,
                  scale: 1,
                  rotation,
                  duration: isAdy
                    ? 1.35
                    : isRowPopCard
                      ? 0.85
                      : card || artwork
                        ? 1.65
                        : 1.2,
                  delay: isBack
                    ? 0.05
                    : isAdy
                      ? 0.35
                      : element.matches(".about-statement-cards > article")
                        ? 0
                        : isRowPopCard
                          ? column * 0.13
                          : card
                            ? (index % Math.min(columns, 4)) * 0.16
                            : element.parentElement?.matches(
                                  ".page-intro, .department-intro, .department-hero > div:first-child, .department-links",
                                )
                              ? Math.min(index, 4) * 0.1
                              : 0,
                  ease: isRowPopCard
                    ? "back.out(1.35)"
                    : isAdy || card || artwork
                      ? "back.out(1.2)"
                      : "power3.out",
                  paused: true,
                  onComplete: () => {
                    gsap.set(element, {
                      clearProps: emblem
                        ? "opacity,transform,animation"
                        : "opacity,transform",
                    });
                  },
                },
              );
              animations.set(element, tween);
              if (ready) observer.observe(element);
            });
        });
        context.scan();
        // Category filtering can mount fresh cards; animate those without changing filters.
        const contentObserver = new MutationObserver(() => context.scan());
        contentObserver.observe(root, { childList: true, subtree: true });
        const loader = document.querySelector<HTMLElement>(".site-loader");
        const start = () => {
          if (loader?.dataset.state) return;
          loaderObserver?.disconnect();
          ready = true;
          animations.forEach((_, element) => observer.observe(element));
        };
        const loaderObserver = loader ? new MutationObserver(start) : null;
        if (loader)
          loaderObserver?.observe(loader, {
            attributes: true,
            attributeFilter: ["data-state"],
          });
        const frame = requestAnimationFrame(start);
        const revealFocused = (event: FocusEvent) => {
          if (!(event.target instanceof Element)) return;
          const target = event.target.closest<HTMLElement>("[data-page-pop]");
          if (target) {
            observer.unobserve(target);
            animations.get(target)?.progress(1);
          }
        };
        root.addEventListener("focusin", revealFocused);
        return () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          loaderObserver?.disconnect();
          contentObserver.disconnect();
          root.removeEventListener("focusin", revealFocused);
          animations.forEach((_, element) => {
            delete element.dataset.pagePop;
          });
          context.revert();
        };
      },
      root,
    );
    return () => {
      media.revert();
      delete root.dataset.pageEntrance;
    };
  }, []);

  return <span ref={markerRef} hidden aria-hidden="true" />;
}
