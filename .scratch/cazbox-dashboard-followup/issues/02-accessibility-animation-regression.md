# 02 — Accessibility animation regression

Status: resolved
Type: task
Date: 2026-11-25

## Question / task

Tes `a11y.spec.ts` gagal pada `/works/cazbox-supply-management` dengan
pelanggaran `heading-order` meskipun urutan heading di DOM terlihat benar
(`H1 → H2 → H3`).

## Answer

Akar masalah bukan urutan heading, melainkan `autoAlpha` pada animasi reveal.

`components/scroll-motion.tsx` menjalankan `gsap.from(content, { autoAlpha: 0 })`
pada `.cs-heading`. GSAP menerjemahkan `autoAlpha` menjadi
`opacity: 0` **plus** `visibility: hidden`. Akibatnya semua `H2` berada di luar
accessibility tree sampai trigger scroll menyala, sehingga axe membaca `H1`
langsung diikuti `H3` pada `.cs-evidence__title`.

Perbaikan:

- Ganti `autoAlpha: 0` menjadi `opacity: 0`, sehingga node tetap berada di
  accessibility tree.
- Perbaiki selector usang `.cs-cards` dan `.cs-media` menjadi `.cs-evidence` dan
  `.cs-shot__media` agar animasi tetap mengenai elemen yang sekarang ada.

Verifikasi: `npx playwright test` → 26 lulus pada desktop dan mobile, termasuk
scan axe untuk `/works/cazbox-supply-management`.

## Comments

- 2026-11-25 — Catatan: `color-contrast` memang dikecualikan di
  `a11y.spec.ts`. Kontras teks sekunder belum menjadi gate.
