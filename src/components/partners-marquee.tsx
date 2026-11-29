import Image from "next/image";
import type { CSSProperties } from "react";
import { Arrow } from "./icons";

type Partner = { name: string; logo: string; width: number; height: number };

const partners: Partner[] = [
  { name: "A", logo: "/assets/partners/current-a.png", width: 112, height: 107 },
  { name: "Akubo", logo: "/assets/partners/current-akubo.png", width: 403, height: 77 },
  { name: "CDG", logo: "/assets/partners/current-cdg.svg", width: 182, height: 102 },
  { name: "DEVCON Iloilo", logo: "/assets/partners/current-devcon-iloilo.png", width: 132, height: 118 },
  { name: "ESET", logo: "/assets/partners/current-eset.png", width: 181, height: 117 },
  { name: "Gather", logo: "/assets/partners/current-gather.svg", width: 340, height: 118 },
  { name: "Htech", logo: "/assets/partners/current-htech.png", width: 116, height: 111 },
  { name: "ICS", logo: "/assets/partners/current-ics-v2.png", width: 172, height: 115 },
  { name: "GDSC National University Manila", logo: "/assets/partners/current-gdsc-national-university-manila.png", width: 362, height: 134 },
  { name: "GDSC PUP Sto. Tomas Branch", logo: "/assets/partners/current-gdsc-pup-sto-tomas-branch.png", width: 352, height: 120 },
  { name: "GDSC University of Negros Occidental-Recoletos", logo: "/assets/partners/current-gdsc-university-of-negros-occidental-recolectos.png", width: 478, height: 108 },
  { name: "GDSC UP Manila", logo: "/assets/partners/current-gdsc-up-manila.png", width: 312, height: 107 },
  { name: "ICpEP", logo: "/assets/partners/current-icpep.png", width: 124, height: 124 },
  { name: "ITB", logo: "/assets/partners/current-itb.svg", width: 117, height: 60 },
  { name: "LZ Cybersecurity", logo: "/assets/partners/current-lz-cybersecurity.png", width: 143, height: 134 },
  { name: "NVIDIA AI Academy Philippines", logo: "/assets/partners/current-nvidia-ai-academy-ph.png", width: 236, height: 134 },
  { name: "PH Startup Online", logo: "/assets/partners/current-ph-start-up-online-v2.svg", width: 368, height: 88 },
  { name: "Taiger Pilipinas", logo: "/assets/partners/current-taiger-pilipinas-v2.png", width: 83, height: 117 },
  { name: "Tech for All", logo: "/assets/partners/current-tech-for-all.png", width: 134, height: 134 },
  { name: "Tech 4 Tomorrow", logo: "/assets/partners/current-tech4tomorrow.png", width: 281, height: 134 },
  { name: "University of San Agustin", logo: "/assets/partners/current-ua.png", width: 191, height: 106 },
  { name: "UAPSA USA", logo: "/assets/partners/current-uapsa-usa.png", width: 116, height: 106 },
  { name: "USA ACES", logo: "/assets/partners/current-usa-aces.png", width: 125, height: 125 },
  { name: "USA Publications", logo: "/assets/partners/current-usa-pub.png", width: 134, height: 134 },
  { name: "Zuitt", logo: "/assets/partners/current-zuitt.svg", width: 103, height: 118 },
];

const half = Math.ceil(partners.length / 2);
const rows = [
  { direction: "right", logos: partners.slice(0, half) },
  { direction: "left", logos: partners.slice(half) },
] as const;

/* Size every logo to the same visual area (not the same height) so wide
   wordmarks and square badges read as equally weighted, then clamp so tall or
   very wide marks stay inside their slot. */
const LOGO_AREA = 100 * 100;
const LOGO_MAX_H = 96;
const LOGO_MAX_W = 230;

function logoBox({ width, height }: Partner) {
  const ratio = width / height;
  let w = Math.sqrt(LOGO_AREA * ratio);
  let h = Math.sqrt(LOGO_AREA / ratio);
  if (h > LOGO_MAX_H) {
    h = LOGO_MAX_H;
    w = h * ratio;
  }
  if (w > LOGO_MAX_W) {
    w = LOGO_MAX_W;
    h = w / ratio;
  }
  return {
    "--lw": `${Math.round(w)}px`,
    "--lh": `${Math.round(h)}px`,
  } as CSSProperties;
}

function LogoList({ logos, hidden = false }: { logos: Partner[]; hidden?: boolean }) {
  return (
    <ul className="logo-marquee-group" aria-hidden={hidden || undefined}>
      {logos.map((partner) => (
        <li
          className="logo-marquee-item"
          key={partner.name}
          style={logoBox(partner)}
        >
          <Image
            src={partner.logo}
            alt={hidden ? "" : partner.name}
            width={partner.width}
            height={partner.height}
            sizes="240px"
          />
        </li>
      ))}
    </ul>
  );
}

export function PartnersMarquee() {
  return (
    <section
      id="partners"
      className="section partners-section"
      aria-labelledby="partners-heading"
    >
      <div className="partners-heading">
        <h2 id="partners-heading">
          Built alongside <span className="partners-accent">25 communities</span>.
        </h2>
        <p>
          Companies, campus organizations and developer chapters we’ve hosted,
          learned from and built with.
        </p>
      </div>
      <div className="logo-marquee-rows">
        {rows.map((row) => (
          <div
            className={`logo-marquee logo-marquee--${row.direction}`}
            key={row.direction}
          >
            <div className="logo-marquee-track">
              <LogoList logos={row.logos} />
              <LogoList logos={row.logos} hidden />
            </div>
          </div>
        ))}
      </div>
      <span className="button button-blue partners-cta">
        Partner with us
        <Arrow diagonal />
      </span>
    </section>
  );
}
