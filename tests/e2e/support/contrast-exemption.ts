import type { AxeResults, NodeResult, Result } from "axe-core";
import type { Page } from "@playwright/test";

/* Elements that keep a colour below the WCAG AA threshold on purpose.
 *
 * The whole case-study TOC matches Figma verbatim, at the owner's request:
 * its caption is Neutral06/Neutral07 and its links Neutral08 (#8a8a8a), which
 * measure 1.96–3.45:1 on white. Every other label on the page stays on
 * `--color-text-secondary` (#6d6d6d, 5.17:1).
 *
 * The exception is scoped to the nodes, not to the rule: `color-contrast` stays
 * enabled for the whole page, and any other element that fails still fails the
 * scan. Only a `color-contrast` violation whose element is listed here is
 * dropped. */
const EXEMPTED_SELECTORS = [".cs-toc__label", ".cs-toc__list a"];

async function isExempted(page: Page, node: NodeResult): Promise<boolean> {
  const targets = node.target.filter(
    (target): target is string => typeof target === "string",
  );

  if (targets.length === 0) {
    return false;
  }

  return page.evaluate(
    ({ targets, selectors }) =>
      targets.some((target) => {
        const element = document.querySelector(target);

        if (element === null) {
          return false;
        }

        /* axe reports the element that holds the text, which for a TOC row is
           the inner span, not the anchor — so match the node or any ancestor. */
        return selectors.some((selector) => element.closest(selector) !== null);
      }),
    { targets, selectors: EXEMPTED_SELECTORS },
  );
}

/**
 * Drops only the violations that are both (a) the `color-contrast` rule and
 * (b) an element listed in `EXEMPTED_SELECTORS`. Every other violation is
 * returned untouched, so the caller still fails on a real regression.
 */
export async function filterExemptedViolations(
  page: Page,
  results: AxeResults,
): Promise<Result[]> {
  const kept: Result[] = [];

  for (const violation of results.violations) {
    if (violation.id !== "color-contrast") {
      kept.push(violation);
      continue;
    }

    const nodes = [];

    for (const node of violation.nodes) {
      if (!(await isExempted(page, node))) {
        nodes.push(node);
      }
    }

    if (nodes.length > 0) {
      kept.push({ ...violation, nodes });
    }
  }

  return kept;
}
