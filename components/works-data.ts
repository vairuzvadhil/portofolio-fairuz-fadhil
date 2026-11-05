export type ProjectMedia = {
  kind: "illustration" | "dashboard" | "phone";
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
};

export type ProjectStat = {
  value: string;
  caption: string;
};

export type CaseStudySection =
  | {
      kind: "copy";
      heading: string;
      paragraphs: string[];
      bullets?: string[];
    }
  | {
      kind: "media";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | {
      kind: "metrics";
      items: { value: string; label: string }[];
    };

export type Project = {
  slug: string;
  order: number;
  featured: boolean;
  client: string;
  projectName: string;
  cardTitle: string;
  media: ProjectMedia;
  caseStudyTitle?: string;
  summary?: string;
  year?: string;
  role?: string;
  duration?: string;
  team?: string;
  stats?: ProjectStat[];
  sections?: CaseStudySection[];
  seo?: { title: string; description: string };
  hasCaseStudy?: boolean;
};

const projectCatalog: Project[] = [
  {
    slug: "hukomonline-dsai",
    order: 1,
    featured: true,
    client: "Hukomonline.com",
    projectName: "DSAI",
    cardTitle:
      "Turning a Design System into Something AI Could Understand",
    stats: [
      {
        value: "85%",
        caption: "Implemented across reusable components.",
      },
    ],
    media: {
      kind: "illustration",
      src: "/asset/illustration.png",
      alt: "Component sampler from the Hukomonline design system — label, buttons, chip, tooltip, and search field",
      width: 1278,
      height: 836,
      sizes: "(max-width: 767px) 62vw, 427px",
    },
  },
  {
    slug: "cazbox-supply-management",
    order: 2,
    featured: true,
    client: "Cazbox Supply Management",
    projectName: "Dashboard",
    cardTitle: "Solving Operational Friction Across Three Different Teams",
    hasCaseStudy: true,
    stats: [
      {
        value: "+45%",
        caption: "Estimated time savings",
      },
    ],
    media: {
      kind: "dashboard",
      src: "/asset/cazbox-dashboard.png",
      alt: "Cazbox dashboard — digital balance overview with monthly transaction chart",
      width: 1513,
      height: 1078,
      sizes: "(max-width: 767px) 73vw, 504px",
    },
  },
  {
    slug: "bkkbn-mobile-apps",
    order: 3,
    featured: true,
    client: "Cazbox White-Label",
    projectName: "BKKBN Mobile Apps",
    cardTitle:
      "How a Web-Based Stunting Reporting System Was Reimagined for Mobile Users?",
    media: {
      kind: "phone",
      src: "/asset/cazbox-mobile.png",
      alt: "Cazbox mobile app — welcome screen with digital balance and programme shortcuts",
      width: 855,
      height: 1084,
      sizes: "(max-width: 767px) 41vw, 284px",
    },
  },
];

const slugs = new Set<string>();

for (const project of projectCatalog) {
  if (slugs.has(project.slug)) {
    throw new Error(`Duplicate project slug: ${project.slug}`);
  }
  slugs.add(project.slug);
}

export const projects = [...projectCatalog].sort(
  (a, b) => a.order - b.order,
);
