/**
 * Homepage copy. Kept out of JSX so editing words never touches markup —
 * an E2 acceptance requirement.
 */

/* A collage plate: an optional index label, a 4px gap, then the image.
   `index` is null for the handmade note, which carries no number. */
export type HeroPhoto = {
  id: "a" | "b" | "c" | "d" | "e" | "note";
  index: string | null;
  src: string;
  width: number;
  height: number;
  sizes: string;
};

export const homeContent = {
  hero: {
    eyebrow: "Fairuz Fadhil",
    headlineLines: [
      "Designing products with curiosity.",
      "Building solutions with empathy.",
    ],
    cta: { label: "View selected works", href: "/works" },
    /* Scattered collage. The plates reveal in this order on scroll, so the
       numbered ones run 01 → 05 and the note lands last. */
    photos: [
      {
        id: "a",
        index: "01",
        src: "/asset/hero-01.png",
        width: 366,
        height: 244,
        sizes: "(max-width: 767px) 34vw, 183px",
      },
      {
        id: "b",
        index: "02",
        src: "/asset/hero-02.png",
        width: 292,
        height: 292,
        sizes: "(max-width: 767px) 27vw, 146px",
      },
      {
        id: "c",
        index: "03",
        src: "/asset/hero-03.png",
        width: 240,
        height: 279,
        sizes: "(max-width: 767px) 15vw, 80px",
      },
      {
        id: "d",
        index: "04",
        src: "/asset/hero-04.png",
        width: 370,
        height: 494,
        sizes: "(max-width: 767px) 34vw, 185px",
      },
      {
        id: "e",
        index: "05",
        src: "/asset/hero-05.png",
        width: 370,
        height: 247,
        sizes: "(max-width: 767px) 34vw, 185px",
      },
      {
        id: "note",
        index: null,
        src: "/asset/hero-notes.png",
        width: 278,
        height: 278,
        sizes: "(max-width: 767px) 26vw, 139px",
      },
    ],
  },
  about: {
    lead:
      "Product Designer who believes meaningful products begin with curiosity, before searching for answers in the data.",
    body: "With 2 years of experience across B2B SaaS, eCommerce, and content-driven products. Currently designing enterprise products at Metra-Net (Telkom Group). Previously contributed to building AI-ready Design Systems at Hukomonline.",
    cta: { label: "More About Me", href: "/about" },
    portrait: {
      src: "/asset/beranda-fotoprofile.png",
      sizes: "203px",
    },
  },
  worksTitle: "Selected Works",
} as const;
