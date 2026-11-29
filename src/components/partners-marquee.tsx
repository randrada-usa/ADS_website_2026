import Image from "next/image";
import { Arrow } from "./icons";

type Partner = { name: string; logo: string };

const partners: Partner[] = [
  { name: "A", logo: "/assets/partners/current-a.png" },
  { name: "Akubo", logo: "/assets/partners/current-akubo.png" },
  { name: "CDG", logo: "/assets/partners/current-cdg.svg" },
  { name: "DEVCON Iloilo", logo: "/assets/partners/current-devcon-iloilo.png" },
  { name: "ESET", logo: "/assets/partners/current-eset.png" },
  { name: "Gather", logo: "/assets/partners/current-gather.svg" },
  { name: "Htech", logo: "/assets/partners/current-htech.png" },
  { name: "ICS", logo: "/assets/partners/current-ics-v2.png" },
  { name: "GDSC National University Manila", logo: "/assets/partners/current-gdsc-national-university-manila.png" },
  { name: "GDSC PUP Sto. Tomas Branch", logo: "/assets/partners/current-gdsc-pup-sto-tomas-branch.png" },
  { name: "GDSC University of Negros Occidental-Recoletos", logo: "/assets/partners/current-gdsc-university-of-negros-occidental-recolectos.png" },
  { name: "GDSC UP Manila", logo: "/assets/partners/current-gdsc-up-manila.png" },
  { name: "ICpEP", logo: "/assets/partners/current-icpep.png" },
  { name: "ITB", logo: "/assets/partners/current-itb.svg" },
  { name: "LZ Cybersecurity", logo: "/assets/partners/current-lz-cybersecurity.png" },
  { name: "NVIDIA AI Academy Philippines", logo: "/assets/partners/current-nvidia-ai-academy-ph.png" },
  { name: "PH Startup Online", logo: "/assets/partners/current-ph-start-up-online-v2.svg" },
  { name: "Taiger Pilipinas", logo: "/assets/partners/current-taiger-pilipinas-v2.png" },
  { name: "Tech for All", logo: "/assets/partners/current-tech-for-all.png" },
  { name: "Tech 4 Tomorrow", logo: "/assets/partners/current-tech4tomorrow.png" },
  { name: "University of San Agustin", logo: "/assets/partners/current-ua.png" },
  { name: "UAPSA USA", logo: "/assets/partners/current-uapsa-usa.png" },
  { name: "USA ACES", logo: "/assets/partners/current-usa-aces.png" },
  { name: "USA Publications", logo: "/assets/partners/current-usa-pub.png" },
  { name: "Zuitt", logo: "/assets/partners/current-zuitt.svg" },
];

const half = Math.ceil(partners.length / 2);
const rows = [
  { direction: "right", logos: partners.slice(0, half) },
  { direction: "left", logos: partners.slice(half) },
] as const;

function LogoList({ logos, hidden = false }: { logos: Partner[]; hidden?: boolean }) {
  return (
    <ul className="logo-marquee-group" aria-hidden={hidden || undefined}>
      {logos.map((partner) => (
        <li className="logo-marquee-item" key={partner.name}>
          <Image
            src={partner.logo}
            alt={hidden ? "" : partner.name}
            width={480}
            height={192}
            sizes="160px"
          />
        </li>
      ))}
    </ul>
  );
}

export function PartnersMarquee() {
  return (
    <section
      className="section partners-section"
      aria-labelledby="partners-heading"
    >
      <div className="partners-heading">
        <h2 id="partners-heading">
          Built alongside <span className="partners-accent">27 communities</span>.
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
