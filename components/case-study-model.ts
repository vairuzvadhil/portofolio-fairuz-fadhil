/**
 * Case study and project model — the shapes every content tree is written
 * against.
 *
 * This module holds types only; the content itself lives in the per-project
 * modules (`case-study-dsai.ts`, `case-study-cazbox.ts`) and the catalogue in
 * `works-data.ts`. Nothing here imports a content module, so the dependency
 * runs one way: catalogue → content → model.
 */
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

export const CS_FULL_SIZES =
  "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 92vw, 997px";
export const CS_PAIR_SIZES =
  "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 44vw, 489px";
export const CS_STILL_SIZES =
  "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 46vw, 437px";

export type CaseStudyMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  sizes?: string;
  /** Panel the asset is framed in, when it differs from the asset itself. */
  panel?: [number, number];
  /** Where the asset sits inside its panel, as percentages of the panel — the
      Figma geometry for the overview previews. Left/top/width/height, so an
      asset flush to the top (top 0) or the right/bottom corner lands exactly
      as drawn instead of being centred. */
  box?: { left: number; top: number; width: number; height: number };
  /** Framing surface behind a still. Figma: DESIGN.md on neutral-01, the token
      JSON on neutral-11 (Frame 165). Panels without one keep the shared
      neutral-01 media surface. */
  surface?: "neutral-01" | "neutral-11";
};

/** One component of the DSAI hero collage. Positions live in the route sheet. */
export type CaseStudyHeroPart = {
  /** Suffix of the position class, e.g. "label" → .cs-hero__part--label. */
  slot: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
};

/** A metadata value; a name with a `role` gets an underline + hover tooltip. */
export type MetaValue = string | { text: string; role: string };

export type CaseStudyVideo = {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudyBlock =
  | {
      kind: "copy";
      /** Plain strings, or a paragraph with its own variant when one paragraph
          in a set is emphasised (Figma sets the DSAI conclusion SemiBold). */
      items: (string | { text: string; variant?: "strong" })[];
      variant?: "tight" | "strong";
    }
  | { kind: "roles"; items: { label: string; text: string }[] }
  | { kind: "subheading"; text: string }
  | { kind: "shot"; media: CaseStudyMedia }
  | { kind: "video"; video: CaseStudyVideo }
  | { kind: "note"; text: string }
  | {
      kind: "cards";
      variant: "evidence" | "plain";
      items: { title: string; body: string }[];
    }
  | { kind: "pullquote"; text: string; wide?: boolean }
  | { kind: "question"; lede?: string; text: string; variant?: "hmw" }
  | {
      kind: "testimonials";
      items: { role: string; paragraphs: string[]; tone: "merchant" | "operations" | "reviewer" }[];
    }
  | { kind: "flow"; video: CaseStudyVideo }
  | { kind: "overview"; pair: CaseStudyMedia[]; chart: CaseStudyMedia }
  | { kind: "landscape"; media: CaseStudyMedia }
  | {
      kind: "goals";
      items: { title: string; role: string; name: string; media: CaseStudyMedia }[];
    }
  | { kind: "gallery"; steps: { full: CaseStudyMedia; pair: CaseStudyMedia[] }[] }
  | { kind: "stills"; items: CaseStudyMedia[] }
  | {
      kind: "panels";
      items: {
        label: string;
        description: string;
        video?: CaseStudyVideo;
        /** "overhang" insets a still on the panel surface (Figma Frame 161). */
        variant?: "overhang";
        image?: CaseStudyMedia;
      }[];
    }
  | { kind: "points"; heading?: string; items: string[] };

export type CaseStudySection = {
  id: string;
  /** TOC label; also rendered as the section eyebrow unless hidden. */
  label: string;
  heading: string;
  headingVariant?: "lead" | "sr";
  labelHidden?: boolean;
  variant?: "solution";
  blocks: CaseStudyBlock[];
};

export type CaseStudy = {
  /**
   * Either a single hero image, or — for DSAI — a collage of parts that
   * animate into place. The parts carry their own assets; positions live in
   * the route sheet.
   */
  hero:
    | (CaseStudyMedia & { variant?: "dsai" })
    | { variant: "dsai"; alt: string; parts: CaseStudyHeroPart[] };
  eyebrow: string;
  title: string;
  summary: string;
  meta: { label: string; values: MetaValue[] }[];
  stat?: { label: string; value: string; caption: string };
  /** Blocks between the intro header and the first section. */
  intro?: CaseStudyBlock[];
  sections: CaseStudySection[];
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
  /** The full case study. A project without one renders no detail route. */
  caseStudy?: CaseStudy;
  seo?: { title: string; description: string };
  hasCaseStudy?: boolean;
  /** No public case study yet — Figma shows a lock instead of a stat block. */
  locked?: boolean;
};
