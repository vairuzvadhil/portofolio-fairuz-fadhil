/**
 * About page copy. Kept out of JSX so editing the biography never touches
 * markup — an E5 acceptance requirement.
 *
 * Paragraphs are runs so the semibold emphasis from Figma survives: a run
 * without `strong` renders regular, a run with it renders semibold.
 */
export type TextRun = { text: string; strong?: boolean };

export type AboutParagraph = TextRun[];

export const aboutContent = {
  heading:
    "Curiosity has always been my starting point as a Product Designer, driving me to explore how technology and AI can shape better digital experiences.",
  paragraphs: [
    [
      {
        text: "I often find myself wondering why someone behaves in a certain way, what influences their decisions, and how technology can better support those moments. That curiosity eventually led me to product design, ",
      },
      {
        text: "a field where asking the right questions is just as important as designing the right interface.",
        strong: true,
      },
    ],
    [
      { text: "I try to understand the " },
      {
        text: "people, systems, process business and constraints",
        strong: true,
      },
      {
        text: " behind the problem. Research, collaboration, and experimentation help me shape solutions that are ",
      },
      {
        text: "useful for users while supporting business goals.",
        strong: true,
      },
    ],
    [
      { text: "Over the past " },
      { text: "two years,", strong: true },
      { text: " I’ve designed products across " },
      {
        text: "B2B SaaS, eCommerce, and content-driven platforms.",
        strong: true,
      },
      { text: " Today, I work as a " },
      {
        text: "Product Designer at Metra-Net (Telkom Group),",
        strong: true,
      },
      {
        text: " designing enterprise and public service products that simplify complex operational workflows. Previously, I helped build ",
      },
      { text: "AI-ready Design Systems at Hukumonline", strong: true },
      { text: " by creating " },
      { text: "Design Tokens", strong: true },
      {
        text: " that enabled a more scalable product development process.",
      },
    ],
  ] satisfies AboutParagraph[],
  portrait: {
    src: "/asset/about-fotoprofile.png",
    alt: "Fairuz Fadhil having coffee at a cafe",
    sizes: "(max-width: 767px) 203px, 285px",
  },
  cvCta: { label: "Request full CV", href: "mailto:fairuz1234fadhil@gmail.com" },
  experienceTitle: "Experience",
} as const;
