import type { SectionKey } from "@prisma/client";

export const seedSiteSettings = {
  defaultTitle: "Vince — Independent Creative Developer & Designer",
  titleTemplate: "%s — Vince",
  description:
    "The portfolio of Vince, an independent creative developer and designer building thoughtful digital experiences.",
  siteName: "Vince — Creative Developer",
  openGraphTitle: "Vince — Independent Creative Developer & Designer",
  openGraphDescription:
    "Thoughtful digital experiences where precise engineering meets expressive design.",
  twitterTitle: "Vince — Independent Creative Developer & Designer",
  twitterDescription:
    "Thoughtful digital experiences where precise engineering meets expressive design.",
};

export const seedProfile = {
  displayName: "Vince",
  wordmark: "VINCE®",
  title: "Independent Creative Developer & Designer",
  location: "Indonesia · Working worldwide",
  availability: "Available for select projects",
  email: "hello@example.com",
  practiceYear: 2026,
  heroFirstLine: "Digital ideas,",
  heroSecondLine: "built with",
  heroAccentLine: "character.",
  heroIntroduction:
    "I design and build thoughtful digital experiences where precise engineering meets expressive design.",
  biography:
    "I work across design and engineering to turn early ideas into clear, expressive digital products. My practice combines structured systems, thoughtful interaction, and a strong eye for detail.",
  disciplines: [
    "Product strategy",
    "Interface design",
    "Creative development",
    "Design systems",
  ],
  socialLinks: [] as Array<{ label: string; href: string }>,
};

interface SeedSection {
  key: SectionKey;
  chapter: string;
  navigationLabel: string;
  navigationDescription: string;
  sectionNavigationLabel?: string;
  sectionNavigationDescription?: string;
  showInPrimaryNav: boolean;
  primaryNavPosition: number | null;
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: string;
  supportingTitle: string;
  supportingText: string;
  secondaryTitle: string;
  secondaryText: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  artworkLabel: string;
  artworkText: string;
  footerText: string;
}

const emptySectionCopy = {
  eyebrow: "",
  title: "",
  accentTitle: "",
  description: "",
  supportingTitle: "",
  supportingText: "",
  secondaryTitle: "",
  secondaryText: "",
  primaryActionLabel: "",
  primaryActionHref: "",
  secondaryActionLabel: "",
  secondaryActionHref: "",
  artworkLabel: "",
  artworkText: "",
  footerText: "",
};

export const seedSections: SeedSection[] = [
  {
    ...emptySectionCopy,
    key: "TOP",
    chapter: "01",
    navigationLabel: "Home",
    navigationDescription: "Introduction and current availability",
    showInPrimaryNav: false,
    primaryNavPosition: null,
    primaryActionLabel: "Explore selected work",
    primaryActionHref: "#work",
    secondaryActionLabel: "More about me",
    secondaryActionHref: "#about",
    artworkLabel: "Form / Function / Feeling",
    artworkText: "Thoughtful systems. Expressive outcomes.",
    footerText: "Explore",
  },
  {
    ...emptySectionCopy,
    key: "ABOUT",
    chapter: "02",
    navigationLabel: "About",
    navigationDescription: "Approach, disciplines, and studio mindset",
    sectionNavigationLabel: "Profile",
    sectionNavigationDescription: "Approach, disciplines, and studio mindset",
    showInPrimaryNav: true,
    primaryNavPosition: 0,
    eyebrow: "Profile",
    title: "One person.",
    accentTitle: "A studio mindset.",
    description: seedProfile.biography,
    supportingTitle: "What I bring",
    supportingText:
      "Strategy, design, and code working as one continuous thought.",
    secondaryTitle: "Approach",
    secondaryText:
      "Clear thinking first. Strong foundations second. Expressive details only when they make the experience better.",
  },
  {
    ...emptySectionCopy,
    key: "WORK",
    chapter: "03",
    navigationLabel: "Work",
    navigationDescription: "Selected case studies across three disciplines",
    sectionNavigationLabel: "Selected Work",
    sectionNavigationDescription: "Concept case studies across three disciplines",
    showInPrimaryNav: true,
    primaryNavPosition: 1,
    eyebrow: "Selected work",
    title: "Made to be used.",
    accentTitle: "Built to be remembered.",
    description:
      "A selection of concept projects spanning architecture, commerce, and editorial experiences. Each one begins with a clear point of view and ends with a considered system.",
  },
  {
    ...emptySectionCopy,
    key: "EXPERTISE",
    chapter: "04",
    navigationLabel: "Expertise",
    navigationDescription: "Tools, systems, and development workflow",
    showInPrimaryNav: true,
    primaryNavPosition: 2,
    eyebrow: "Expertise",
    title: "The tools behind",
    accentTitle: "the outcome.",
    description:
      "A practical toolkit for taking digital products from an early idea to a fast, accessible, and maintainable release.",
    supportingText: "Chosen for fit, not fashion.",
    footerText: "Keep the stack sharp",
  },
  {
    ...emptySectionCopy,
    key: "LAB",
    chapter: "05",
    navigationLabel: "Lab",
    navigationDescription: "Interaction studies and visual experiments",
    sectionNavigationLabel: "Creative Lab",
    sectionNavigationDescription: "Interaction studies and visual experiments",
    showInPrimaryNav: true,
    primaryNavPosition: 3,
    eyebrow: "Creative lab",
    title: "Experiments in",
    accentTitle: "motion and form.",
    description:
      "A working collection of interaction studies, generative sketches, and editorial prototypes. Small investigations that sharpen the larger work.",
    supportingText:
      "Drag, swipe, or use the arrow keys to explore the collection.",
  },
  {
    ...emptySectionCopy,
    key: "LIFE",
    chapter: "06",
    navigationLabel: "Life",
    navigationDescription: "Cycling, photography, and music",
    sectionNavigationLabel: "Beyond the Screen",
    sectionNavigationDescription: "Cycling, photography, and music",
    showInPrimaryNav: false,
    primaryNavPosition: null,
    eyebrow: "Beyond the screen",
    title: "A life outside",
    accentTitle: "the viewport.",
    description:
      "The interests that keep the work in perspective and the visual vocabulary moving.",
  },
  {
    ...emptySectionCopy,
    key: "CONTACT",
    chapter: "07",
    navigationLabel: "Contact",
    navigationDescription: "Start a conversation",
    showInPrimaryNav: false,
    primaryNavPosition: null,
    eyebrow: "Contact",
    title: "Have something thoughtful in mind?",
    accentTitle: "Let's build it well.",
    description: "Start a conversation",
    primaryActionLabel: "Start a project",
    primaryActionHref: "mailto:hello@example.com",
  },
];

interface SeedProject {
  slug: string;
  title: string;
  year: number;
  category: string;
  summary: string;
  role: string;
  services: string[];
  technologies: string[];
  coverKey: string;
  galleryKeys: string[];
  challenge: string;
  approach: string;
  outcome: string;
  isFeatured: boolean;
}

export const seedProjects: SeedProject[] = [
  {
    slug: "forma-architects",
    title: "Forma Architects",
    year: 2026,
    category: "Digital flagship",
    summary:
      "An editorial portfolio concept that gives architectural photography and project narratives equal priority.",
    role: "Design & Development",
    services: ["Art direction", "Interface design", "Development"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    coverKey: "forma-cover",
    galleryKeys: ["forma-detail"],
    challenge:
      "Present dense project information without losing the visual impact of the architecture. The original material was comprehensive, but the experience needed a clearer hierarchy and a calmer reading rhythm.",
    approach:
      "A strict editorial grid, restrained navigation, generous imagery, and reusable case-study templates form the foundation. Project metadata stays close to the work while supporting longer narratives remain optional.",
    outcome:
      "A flexible portfolio concept centered on clarity and visual rhythm. The system can accommodate new projects without redesigning the experience for every launch.",
    isFeatured: true,
  },
  {
    slug: "still-objects",
    title: "Still Objects",
    year: 2026,
    category: "Commerce concept",
    summary:
      "A considered storefront concept for a small collection of timeless homeware.",
    role: "Art Direction & Development",
    services: ["Art direction", "Interface design", "Development"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "daisyUI"],
    coverKey: "still-cover",
    galleryKeys: [],
    challenge:
      "Make a compact catalog feel curated rather than sparse. The collection needed room to breathe while still giving visitors enough information to understand the objects and the intent behind them.",
    approach:
      "Large product-led compositions, quiet typography, and focused product storytelling create a slower browsing pace. Clear collection groupings keep the experience useful without turning it into a conventional catalog grid.",
    outcome:
      "A refined commerce direction that keeps attention on materials and form. The content model separates product storytelling from transactional details, allowing both to evolve independently.",
    isFeatured: true,
  },
  {
    slug: "elsewhere-journal",
    title: "Elsewhere Journal",
    year: 2025,
    category: "Editorial platform",
    summary:
      "A slow-travel journal built around immersive stories, field notes, and photographic essays.",
    role: "Design & Creative Development",
    services: ["Interface design", "Editorial design", "Development"],
    technologies: ["Next.js", "React", "TypeScript", "Motion"],
    coverKey: "elsewhere-cover",
    galleryKeys: [],
    challenge:
      "Balance long-form reading with cinematic visual pacing. The journal needed to feel immersive without making navigation, article discovery, or repeated visits harder.",
    approach:
      "Comfortable reading measures, chapter navigation, and full-bleed photographic breaks establish a deliberate pace. A compact story index keeps exploration direct when a visitor wants to browse rather than read.",
    outcome:
      "An editorial concept that supports both quick discovery and slower reading. The component structure keeps photography, captions, and narrative content independent and reusable.",
    isFeatured: true,
  },
];

export const seedExperiments = [
  {
    slug: "exp-001",
    title: "Kinetic Type",
    category: "Motion study",
    year: 2026,
    summary:
      "Exploring rhythm through layered typography and masked transitions.",
    technologies: ["React", "Motion", "TypeScript"],
    imageKey: "kinetic-type",
  },
  {
    slug: "exp-002",
    title: "Orbital Interface",
    category: "Interactive concept",
    year: 2026,
    summary:
      "A radial navigation study inspired by orbital systems and spatial memory.",
    technologies: ["React", "Canvas", "TypeScript"],
    imageKey: "orbital-interface",
  },
  {
    slug: "exp-003",
    title: "Synthetic Fields",
    category: "Generative art",
    year: 2025,
    summary:
      "Procedural landscapes constructed from repeated mathematical contours.",
    technologies: ["Canvas", "TypeScript"],
    imageKey: "synthetic-fields",
  },
  {
    slug: "exp-004",
    title: "Cursor Studies",
    category: "Interaction study",
    year: 2025,
    summary:
      "Twelve small studies of movement, anticipation, and interface response.",
    technologies: ["React", "Motion"],
    imageKey: "cursor-studies",
  },
  {
    slug: "exp-005",
    title: "Generative Identity",
    category: "Brand experiment",
    year: 2025,
    summary:
      "A modular identity assembled from a restrained geometric alphabet.",
    technologies: ["SVG", "Canvas"],
    imageKey: "generative-identity",
  },
  {
    slug: "exp-006",
    title: "Spatial Stories",
    category: "Editorial prototype",
    year: 2024,
    summary:
      "Testing layered narratives through depth, timing, and paced transitions.",
    technologies: ["Next.js", "Motion"],
    imageKey: "spatial-stories",
  },
];

export const seedTechnologyGroups = [
  {
    slug: "interface",
    title: "Interface",
    description:
      "Fast, accessible interfaces with maintainable component systems.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "daisyUI"],
  },
  {
    slug: "motion",
    title: "Motion & Visual",
    description:
      "Interaction and visual storytelling without sacrificing usability.",
    technologies: ["Motion", "CSS Animation", "SVG", "Canvas"],
  },
  {
    slug: "backend",
    title: "Backend & Data",
    description:
      "Practical application architecture and dependable typed data flows.",
    technologies: ["Node.js", "PostgreSQL", "Prisma", "GraphQL"],
  },
  {
    slug: "workflow",
    title: "Workflow",
    description: "Tools used to design, test, and ship reliably.",
    technologies: ["Git", "Figma", "Playwright", "Vercel"],
  },
];

export const seedHobbies = [
  {
    slug: "cycling",
    title: "Cycling",
    description:
      "Early rides and quiet roads—a useful counterweight to time spent building for screens.",
    imageKey: "cycling",
  },
  {
    slug: "photography",
    title: "Photography",
    description:
      "Collecting light, geometry, and small details that often find their way back into my design work.",
    imageKey: "photography",
  },
  {
    slug: "music",
    title: "Music",
    description:
      "Vinyl, electronic textures, and carefully sequenced playlists for long stretches of focused work.",
    imageKey: "music",
  },
];
