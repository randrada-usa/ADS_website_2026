import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { departments } from "@/lib/demo";
import type { DepartmentSlug } from "@/lib/types";
import {
  EmptyState,
  MemberCard,
  SectionHeading,
} from "@/components/ui";
import { DepartmentMemberScroll } from "@/components/department-member-scroll";
import { DepartmentScrollTop } from "@/components/department-scroll-top";
import { PageEntrance } from "@/components/page-entrance";
import { Arrow, BackArrowIcon } from "@/components/icons";
type Props = { params: Promise<{ slug: string }> };
// Portrait group photos; departments without one keep the emblem tile.
const groupPhotos: Partial<Record<DepartmentSlug, string>> = {
  communications: "/assets/members/communications/group.jpg",
  technology: "/assets/members/technology/group.jpg",
  finance: "/assets/members/finance/group.jpg",
  legal: "/assets/members/legal/group.jpg",
  operations: "/assets/members/operations/group.jpg",
};
// Plain-words summary of what each department does, shown after its purpose.
const plainSummaries: Record<DepartmentSlug, string> = {
  communications:
    "We make creative content, post updates on social media, and capture the moments we share.",
  technology:
    "We build tech projects, hold workshops, and look after the society’s online spaces.",
  finance:
    "We plan the budget, keep money records, and work with sponsors to get what we need.",
  legal:
    "We take care of official documents, help everyone follow the rules, and keep things running properly.",
  operations:
    "We plan activities, keep everyone on the same page, and help run events on the day.",
};
export function generateStaticParams() {
  return departments.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dept = departments.find((item) => item.slug === slug);
  return { title: dept ? `${dept.name} Department` : "Department not found" };
}
export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const content = await getContent();
  const dept = content.departments.find((item) => item.slug === slug);
  if (!dept) notFound();
  const members = content.members.filter((item) => item.department === slug);
  const heads = members.filter((item) => item.isHead);
  const roster = members.filter((item) => !item.isHead);
  const groupPhoto = groupPhotos[dept.slug];
  return (
    <div
      id="top"
      className="department-page"
      style={{ "--department": dept.color } as CSSProperties}
    >
      <DepartmentScrollTop key={slug} />
      <PageEntrance key={`entrance-${slug}`} />
      <section className="container department-intro">
        <div className="page-intro-back">
          <Link href="/team#top" className="back-button">
            <BackArrowIcon className="back-button-icon" />
            <span className="back-button-text">All departments</span>
          </Link>
        </div>
        <div className="department-hero">
          <div>
            <h1>
              {dept.name}
              <span>Department</span>
            </h1>
            <p>
              {dept.purpose || "Get to know our department and its people."}{" "}
              {plainSummaries[dept.slug]}
            </p>
          </div>
          {groupPhoto ? (
            <figure className="department-photo">
              <Image
                className="department-photo-image"
                src={groupPhoto}
                alt={`${dept.name} Department group photo`}
                width={1001}
                height={1500}
                sizes="(max-width: 850px) min(78vw, 320px), 340px"
                quality={90}
                fetchPriority="high"
                loading="eager"
              />
              <span className="department-photo-logo">
                <Image
                  src={`/brand/${slug}.svg`}
                  alt={`${dept.name} department emblem`}
                  width={150}
                  height={150}
                />
              </span>
            </figure>
          ) : (
            <div className="department-emblem">
              <Image
                src={`/brand/${slug}.svg`}
                alt={`${dept.name} department emblem`}
                width={360}
                height={360}
              />
            </div>
          )}
        </div>
      </section>
      <section className="container section">
        {members.length > 0 && (
          <DepartmentMemberScroll
            key={slug}
            heading={
              <SectionHeading title="Meet the department." />
            }
          >
            {[...heads, ...roster].map((member) => (
              <div className="department-member-slide" key={member._id}>
                <div className="department-member-motion">
                  {/* Eager: the slider moves cards in by transform, so lazy
                      images would only start downloading as they arrive. */}
                  <MemberCard
                    member={member}
                    color={dept.color}
                    loading="eager"
                  />
                </div>
              </div>
            ))}
          </DepartmentMemberScroll>
        )}
        {members.length === 0 && (
          <EmptyState>Our department roster will appear here soon.</EmptyState>
        )}
      </section>
      <div className="container department-links">
        <span>Explore the other departments</span>
        {content.departments
          .filter((item) => item.slug !== slug)
          .map((item) => (
            <Link key={item.slug} href={`/departments/${item.slug}#top`}>
              <Image
                className="department-link-logo"
                src={`/brand/${item.slug}.svg`}
                alt=""
                width={38}
                height={38}
              />
              {item.name}
              <Arrow diagonal />
            </Link>
          ))}
      </div>
    </div>
  );
}
