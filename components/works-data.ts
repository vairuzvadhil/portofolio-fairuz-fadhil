/**
 * Project catalogue.
 *
 * The catalogue is the single source for the work index, the home page and
 * both case-study routes. Case study content lives in `case-study-dsai.ts`
 * and `case-study-cazbox.ts`; the shapes they are written against live in
 * `case-study-model.ts`.
 */
import { cazboxCaseStudy } from "@/components/case-study-cazbox";
import { dsaiCaseStudy } from "@/components/case-study-dsai";
import type { Project } from "@/components/case-study-model";

const projectCatalog: Project[] = [
  {
    slug: "hukomonline-dsai",
    order: 1,
    featured: true,
    client: "Hukomonline.com",
    projectName: "DSAI",
    cardTitle:
      "Turning a Design System into Something AI Could Understand",
    hasCaseStudy: true,
    caseStudy: dsaiCaseStudy,
    stats: [
      {
        value: "85%",
        caption: "Implemented across reusable components.",
      },
    ],
    media: {
      kind: "illustration",
      src: "/asset/works-dsai.png",
      alt: "Component sampler from the Hukomonline design system — label, buttons, chip, tooltip, and search field",
      width: 852,
      height: 557,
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
    caseStudy: cazboxCaseStudy,
    stats: [
      {
        value: "+45%",
        caption: "Estimated time savings",
      },
    ],
    media: {
      kind: "dashboard",
      src: "/asset/works-dashboard.png",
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
      src: "/asset/works-bkkbn.png",
      alt: "Cazbox mobile app — welcome screen with digital balance and programme shortcuts",
      width: 570,
      height: 723,
      sizes: "(max-width: 767px) 41vw, 284px",
    },
    locked: true,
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

export function getProject(slug: string): Project {
  const project = projectCatalog.find((entry) => entry.slug === slug);

  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }

  return project;
}

const withCaseStudy = projects.filter((project) => project.caseStudy);

/** Next published case study in `order`, wrapping at the end of the list. */
export function getNextCaseStudy(slug: string): Project {
  const index = withCaseStudy.findIndex((project) => project.slug === slug);
  const next = withCaseStudy[(index + 1) % withCaseStudy.length];

  if (index === -1 || !next) {
    throw new Error(`No next case study for ${slug}`);
  }

  return next;
}
