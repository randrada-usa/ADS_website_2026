import Image from "next/image";
import Link from "next/link";
import { DepartmentIconLink } from "@/components/department-icon-link";
import { getContent } from "@/lib/content";
import {
  ButtonLink,
  DepartmentCard,
  EmptyState,
  MemberCard,
  SectionHeading,
} from "@/components/ui";
import { Arrow, Spark } from "@/components/icons";
import { PartnersMarquee } from "@/components/partners-marquee";
import { FaqAccordion } from "@/components/faq-accordion";
import { InitiativeShowcase } from "@/components/initiative-showcase";
import { OurJourney } from "@/components/our-journey";
import { PopIn } from "@/components/pop-in";
import { HeroMotion } from "@/components/hero-motion";
import { InitiativeEntrance } from "@/components/initiative-entrance";
import { ExecutiveEntrance } from "@/components/executive-entrance";
import { safeEmail } from "@/lib/utils";

const featuredEventTitles: Record<string, string> = {
  "a-place-to-start-building": "Start Building",
  "connecting-curious-minds": "Curious Minds",
  "an-idea-worth-building": "Build for Community",
};

const featuredInitiativeTitles: Record<string, string> = {
  "technology-for-the-community": "Digital Bayan: AI on Media and Literacy",
};

const homepageExecutivePositions = [
  "Chief Executive Officer",
  "Co-Chief Executive Officer",
  "Executive Secretary",
  "Assistant Executive Secretary",
];

export default async function Home() {
  const content = await getContent();
  const initiatives = content.featuredInitiatives
    .map((id) =>
      content.activities.find(
        (item) => item._id === id && item.kind === "initiative",
      ),
    )
    .filter((item) => item != null)
    .slice(0, 3);
  const events = content.featuredEvents
    .map((id) =>
      content.activities.find(
        (item) => item._id === id && item.kind === "event",
      ),
    )
    .filter((item) => item != null)
    .slice(0, 3);
  const members = homepageExecutivePositions
    .map((position) =>
      content.members.find(
        (member) =>
          member.isLeadership &&
          member.position.trim().toLowerCase() === position.toLowerCase(),
      ),
    )
    .filter((member) => member != null);
  const contactEmail = safeEmail(content.settings.email) || "gdsc-rso@usa.edu.ph";
  return (
    <>
      <HeroMotion>
        <div className="hero-background-design" aria-hidden="true">
          <span className="hero-bg-circle hero-bg-circle-top-left" />
          <span className="hero-bg-circle hero-bg-circle-top-right" />
        </div>
        <div className="hero-copy">
          <h1>
            <span className="hero-line-one">Augustinian</span>
            <span className="hero-line-two">
              <span className="hero-line-offset" aria-hidden="true">
                Ag
              </span>
              Developer
            </span>
            <span className="hero-line-three">
              <span className="hero-society-word">
                Society<span className="coral-dot">.</span>
              </span>
              <span
                className="small-department-icons hero-title-icons"
              >
                {content.departments.map((dept) => (
                  <span className="department-icon-bob" key={dept.slug}>
                    <DepartmentIconLink label={dept.name}>
                      <Image src={`/brand/${dept.slug}.svg`} width={32} height={32} alt="" />

                    </DepartmentIconLink>
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="university">University of San Agustin</p>
          <span
            className="small-department-icons hero-mobile-icons"
          >
            {content.departments.map((dept) => (
              <span className="department-icon-bob" key={dept.slug}>
                <DepartmentIconLink label={dept.name}>
                  <Image src={`/brand/${dept.slug}.svg`} width={32} height={32} alt="" />

                </DepartmentIconLink>
              </span>
            ))}
          </span>
          <div className="hero-actions">
            <ButtonLink href="/initiatives">Our work</ButtonLink>
            <ButtonLink href={`mailto:${contactEmail}`} secondary>
              Contact Us
            </ButtonLink>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-logo-group">
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
            <div className="logo-disc">
              <Image
                className="hero-logo"
                src="/brand/ads.svg"
                alt=""
                width={260}
                height={216}
                priority
              />
            </div>
          </div>
          <span className="hero-circle teal-circle" />
          <Spark className="hero-spark" />
          <span className="floating-label label-build">
            &lt; let’s build /&gt;
          </span>
          <span className="floating-label label-impact">
            ideas <Arrow /> impact
          </span>
          <svg className="hand-arrow" viewBox="0 0 130 80">
            <path
              d="M5 10c10 45 47 55 109 35m-19-10 22 9-14 19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="art-caption">
            A little curiosity goes a long way.
          </span>
        </div>
      </HeroMotion>
      <section id="about-home" className="section container about-preview">
        <PopIn section="about-home" targets=".about-image-wrap, .about-copy" />
        <div className="about-background-design" aria-hidden="true">
          <span className="about-bg-circle about-bg-circle-upper-left" />
          <span className="about-bg-circle about-bg-circle-upper-right" />
        </div>
        <div className="about-image-wrap">
          <div className="photo-frame">
            <div className="about-photo">
              {initiatives[0]?.image || content.demo ? (
                <Image
                  src={initiatives[0]?.image || "/images/teamwork.jpg"}
                  alt={
                    initiatives[0]?.imageAlt ||
                    "Temporary stock photograph of people collaborating, not ADS members"
                  }
                  fill
                  sizes="(max-width: 800px) 100vw, 45vw"
                />
              ) : (
                <div className="image-placeholder" />
              )}
            </div>
          </div>
          <span className="photo-sticker" data-float>
            made of
            <br />
            <strong>curiosity.</strong>
          </span>
        </div>
        <div className="about-copy">
          <h2>
            More than an org.
            <br />
            <span className="underlined">A place to belong.</span>
          </h2>
          <p className="large-copy">{content.settings.intro}</p>
          {content.settings.introSupporting && (
            <p>{content.settings.introSupporting}</p>
          )}
          <ButtonLink href="/about" tone="red">
            Learn more about ADS
          </ButtonLink>
        </div>
      </section>
      <OurJourney />
      <PartnersMarquee />
      <InitiativeEntrance>
        {initiatives.length ? (
          <>
            <div className="section-boundary-label" />
            <InitiativeShowcase
              activities={initiatives.map((activity) => ({
                ...activity,
                title:
                  featuredInitiativeTitles[activity.slug] || activity.title,
              }))}
            />
          </>
        ) : (
          <EmptyState>Our initiative stories are on their way.</EmptyState>
        )}
      </InitiativeEntrance>
      <section
        id="events-home"
        className="section container events-home-section"
      >
        <div className="events-background-circles" aria-hidden="true">
          <span className="events-circle events-circle-top-right" />
          <span className="events-circle events-circle-top-satellite" />
          <span className="events-circle events-circle-bottom-middle" />
        </div>
        <div className="section-boundary-label" />
        <PopIn
          section="events-home"
          targets=".section-heading, .event-feature-card, .responsive-section-action"
        />
        <SectionHeading
          title="Where ideas come alive."
          description="Upcoming experiences and moments worth looking back on."
          href="/initiatives"
          linkText="Explore events"
          linkAsButton
          linkTone="blue"
        />
        {events.length ? (
          <div className="events-home-grid">
            {events.map((activity) => (
              <Link
                className="event-feature-card"
                href={`/events/${activity.slug}`}
                key={activity._id}
              >
                <h3>{featuredEventTitles[activity.slug] || activity.title}</h3>
                <div className="event-feature-photo">
                  {activity.image ? (
                    <Image
                      src={activity.image}
                      alt={activity.imageAlt || activity.title}
                      fill
                      sizes="(max-width: 650px) 90vw, 30vw"
                    />
                  ) : (
                    <div className="image-placeholder">
                      <span>Photo coming soon</span>
                    </div>
                  )}
                </div>
                <p>{activity.summary}</p>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState>New events and recaps will appear here.</EmptyState>
        )}
        <div className="responsive-section-action">
          <ButtonLink href="/initiatives" tone="blue">
            Explore events
          </ButtonLink>
        </div>
      </section>
      <ExecutiveEntrance>
        <div className="team-background-circles" aria-hidden="true">
          <span className="team-circle team-circle-top-right" />
          <span className="team-circle team-circle-right" />
        </div>
        <div className="section-boundary-label">
          <span
            className="separator-circle-accent separator-circle-teal"
            aria-hidden="true"
          />
        </div>
        <div className="container">
          <SectionHeading
            title={
              <>
                A shared vision.
                <br />A whole lot of heart.
              </>
            }
            href="/team"
            linkText="Meet the team"
            linkAsButton
            linkTone="teal"
          />
          {members.length ? (
            <div className="member-grid">
              {members.map((member) => (
                <MemberCard
                  key={member._id}
                  member={member}
                  color={
                    content.departments.find(
                      (dept) => dept.slug === member.department,
                    )?.color
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState>Meet our leadership here soon.</EmptyState>
          )}
          <div className="responsive-section-action">
            <ButtonLink href="/team" tone="teal">
              Meet the team
            </ButtonLink>
          </div>
        </div>
      </ExecutiveEntrance>
      <section id="departments" className="department-section section">
        <div className="department-background-art" aria-hidden="true">
          <span className="department-circle-top-left" />
        </div>
        <div className="section-boundary-label" />
        <PopIn
          section="departments"
          targets=".center-heading, .department-card"
          together=".departments-grid"
        />
        <div className="container">
          <div className="center-heading">
            <h2>
              Five departments.
              <br />
              <span className="underlined">One shared purpose.</span>
            </h2>
            <p>
              Different talents, connected by the same drive to make a
              difference.
            </p>
          </div>
          <div className="departments-grid">
            {content.departments.map((department) => (
              <DepartmentCard key={department.slug} department={department} />
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="section container faq-section">
        <PopIn section="faq" targets=".faq-heading > *, .faq-item" stagger={90} />
        <div className="faq-background-circles" aria-hidden="true">
          <span className="faq-circle faq-circle-left" />
          <span className="faq-circle faq-circle-upper-right" />
          <span className="faq-circle faq-circle-lower-right" />
        </div>
        <div className="section-boundary-label">
          <span className="separator-circle-accent separator-circle-orange" />
        </div>
        <div className="faq-heading">
          <h2>
            Curious?
            <br />
            <span className="heading-accent heading-accent--teal">You’re in good company.</span>
          </h2>
          <p>A few things you might be wondering.</p>
        </div>
        {content.faqs.length ? (
          <FaqAccordion faqs={content.faqs} />
        ) : (
          <p>Answers to common questions are coming soon.</p>
        )}
      </section>
    </>
  );
}
