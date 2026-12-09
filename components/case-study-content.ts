/**
 * Case study chrome copy. Kept out of JSX so the labels that frame a case
 * study are edited in one place, not spread across the renderer.
 *
 * These are the strings the renderer owns rather than the model: the project
 * catalogue (`works-data.ts`) carries the per-project content, while the
 * surrounding furniture — what the next-project link calls itself, what the
 * mobile table of contents calls itself when nothing is active yet — belongs
 * to the shell.
 */
export const caseStudyContent = {
  next: {
    label: "Next Work:",
  },
  toc: {
    fallbackLabel: "Table of contents",
  },
} as const;
