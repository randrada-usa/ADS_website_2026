import { activityStories } from "./activity-stories";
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
  { name: "Glaiza Mae Salvaloza", position: "Chief Executive Officer", portrait: "/assets/members/executives/salvaloza.jpg" },
  { name: "Rizza Mia Abogadil", position: "Co-Chief Executive Officer", portrait: "/assets/members/executives/abogadil.jpg" },
  { name: "Val Ryan Flores", position: "Executive Secretary", portrait: "/assets/members/executives/flores.jpg" },
  { name: "KC Labergue", position: "Assistant Executive Secretary", portrait: "/assets/members/executives/labergue.jpg" },
  { name: "Juana Suzy A. Lobaton", position: "Adviser", portrait: "/assets/members/executives/lobaton.jpg" },
];

const departmentHeads: Record<
  Department["slug"],
  { name: string; position: string; portrait?: string }
> = {
  communications: {
    name: "Gabriel Ferrera",
    position: "Chief Communications Officer",
    portrait: "/assets/members/executives/ferrera.jpg",
  },
  technology: {
    name: "Justine Smith Rendaje",
    position: "Chief Technology Officer",
    portrait: "/assets/members/technology/rendaje.jpg",
  },
  finance: {
    name: "Arlyn Joy Aurelio",
    position: "Chief Finance Officer",
    portrait: "/assets/members/executives/aurelio.jpg",
  },
  legal: {
    name: "Mary Tiffany Sumalde",
    position: "Chief Legal Officer",
    portrait: "/assets/members/legal/sumalde.jpg",
  },
  operations: {
    name: "Centauri Alpha",
    position: "Chief Operation Officer",
    portrait: "/assets/members/executives/alpha.jpg",
  },
};

// Department rosters with approved portraits. Departments not listed here
// fall back to placeholder cards.
const departmentRosters: Partial<
  Record<Department["slug"], { name: string; position: string; portrait?: string }[]>
> = {
  technology: [
    { name: "Rey Jane Andrada", position: "Web Development Lead", portrait: "/assets/members/technology/andrada.jpg" },
    { name: "John Jessienel Arquesola", position: "UI/UX Lead", portrait: "/assets/members/technology/arquesola.jpg" },
    { name: "Carl Dominic Ferrariz", position: "Game Development Lead", portrait: "/assets/members/technology/ferrariz.jpg" },
    { name: "Janwel Gilo", position: "Game Developer", portrait: "/assets/members/technology/gilo.jpg" },
    { name: "Shanlhie Claude Lawrence Meñez", position: "UI/UX Designer", portrait: "/assets/members/technology/menez.jpg" },
    { name: "Theodore Samuel Navarro", position: "Developer", portrait: "/assets/members/technology/navarro.jpg" },
    { name: "Adrian Justin Salinas", position: "Developer", portrait: "/assets/members/technology/salinas.jpg" },
    { name: "Matthew Tabat", position: "Developer", portrait: "/assets/members/technology/tabat.jpg" },
  ],
  // One-person team: the department head is the whole roster.
  finance: [],
  legal: [
    { name: "Kristian Glen Dellera", position: "Deputy Legal Counsel", portrait: "/assets/members/legal/dellera.jpg" },
    { name: "Cris Emmanuel Mariñas", position: "Compliance Officer", portrait: "/assets/members/legal/marinas.jpg" },
  ],
  operations: [
    { name: "Chloe Kaye Isabelle Adelantar", position: "Events Lead", portrait: "/assets/members/operations/adelantar.jpg" },
    { name: "Hazel Marie Garganera", position: "Assistant Logistics", portrait: "/assets/members/operations/garganera.jpg" },
    { name: "Gerard Elian Mones", position: "Community Development Head", portrait: "/assets/members/operations/mones.jpg" },
    { name: "Casley Valdez", position: "Assistant PR Lead", portrait: "/assets/members/operations/valdez.jpg" },
    { name: "Janicah Lieh Vasquez", position: "Assistant Logistics", portrait: "/assets/members/operations/vasquez.jpg" },
    { name: "Paul Villacastin", position: "Logistics Head", portrait: "/assets/members/operations/villacastin.jpg" },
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
        "Exploring how artificial intelligence shapes the way people create, access, and understand information. An initiative that encourages digital awareness, responsible technology use, and critical thinking in an increasingly AI-driven world.",
      category: "Community outreach",
      image: "/images/about.jpg",
      imageAlt:
        "ADS volunteers and children in a classroom, holding up certificates, small robots, and a laptop after the Digital Bayan outreach",
      role: "Community outreach",
      body: activityStories["technology-for-the-community"],
    },
    {
      _id: "initiative-build",
      kind: "initiative",
      slug: "big-ideas-built-together",
      title: "Top 10: AI Fest Hackathon 2025",
      summary:
        "Using artificial intelligence and satellite imagery to address urban heat, this student-led project explored how data-driven technology can help cities identify vulnerable areas and plan greener, more sustainable communities.",
      category: "Hackathon",
      image: "/images/hackathon.jpg",
      imageAlt:
        "Five students in AI Fest 2025 hoodies on stage, one of them speaking into a microphone",
      role: "Participating team",
      body: activityStories["big-ideas-built-together"],
    },
    {
      _id: "initiative-beyond",
      kind: "initiative",
      slug: "learning-beyond-campus",
      title: "Learning beyond campus",
      summary:
        "An opportunity to explore new environments, connect with people beyond the university, and gain perspectives through experiences within the wider technology community.",
      category: "External participation",
      image: "/images/externalparticipation.jpg",
      imageAlt:
        "Certificate of Appreciation presented to the Augustinian Developer Society as a student partner of the Tech4All Summit 2025",
      role: "Participating organization",
      body: activityStories["learning-beyond-campus"],
    },
    {
      _id: "initiative-dark-web",
      kind: "initiative",
      slug: "unveiling-the-dark-web",
      title: "Unveiling the Hidden Side of the Internet",
      summary:
        "Understanding the lesser-known corners of the digital world is an important step toward becoming a more informed and responsible internet user. Through cybersecurity awareness, students gain a better understanding of online threats, the risks associated with the Dark Web, and the ways they can protect themselves in an increasingly connected world.",
      category: "Workshop",
      image: "/images/workshop.jpg",
      imageAlt:
        "Students and organizers posing together on stage at Unveiling the Dark Web and Its Cyber Mysteries",
      role: "Activity organizer",
      body: activityStories["unveiling-the-dark-web"],
    },
    {
      _id: "initiative-tech-talk",
      kind: "initiative",
      slug: "tech-talk",
      title: "A space for ideas and perspectives",
      summary:
        "An avenue for sharing knowledge, discussing developments, and exploring the many possibilities of technology. Through conversations and the exchange of ideas, participants gain new perspectives, discover different areas of interest, and learn from experiences beyond their usual academic environment.",
      category: "Tech talk",
      image: "/images/pitch.jpg",
      imageAlt:
        "Large group of students posing together in a function room at a Google Developer Student Clubs – University of San Agustin session",
      role: "Activity organizer",
      body: activityStories["tech-talk"],
    },
    {
      _id: "initiative-hackathon",
      kind: "initiative",
      slug: "hackathon",
      title: "Turning ideas into working solutions",
      summary:
        "A collaborative challenge where creativity, technical skills, and problem-solving come together. Hackathons give participants the opportunity to develop ideas, experiment with technology, and build solutions that address real-world problems within a limited period.",
      category: "Hackathon",
      image: "/images/hackathon-team.jpg",
      imageAlt:
        "ADS team members holding their certificates of participation beside the AI Fest 2025 sign",
      body: activityStories.hackathon,
    },
    {
      _id: "event-workshop",
      kind: "event",
      slug: "a-place-to-start-building",
      title: "A place to start building",
      summary:
        "Getting kids into AI early and actually letting them build something.",
      category: "Workshop",
      date: "2026-02-28T04:00:00Z",
      image: "/images/start-building.jpg",
      imageAlt:
        "Children gathered around a laptop with an ADS volunteer, one of them reaching for the touchpad",
      related: ["initiative-community"],
      body: activityStories["a-place-to-start-building"],
    },
    {
      _id: "event-community",
      kind: "event",
      slug: "connecting-curious-minds",
      title: "Connecting curious minds",
      summary:
        "Talking about the weirder, more technical sides of the internet.",
      category: "Tech talk",
      date: "2025-03-06T04:00:00Z",
      location: "7th Floor Function Room, CPMT Building",
      image: "/images/curious-minds-talk.jpg",
      imageAlt:
        "Speaker with a microphone gesturing to the audience at Unveiling the Dark Web and Its Cyber Mysteries",
      related: ["initiative-dark-web"],
      body: activityStories["connecting-curious-minds"],
    },
    {
      _id: "event-hackathon",
      kind: "event",
      slug: "an-idea-worth-building",
      title: "An idea worth building",
      summary:
        "We're still planning what comes next, and you can be part of it.",
      category: "Community activity",
      image: "/images/build-for-community.jpg",
      imageAlt:
        "Students seated in a full function room, several raising their hands during a session",
      related: ["initiative-hackathon"],
      body: activityStories["an-idea-worth-building"],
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
