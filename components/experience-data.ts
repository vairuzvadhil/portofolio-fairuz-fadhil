export type ExperienceItem = {
  company: string;
  role: string;
  /** Right-hand label in the Figma list: "Now", "2026", "2024". */
  when: string;
  /** Figma About marks the ongoing role with a red "Now" label. */
  current?: boolean;
  /** Long-form history, kept as the content source for future case studies. */
  summary?: string;
  points?: string[];
};

/* Order and labels follow Figma "About" (436:1144), Frame 34. */
export const experience: ExperienceItem[] = [
  {
    company: "Metra-Net (Telkom Group)",
    role: "UI/UX Designer Freelance",
    when: "Now",
    current: true,
    summary:
      "As a business unit providing digital product distribution services, Cazbox must revamp “Cazbond” app to remain relevant to customer needs.",
    points: [
      "Conducted qualitative interviews with 5 users to evaluate transaction and usability challenges in the Cazbond app.",
      "Identified 3 recurring usability and trust-related themes including authentication friction, transaction confirmation gaps, and unclear salary deduction visibility, that shaped redesign priorities for the Cazbond revamp.",
      "Delivered research reports and design recommendations to Product Manager and Business Development teams, supporting strategic decisions for the app redesign roadmap.",
    ],
  },
  {
    company: "PT Artifisial Generatif Indonesia (AGIA)",
    role: "Product Designer",
    when: "2026",
  },
  {
    company: "Hukumonline.com",
    role: "Product Designer Intern",
    when: "2026",
    summary:
      "As a regulatory-technology, Hukomonline continuously develops digital solutions to improve accessibility and reliability of legal information for professionals and businesses.",
    points: [
      "Documented 5+ design system components with clear usage guidelines and interaction rules, reducing UI duplication and providing structured references for developers.",
      "Audited existing UI components and established a structured Figma variable system, creating a scalable foundation that improved design consistency and streamlined collaboration between design and engineering teams.",
      "Designed and implemented Design Tokens to support AI-powered product development, improving design consistency, streamlining handoff processes, and enabling faster product delivery.",
      "Developed 3 article design alternatives to improve readability and content scannability based on user behavior insights.",
    ],
  },
  {
    company: "Metra-Net (Telkom Group)",
    role: "UI/UX Designer Intern",
    when: "2024",
    summary:
      "As a Telkom Group company engaged in digital transformation, dashboard development is needed to improve the efficiency of business processes.",
    points: [
      "Designed 17+ dashboard pages for the Cazbox Supply system, translating business requirements into intuitive data visualization interfaces to support operational decision-making.",
      "Created 30+ reusable UI components in Figma to improve design consistency and scalability across the dashboard ecosystem.",
      "Developed interactive prototypes to validate flows and usability before development, reducing misalignment between design and engineering teams.",
      "Collaborated closely with Product Manager, Product Owner, and Developers to balance user needs and business constraints in feature implementation.",
    ],
  },
];