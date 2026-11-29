import type { Department, SiteContent } from "./types";

export const departments: Department[] = [
  {
    slug: "communications",
    name: "Communications",
    color: "#3C6597",
    purpose:
      "The storytellers behind the society. We turn ideas and experiences into stories that connect.",
    responsibilities: [
      "Creative direction and content",
      "Social media and community updates",
      "Documenting our shared experiences",
    ],
  },
  {
    slug: "technology",
    name: "Technology",
    color: "#61AD9E",
    purpose:
      "Where curiosity becomes something you can build. We explore technology and help one another grow.",
    responsibilities: [
      "Technical projects and experiments",
      "Workshops and knowledge sharing",
      "Supporting our digital spaces",
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    color: "#F2BA5E",
    purpose:
      "Making great ideas possible through thoughtful planning and responsible resource management.",
    responsibilities: [
      "Budget planning",
      "Financial documentation",
      "Resource and sponsorship coordination",
    ],
  },
  {
    slug: "legal",
    name: "Legal",
    color: "#E2815A",
    purpose:
      "Helping the society move forward with clarity, accountability, and care.",
    responsibilities: [
      "Organizational documentation",
      "Policy and compliance support",
      "Supporting responsible operations",
    ],
  },
  {
    slug: "operations",
    name: "Operations",
    color: "#DF5B5B",
    purpose:
      "The people who bring the moving pieces together and turn a shared plan into a shared experience.",
    responsibilities: [
      "Activity planning and logistics",
      "Internal coordination",
      "On-the-ground event support",
    ],
  },
];

const executiveOfficers: { name: string; position: string; portrait?: string }[] = [
  { name: "Glaiza Mae Salvaloza", position: "Chief Executive Officer", portrait: "/assets/members/executives/salvaloza.webp" },
  { name: "Rizza Mia Abogadil", position: "Co-Chief Executive Officer", portrait: "/assets/members/executives/abogadil.webp" },
  { name: "Val Ryan Flores", position: "Executive Secretary", portrait: "/assets/members/executives/flores.webp" },
  { name: "KC Labergue", position: "Assistant Executive Secretary", portrait: "/assets/members/executives/labergue.webp" },
  { name: "Juana Suzy A. Lobaton", position: "Adviser", portrait: "/assets/members/executives/lobaton.webp" },
];

const departmentHeads: Record<
  Department["slug"],
  { name: string; position: string; portrait?: string }
> = {
  communications: {
    name: "Gabriel Ferrera",
    position: "Chief Communications Officer",
    portrait: "/assets/members/executives/ferrera.webp",
  },
  technology: {
    name: "Justine Smith Rendaje",
    position: "Chief Technology Officer",
    portrait: "/assets/members/technology/rendaje.webp",
  },
  finance: {
    name: "Arlyn Joy Aurelio",
    position: "Chief Finance Officer",
    portrait: "/assets/members/executives/aurelio.webp",
  },
  legal: {
    name: "Mary Tiffany Sumalde",
    position: "Chief Legal Officer",
    portrait: "/assets/members/legal/sumalde.webp",
  },
  operations: {
    name: "Centauri Alpha",
    position: "Chief Operation Officer",
    portrait: "/assets/members/executives/alpha.webp",
  },
};

// Department rosters with approved portraits. Departments not listed here
// fall back to placeholder cards.
const departmentRosters: Partial<
  Record<Department["slug"], { name: string; position: string; portrait?: string }[]>
> = {
  technology: [
    { name: "Rey Jane Andrada", position: "Web Development Lead", portrait: "/assets/members/technology/andrada.webp" },
    { name: "John Jessienel Arquesola", position: "UI/UX Lead", portrait: "/assets/members/technology/arquesola.webp" },
    { name: "Carl Dominic Ferrariz", position: "Game Development Lead", portrait: "/assets/members/technology/ferrariz.webp" },
    { name: "Janwel Gilo", position: "Game Developer", portrait: "/assets/members/technology/gilo.webp" },
    { name: "Shanlhie Claude Lawrence Meñez", position: "UI/UX Designer", portrait: "/assets/members/technology/menez.webp" },
    { name: "Theodore Samuel Navarro", position: "Developer", portrait: "/assets/members/technology/navarro.webp" },
    { name: "Adrian Justin Salinas", position: "Developer", portrait: "/assets/members/technology/salinas.webp" },
    { name: "Matthew Tabat", position: "Developer", portrait: "/assets/members/technology/tabat.webp" },
  ],
  legal: [
    { name: "Kristian Glen Dellera", position: "Deputy Legal Counsel", portrait: "/assets/members/legal/dellera.webp" },
    { name: "Cris Emmanuel Mariñas", position: "Compliance Officer", portrait: "/assets/members/legal/marinas.webp" },
  ],
  operations: [
    { name: "Hazel Marie Garganera", position: "Assistant Logistics", portrait: "/assets/members/operations/garganera.webp" },
    { name: "Gerard Elian Mones", position: "Community Development Head", portrait: "/assets/members/operations/mones.webp" },
    { name: "Valdez", position: "Assistant PR Lead", portrait: "/assets/members/operations/valdez.webp" },
    { name: "Janicah Lieh Vasquez", position: "Assistant Logistics", portrait: "/assets/members/operations/vasquez.webp" },
    { name: "Paul Villacastin", position: "Logistics Head", portrait: "/assets/members/operations/villacastin.webp" },
  ],
};

export const demoContent: SiteContent = {
  demo: true,
  settings: {
    heroDescription:
      "A community of curious minds, creative thinkers, and builders. Together, we turn a passion for technology into a positive impact.",
    intro:
      "We’re students, creators, and collaborators brought together by one thing: the belief that technology can do good.",
    introSupporting:
      "Different perspectives. Shared ambition. A community built around learning from one another and making things that matter.",
    about:
      "Founded in 2021 as a Google Developer Student Club, we have evolved into an independent, award-winning movement. The Augustinian Developer Society unites diverse minds to build real-world solutions, drive grassroots tech outreach, and create technology that truly matters.",
    mission:
      "Guided by the Augustinian values of Caritas, Unitas, and Veritas, our mission is to: (1) Empower students and community members by providing accessible education, training, and skills development in technology, programming, and digital literacy; (2) Enlighten minds by cultivating a culture of creativity, critical thinking, and innovation, demonstrating how technology can be a powerful tool for problem-solving and social good.",
    vision:
      "We envision ourselves as a dynamic and distinguished community of young developers, technologists, and innovators driven by excellence and deeply committed to uplifting lives, empowering communities, and contributing to societal progress through responsible, accessible, and impactful technology and innovation.",
    socials: [],
  },
  departments,
  members: [
    ...executiveOfficers.map((member, i) => ({
      _id: `board-${i}`,
      ...member,
      isLeadership: true,
      order: i,
    })),
    ...departments.flatMap((dept, i) => [
      {
        _id: `${dept.slug}-head`,
        ...departmentHeads[dept.slug],
        department: dept.slug,
        isHead: true,
        isLeadership: true,
        order: i + executiveOfficers.length,
      },
      ...(
        departmentRosters[dept.slug] ??
        Array.from({ length: 8 }, () => ({
          name: "Name to be announced",
          position: "Department Member",
        }))
      ).map((member, j) => ({
        _id: `${dept.slug}-${j}`,
        ...member,
        department: dept.slug,
        order: j + 10,
      })),
    ]),
  ],
  activities: [
    {
      _id: "initiative-community",
      kind: "initiative",
      slug: "technology-for-the-community",
      title:
        "Digital Bayan: Understanding the Implications of AI on Media and Information Literacy",
      summary:
        "A dialogue that fosters critical thinking about AI's role in our information ecosystem.",
      category: "Community outreach",
      image: "/images/about.jpg",
      imageAlt:
        "Temporary stock photograph of a gathering, not an ADS activity",
      role: "Community outreach",
      demo: true,
    },
    {
      _id: "initiative-build",
      kind: "initiative",
      slug: "big-ideas-built-together",
      title: "Top 10: AI Fest Hackathon 2025",
      summary: "Top 10: AI Fest Hackathon 2025",
      category: "Hackathon",
      image: "/images/hackathon.jpg",
      imageAlt:
        "Temporary stock photograph of a collaborative workspace, not an ADS activity",
      role: "Activity organizer",
      demo: true,
    },
    {
      _id: "initiative-beyond",
      kind: "initiative",
      slug: "learning-beyond-campus",
      title: "Learning beyond campus",
      summary:
        "Taking our curiosity outside the classroom and connecting with the wider tech community.",
      category: "External participation",
      image: "/images/workshop.jpg",
      imageAlt:
        "Temporary stock photograph of a learning session, not an ADS activity",
      role: "Participating organization",
      demo: true,
    },
    {
      _id: "event-workshop",
      kind: "event",
      slug: "a-place-to-start-building",
      title: "A place to start building",
      summary:
        "A hands-on introduction to turning an idea into something real, together.",
      category: "Workshop",
      date: "2026-10-10T05:00:00Z",
      location: "Venue to be confirmed",
      image: "/images/workshop.jpg",
      imageAlt: "Temporary stock workshop photograph, not an ADS event",
      related: ["initiative-build"],
      demo: true,
    },
    {
      _id: "event-community",
      kind: "event",
      slug: "connecting-curious-minds",
      title: "Connecting curious minds",
      summary:
        "Conversations, fresh perspectives, and a shared curiosity about what comes next.",
      category: "Tech talk",
      date: "2026-08-20T05:00:00Z",
      location: "Venue to be confirmed",
      image: "/images/community.jpg",
      imageAlt: "Temporary stock gathering photograph, not an ADS event",
      related: ["initiative-beyond"],
      demo: true,
    },
    {
      _id: "event-hackathon",
      kind: "event",
      slug: "an-idea-worth-building",
      title: "An idea worth building",
      summary:
        "A collaborative challenge to explore how technology can help our communities.",
      category: "Hackathon",
      date: "2026-08-05T01:00:00Z",
      location: "Venue to be confirmed",
      image: "/images/teamwork.jpg",
      imageAlt: "Temporary stock workspace photograph, not an ADS event",
      related: ["initiative-build"],
      demo: true,
    },
  ],
  faqs: [
    {
      _id: "faq-1",
      question: "What is the Augustinian Developer Society?",
      answer:
        "ADS is a student organization at the University of San Agustin, bringing together a community interested in technology, collaboration, and meaningful impact.",
    },
    {
      _id: "faq-2",
      question: "What does ADS do?",
      answer:
        "Our activities include learning experiences, collaborative initiatives, outreach, and participation in the wider technology community.",
    },
    {
      _id: "faq-3",
      question: "What are the departments in ADS?",
      answer:
        "We have five core departments: Communications, Technology, Finance, Legal, and Operations. Each department plays a vital role in our community and events.",
    },
    {
      _id: "faq-4",
      question: "How do I become a member of ADS?",
      answer:
        "Stay updated and be the first to know when membership opens by following our social media accounts! We’ll announce everything there.",
    },
    {
      _id: "faq-5",
      question: "Who is allowed to join ADS?",
      answer:
        "All students from the University of San Agustin are welcome! Whether you're a tech enthusiast, a curious learner, or someone looking to get more involved in the community, there’s a place for you here.",
    },
  ],
  featuredInitiatives: [
    "initiative-community",
    "initiative-build",
    "initiative-beyond",
  ],
  featuredEvents: ["event-workshop", "event-community", "event-hackathon"],
};
