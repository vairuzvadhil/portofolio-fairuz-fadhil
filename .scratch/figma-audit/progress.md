# Figma fidelity audit — DSAI (674:857) + Dashboard/Cazbox (436:1339)

Status: done — all gates green, all 16 sections at their Figma offsets
Started: 2026-11-27

## Request

> cek keseleruhan terutama pada study case DSAI dan Dashboard apakah sesuai design
> layout dan assetnya yang acuannya dari figma. jika ditemukan tidak sesuai maka
> perbaiki agar sesuai.
>
> untuk button menu, kembalikan seperti awal yang dimana ketika berada di
> background putih / melewati hero berubah menjadi hitam

## 1. Header menu button — restored (verified with ego lite @1440)

Regression source: `components/site-header.tsx` had been rewritten to a static
route check (`pathname === "/" ? "dark" : ...`), so the button stayed white
forever on case studies and became invisible over the white article.

Restored: the header samples the hero surface on every scroll frame
(`readSurface()` — hero bottom vs header height, then background luminance),
and flips `data-surface` between three states measured in Figma itself:

| Figma frame | Button stroke | Label |
| --- | --- | --- |
| Beranda hero (dark) | `#4f4f4f` neutral-10 | `#ffffff` |
| DSAI / Dashboard hero (gradient) | `#dcdcdc` neutral-04 | `#ffffff` |
| white surface | `#dcdcdc` neutral-04 | `#323232` neutral-11 |

Measured result:

| Route | top | past hero |
| --- | --- | --- |
| `/` | dark (neutral-10 / white) | light (neutral-04 / neutral-11) |
| `/works/hukomonline-dsai` | dark-soft (neutral-04 / white) | light |
| `/works/cazbox-supply-management` | dark-soft | light |
| `/works`, `/about` | light | light |

## 2. DSAI layout — 11/11 sections aligned to Figma

Every section now sits at dy 0 against its Figma frame top (was up to -92px).

Defects found and fixed:

1. **Section rhythm started 18px early.** `.cs-stat` was 792 wide, so
   "across reusable components." set on one line (106 tall). Figma Frame 27 is
   163 wide and wraps to two lines (124 tall, ending y1419). Added a
   `--cs-stat-width: 163px` hook, set in the DSAI route CSS.
2. **Video/paragraph order wrong in four sections.** Figma interleaves the
   recording between two paragraphs; the catalog grouped both paragraphs first:
   - project-origin: body → video (336) → body (900)
   - the-contextual-gap: body → video → body
   - the-key-insight: body → video → body
   - context-documentation: heading → video (204) → body (681) → stills → note
   Reordered the blocks in `works-data.ts` (the model, not the renderer).
3. **Key Learnings order.** Figma: "Looking back…" → impact list → closing
   "A well-structured Design System…" paragraph. The catalog had both
   paragraphs first. Reordered; subhead copy is "In this project, I made an
   impact:" (Figma), not "…impact on:".
4. **Key Learnings list geometry.** Figma Frame 164 is 792 wide at the prose
   inset (was full 997 at x323), rows 36/36 SemiBold with 24px padding around
   each hairline (block 231 tall, was 156). Subhead is 20/32 **Regular**
   (was SemiBold via `cs-body--strong`).
5. **Context Documentation heading was truncated** — the second sentence
   ("While AI could read the token values, it still needed additional context
   about usage rules, hierarchy, and how each token should be applied across
   components.") was missing, so the heading was 64 tall instead of 128.
6. **`.cs-panel` had no margin reset** and is a `<figure>`, so the UA default
   `margin: 1em 40px` inset the panels to x363/917 wide. Now `margin: 0`.
7. **`.cs-question p` kept the UA default block margin**, adding 32px inside
   the "This led me to question" frame (280 tall vs Figma 248).
8. **How-Might-We question** sits in a 793 frame with 44px padding above and
   below; the wrapper had only `padding-top`. Now `padding: 44px 0`, and the
   40px gap to the paragraph above.
9. **Challenge cards.** Figma card01: 44px padding, 16/24 Medium title,
   20/32 Medium body, 10px apart. Card 02's 10px drop is a transform in Figma,
   not layout — using `margin-top` grew the grid row and shifted the question.
   Switched to `transform: translateY(10px)`.
10. **Challenge question frame** was 204 tall; Figma Frame 48 is 248 (44px
    above and below). Now `padding: 44px 0`.
11. **Note rhythm.** A note after a paragraph sits 32px below it (body
    rhythm); a note after a shot keeps 40px. Both rules now exist.
12. **AI-Ready panels** start 64px below the heading in Figma (Frame 43 ends
    at 72, Frame 190 starts at 136), not the shared 40px block gap.
13. **Stills framing.** Figma frames a 437x332 window at +44 left / +52 top,
    flush to the panel's right and bottom edges, with `scaleMode: CROP` on a
    wider screenshot. We letterboxed a 874x492 PNG at 393x221. Now the frame
    is a positioned box with `object-fit: cover; object-position: left top`,
    reproducing the same crop.

14. **Panel 2 caption width.** Figma constrains that one caption to 594px so it
    wraps to two lines while its siblings run the full 996. Reproduced with
    `.cs-panel:nth-child(2) .cs-panel__description { max-width: 594px }`,
    which closes the last -24px and puts Key Learnings at its Figma offset.

## 3. Cazbox — already faithful, no changes needed

Section tops all within 2px of Figma, before and after the shared-CSS fixes:

| Section | Figma | DOM |
| --- | --- | --- |
| business-landscape | 2878 | 2879 |
| the-problem | 4151 | 4152 |
| understanding-the-users | 5544 | 5546 |
| setting-design-goals | 8102 | 8103 |
| solution | 9382 | 9382 |

Panels match exactly: 489x448 pair, 997x542 chart, 997x577 landscape,
997x551 flow. Intro 741 / 624 tall, stat 1259 / 106 tall.

Asset parity: Figma has 30 image nodes vs 20 rendered, but the extras are
composite layers the shipped art already contains (status chips, popup crops,
chart insets) — not missing assets.

## Files changed

- `components/site-header.tsx` — scroll/surface probe restored, three states.
- `app/site.css` — navbar button CSS back to its three documented variants.
- `components/works-data.ts` — DSAI summary copy, block order in 5 sections,
  Key Learnings order + subhead copy.
- `app/works/case-study.css` — stat width hook, `.cs-question p` reset,
  HMW padding/gap.
- `app/works/hukomonline-dsai/case-study.css` — stat width, panel margin reset,
  challenge question padding, card typography/transform, note rhythm,
  points geometry, panels gap, stills crop.

## 4. Regression tests added

`tests/e2e/case-study-model.spec.ts` gained three cases so these fixes cannot
silently revert:

- **`case-study sections keep their Figma offsets at 1440`** — asserts every
  section id and its absolute top against the frame offsets above, ±2px, for
  both routes.
- **`study-case media interleaves with copy the way Figma orders it`** — pins
  the `copy → media → copy` order in project-origin / key-insight and the
  `copy → points → copy` order in Key Learnings.
- **`menu button inverts over dark artwork and darkens over white`** — asserts
  `data-surface` and computed colour at the hero and past it, on a case study
  and on `/`, and that a hero-less route is light from first paint.

## 5. Final gate

| Gate | Result |
| --- | --- |
| `lint` | clean |
| `typecheck` | clean |
| `build` | success, 6 static routes |
| `test:e2e` | **92 passed** (was 86; +3 unique cases × desktop + mobile) |

Visual confirmation with ego lite at 1440: Key Learnings order matches Figma,
stills crop to 437x332 flush right/bottom, Menu button white over the hero and
`neutral-11` once the white article scrolls under it.
