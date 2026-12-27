import Image from "next/image";
import type { ReactNode } from "react";
import { JourneyFlipCard } from "./journey-flip-card";
import { JourneyReveal } from "./journey-reveal";

interface JourneyMilestone {
  id: string;
  year: string;
  category: string;
  color: "blue" | "teal" | "yellow" | "orange" | "red";
  side: "left" | "right";
  content: ReactNode;
  /** File under /public. Without it the holder shows a placeholder. */
  photo?: { src: string; alt: string; fit?: "contain" };
}

const MILESTONES: JourneyMilestone[] = [
  {
    id: "beginning",
    year: "2021",
    category: "The Beginning",
    color: "blue",
    side: "left",
    photo: {
      src: "/assets/journey/beginning.jpg",
      alt: "Early members posing together for a group photo in a function room",
    },
    content: (
      <>
        Originally established in July 2021 as the{" "}
        <strong>Google Developer Student Clubs – University of San Agustin (GDSC-USA)</strong>.
      </>
    ),
  },
  {
    id: "foundation",
    year: "2021",
    category: "The Foundation",
    color: "teal",
    side: "right",
    photo: {
      src: "/assets/journey/foundation.jpg",
      alt: "Students outdoors holding a Google Developer Student Clubs – University of San Agustin banner",
    },
    content: (
      <>
        Founded by <strong>Christian Dave Montalban</strong> alongside a core team of student
        innovators, created as a platform for students to nurture and share their technical
        knowledge.
      </>
    ),
  },
  {
    id: "excellence",
    year: "2024",
    category: "Award-Winning Excellence",
    color: "yellow",
    side: "left",
    photo: {
      src: "/assets/journey/excellence.jpg",
      alt: "Student team on a staircase with medals and the Best Augustinian Passion Project award plaque",
    },
    content: (
      <>
        Achieved a major milestone by winning the{" "}
        <strong>Best Augustinian Passion Project in Academic Excellence</strong> for the cybersecurity
        awareness project <em>“Unveiling the Dark Web and its Cyber Crime Mysteries”</em>.
      </>
    ),
  },
  {
    id: "rebranding",
    year: "2025",
    category: "The Rebranding",
    color: "orange",
    side: "right",
    photo: { src: "/brand/ads.svg", alt: "ADS logo", fit: "contain" },
    content: (
      <>
        Following organizational changes within the global Google Developer community, the
        organization officially rebranded as <strong>ADS</strong>, continuing its commitment to
        empowering students guided by Augustinian values:{" "}
        <strong>Caritas, Unitas, and Veritas</strong>.
      </>
    ),
  },
  {
    id: "impact",
    year: "2026",
    category: "Community Impact",
    color: "red",
    side: "left",
    photo: {
      src: "/assets/journey/impact.jpg",
      alt: "ADS volunteers and children holding certificates after the Digital Bayan outreach",
    },
    content: (
      <>
        Expanded its reach and earned the{" "}
        <strong>SAWO Best Outreach Project Commendation</strong> and an{" "}
        <strong>Honorable Mention for Academic Excellence</strong> for the AI development outreach
        initiative, <em>“Digital Bayan”</em>.
      </>
    ),
  },
];

function JourneyPhotoMedia({ photo }: { photo?: JourneyMilestone["photo"] }) {
  return (
    <div className={`journey-photo-media${photo?.fit ? " journey-photo-media-logo" : ""}`}>
      {photo ? (
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 850px) 80vw, 260px" />
      ) : (
        <span>Photo coming soon</span>
      )}
    </div>
  );
}

export function OurJourney() {
  return (
    <section className="journey-section" id="our-journey" aria-label="Our Journey">
      <JourneyReveal />
      <div className="journey-background-circles" aria-hidden="true">
        <span className="journey-circle journey-circle-blue" />
        <span className="journey-circle journey-circle-warm" />
        <span className="journey-circle journey-circle-violet" />
      </div>
      <div className="section-boundary-label" />
      <div className="container">
        <div className="journey-header">
          <h2 className="journey-title">
            <span className="heading-accent">Our Journey</span>
          </h2>
          <div className="journey-subline" aria-hidden="true">
            <span className="journey-subline-bar" />
          </div>
        </div>

        <div className="journey-timeline">
          <div className="journey-items">

            {MILESTONES.map((milestone) => (
              <div
                key={milestone.id}
                className={`journey-item journey-item-${milestone.side} journey-item-${milestone.color}`}
              >
                <div className="journey-card-wrapper">
                  <JourneyFlipCard
                    label={milestone.category}
                    badge={
                      <span className={`journey-card-badge journey-badge-${milestone.color}`}>
                        {milestone.category}
                      </span>
                    }
                    photo={<JourneyPhotoMedia photo={milestone.photo} />}
                  >
                    <p className="journey-card-text">{milestone.content}</p>
                  </JourneyFlipCard>
                  <div className="journey-connector" aria-hidden="true" />
                </div>

                <div className="journey-center-node">
                  <span className={`journey-year-badge journey-badge-${milestone.color}`}>
                    {milestone.year}
                  </span>
                </div>

                <div className="journey-photo-slot">
                  <div className="journey-photo">
                    <JourneyPhotoMedia photo={milestone.photo} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
