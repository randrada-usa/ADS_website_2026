import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { CSSProperties, ReactNode } from "react";
import type { Activity, SiteContent } from "@/lib/types";
import { safeUrl } from "@/lib/utils";
import { ActivityCard, BackButton, Eyebrow, SectionHeading } from "./ui";

/* Deterministic per-activity randomness: seeded from the slug so each page
   gets its own ball layout and accent rotation, identical on server and
   client (no hydration mismatch) and stable across reloads. */
function seededRandom(seed: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BALL_COLORS = ["--blue", "--teal", "--yellow", "--orange", "--red"];
// Solid headline accents in the style-guide rotation (Blue, Red, Deep Teal,
// Orange, Gold); stepping through it never repeats on consecutive headings.
const ACCENTS = [
  "heading-accent",
  "heading-accent heading-accent--red",
  "heading-accent heading-accent--teal",
  "heading-accent heading-accent--orange",
  "heading-accent heading-accent--gold",
];

type Ball = { side: "left" | "right"; style: CSSProperties };

function pickBall(
  rng: () => number,
  side: Ball["side"],
  avoidColor?: string,
): Ball & { color: string } {
  const choices = BALL_COLORS.filter((c) => c !== avoidColor);
  const color = choices[Math.floor(rng() * choices.length)];
  const size = Math.round(110 + rng() * 90);
  const top = Math.round(18 + rng() * 64);
  return {
    side,
    color,
    style: {
      "--ball-size": `${size}px`,
      "--ball-top": `${top}%`,
      "--ball-color": `var(${color})`,
    } as CSSProperties,
  };
}

function DetailBall({ ball }: { ball: Ball }) {
  return (
    <div className="detail-balls" aria-hidden="true">
      <span
        className={`detail-ball detail-ball--${ball.side}`}
        style={ball.style}
      />
    </div>
  );
}

/** Splits a title so its last two words (or last word for short titles)
    carry the accent colour. */
function accented(text: string, accent: string): ReactNode {
  const words = text.trim().split(/\s+/);
  const n = words.length <= 2 ? 1 : 2;
  const lead = words.slice(0, -n).join(" ");
  return (
    <>
      {lead && `${lead} `}
      <span className={accent}>{words.slice(-n).join(" ")}</span>
    </>
  );
}

export function ActivityDetail({
  activity,
  content,
}: {
  activity: Activity;
  content: SiteContent;
}) {
  const related = content.activities.filter((item) =>
    activity.related?.includes(item._id),
  );
  const fallbackHref = "/initiatives";
  const labelText = `All ${activity.kind === "event" ? "events" : "initiatives"}`;

  const rng = seededRandom(activity.slug || activity._id);
  const accentStart = Math.floor(rng() * ACCENTS.length);
  const accent = (step: number) =>
    ACCENTS[(accentStart + step) % ACCENTS.length];
  const mainBall = pickBall(rng, rng() < 0.5 ? "left" : "right");
  const relatedBall = pickBall(
    rng,
    mainBall.side === "left" ? "right" : "left",
    mainBall.color,
  );
  let step = 0;

  return (
    <>
      <section className="container detail-page">
        <DetailBall ball={mainBall} />
        <div className="page-intro-back">
          <BackButton fallbackHref={fallbackHref}>{labelText}</BackButton>
        </div>
        {activity.image && (
          <div className="detail-cover">
            <Image
              src={activity.image}
              alt={activity.imageAlt || activity.title}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              priority
            />
          </div>
        )}
        <div className="card-meta">
          <Eyebrow>{activity.category}</Eyebrow>
        </div>
        <h1>{accented(activity.title, accent(step++))}</h1>
        <p className="detail-summary">{activity.summary}</p>
        <div className="prose detail-story">
          {activity.body?.length ? (
            <PortableText
              value={activity.body}
              components={{
                marks: {
                  link: ({ value, children }) =>
                    safeUrl(value?.href) ? (
                      <a
                        href={safeUrl(value.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {children}
                      </a>
                    ) : (
                      <span>{children}</span>
                    ),
                },
              }}
            />
          ) : (
            <>
              <h2>
                The story <span className={accent(step++)}>behind it</span>
              </h2>
              <p>More details about this activity will be shared soon.</p>
            </>
          )}
          {activity.outcome && (
            <>
              <h2>
                What it <span className={accent(step++)}>made possible</span>
              </h2>
              <p>{activity.outcome}</p>
            </>
          )}
        </div>
        {Boolean(activity.photos?.length) && (
          <div className="supporting-photos">
            {activity
              .photos!.filter((photo) => photo.url)
              .map((photo, i) => (
                <figure key={i}>
                  <div className="supporting-photo">
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 650px) 100vw, 50vw"
                    />
                  </div>
                  {photo.caption && <figcaption>{photo.caption}</figcaption>}
                </figure>
              ))}
          </div>
        )}
      </section>
      {related.length > 0 && (
        <section className="container section detail-related">
          <DetailBall ball={relatedBall} />
          <SectionHeading
            title={
              <>
                Part of a{" "}
                <span className={accent(step++)}>bigger story</span>.
              </>
            }
          />
          <div className="activity-grid">
            {related.map((item) => (
              <ActivityCard key={item._id} activity={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
