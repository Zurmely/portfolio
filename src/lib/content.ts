export const site = {
  title: "Gabriel Zurmely — Designer",
  description:
    "Gabriel Zurmely — designer based in Belo Horizonte, Brazil. Education, experience and selected work.",
  name: "Gabriel Zurmely",
  firstName: "Gabriel",
  lastName: "Zurmely",
  tagline: "Designer, 23 years old. Belo Horizonte, Brazil.",
  status: "Designer at Inter&Co · Belo Horizonte, Brazil",
  github: "https://github.com/Zurmely",
  githubLabel: "GitHub",
} as const;

export const work = [
  {
    index: "01",
    title: "Canvas Design",
    tagline: "Build standalone visual pages that can be easily shared",
    description:
      "AI Skill that helps non-experts create visual representations of their ideas, cheap and quickly.",
    cta: "Install the skill",
    href: "https://canvas.zurmely.com/",
    preview: "canvas",
  },
  {
    index: "02",
    title: "Zinc",
    tagline: "Save text for later",
    description:
      "Double tap shift and capture rich content from anywhere. Save it for later as an easy-to-use markdown file.",
    cta: "Check the source",
    href: "https://github.com/Zurmely/zinc",
    preview: "zinc",
  },
  {
    index: "03",
    title: "Design Ethics",
    tagline: "Exploring deceptive patterns in betting/casino websites",
    description:
      "Website developed and designed for my bachelor's thesis, rated 100 by the jury.",
    cta: "Read the work",
    href: "https://tcc.zurmely.com/",
    preview: "ethics",
  },
  {
    index: "04",
    title: "Z-UI",
    tagline: "A semantic design system for accessible interfaces",
    description:
      "Foundations, components, elements and patterns for accessible interfaces. Everything comes with ready to use AI documentation.",
    cta: "Start using it",
    href: "https://ui.zurmely.com/",
    preview: "zui",
  },
] as const;

export type WorkPreview = (typeof work)[number]["preview"];

export const experience = [
  {
    dates: "August 2025 — Present",
    current: true,
    role: "Designer",
    company: "Inter&Co",
    companyHref: "https://www.inter.co/",
    note: "(formerly Banco Inter)",
    bullets: [
      "Designed a new Login flow",
      "Worked to improve the password recovery process",
      "Created an in-person customer support @ Inter's HQ",
      "AI internal tooling: systems, workflows, plugins, etc.",
    ],
  },
  {
    dates: "April 2024 — August 2025",
    current: false,
    role: "Design Intern",
    company: "Inter&Co",
    companyHref: "https://www.inter.co/",
    note: "(formerly Banco Inter)",
    bullets: [
      "Designed a new homepage and components for the app",
      "Helped create gamified journeys",
      "Designed features for Inter's loyalty program",
      "Worked on new social features",
    ],
  },
  {
    dates: "October 2021 — April 2024",
    current: false,
    role: "Designer",
    company: "Freelance",
    bullets: [
      "Designed and developed websites, mobile apps, and digital products for clients",
      "Svelte, Vue, React",
      "WordPress, Discourse, XenForo, Invision Power Board, Shopify",
    ],
  },
  {
    dates: "October 2021 — November 2024",
    current: false,
    role: "Entrepreneur",
    company: "Gaming",
    bullets: [
      "Started a gaming community that grew to 4000+ members",
      "Turned it into a profitable business, selling products to the community",
      "ARR of R$ 240.000,00+",
    ],
  },
] as const;

export const education = {
  degree: "Bachelor of Arts in Design",
  school: "Universidade Federal de Minas Gerais",
  href: "https://www.ufmg.br/",
} as const;
