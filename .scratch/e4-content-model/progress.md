# E4 — konten studi kasus dari katalog proyek

Status: done
Last updated: 2026-11-27

## Tujuan

Memenuhi kriteria E4 di `docs/prd.md`:

- "Seluruh konten berasal dari model proyek; tidak ada section yang ditulis ulang per halaman."
- "Section studi kasus memakai renderer varian bertipe."
- "Studi kasus dan sitemap membaca katalog yang sama."

## Rencana

1. `components/case-study-sections.tsx` — renderer blok bertipe (server component).
2. `components/works-data.ts` — tipe `CaseStudy` + `blocks` + `sections` per proyek.
3. DSAI: konten `components/dsai-content.ts` dipindah ke katalog, halaman memakai renderer.
4. Cazbox: konten hard-coded dipindah ke katalog, halaman memakai renderer.
5. Hapus `components/dsai-content.ts` setelah tidak ada importer.
6. Quality gate: typecheck, lint, build, e2e.
7. Verifikasi Figma via ego lite (viewport 1440) untuk kedua halaman.

## Log

- 2026-11-27 — **Spec regresi baru** `tests/e2e/case-study-model.spec.ts` (4 kasus
  × 2 project): rantai Next Work bolak-balik dari `order`, urutan section
  sama dengan model, blok opsional tidak dirender sebagai shell kosong,
  metrik dampak dari data. Suite naik 78 → **86 lulus**.
- 2026-11-27 — **Verifikasi Figma via ego lite (1440, CDP override) selesai.**
  Cazbox section `2879 / 4152 / 5546 / 8103 / 9382` — identik dengan baseline
  Figma yang tercatat di `CHANGELOG.md`. DSAI `1562 … 16849`, jarak antar
  section 352 dan 161 setelah intro sesuai frame `674:857`. TOC x=126 (177),
  konten x=323 (997), hero 653 — sama di kedua route. Sweep 768/834/1024/1099/
  1100/1200/1280/1366/1920: tidak ada overflow; mobile 390 bersih.
- 2026-11-27 — **Langkah 1–5 selesai.** Model konten pindah ke katalog:
  - `components/works-data.ts`: tipe `CaseStudy`, `CaseStudySection`, dan
    `CaseStudyBlock` (16 varian: copy, roles, subheading, shot, video, note,
    cards, pullquote, question, testimonials, flow, overview, landscape,
    goals, gallery, stills, panels, points) + `getNextCaseStudy()`.
  - `components/case-study-page.tsx`: satu renderer bertipe untuk semua blok.
  - `components/dsai-content.ts` **dihapus**; konten kini di katalog.
  - Kedua `page.tsx` jadi 18 baris: metadata + `<CaseStudyPage slug=… />`.
  - Rantai Next Work diturunkan dari `order`, bukan slug hard-coded.
- 2026-11-27 — Gate hijau: `lint` bersih, `typecheck` bersih, `build` sukses
  (6 route statis), `test:e2e` **78 lulus** (39 kasus × desktop + mobile).
- 2026-11-27 — Sesi lanjut. Figma MCP dicek ulang: `figma_get_status`
  (probe 14ms) + `figma_list_open_files` → file `PORTOOO`
  (`6HxjGliGwwJa4Juiwobg3z`), bridge WebSocket port 9224. Kedua frame studi
  kasus resolve: `Study Case - DSAI` (`674:857`, 1440×19352) dan
  `Study Case - Dashboard` (`436:1339`, 1440×16549). Keduanya memakai layout
  identik: TOC `126`/177, konten `323`/997 (Cazbox 998), hero 653.
  `docs/prd.md:178` menegaskan konten DSAI belum digabung ke katalog; ini
  pekerjaan yang dilanjutkan.
- 2026-11-27 — Mulai implementasi: tipe blok bertipe + katalog konten di
  `works-data.ts`, renderer `case-study-page.tsx`, kedua halaman jadi tipis.
- 2026-11-26 — Inventaris selesai dibaca: `works-data.ts`, `dsai-content.ts`,
  kedua `page.tsx`, `case-study.css` bersama, CSS per route, `case-study-next.tsx`,
  `work-row.tsx`, `testimonial-deck.tsx`, `tests/e2e/case-study.spec.ts`,
  `tests/e2e/dsai-case-study.spec.ts`, `.scratch/cazbox-dashboard-followup/`.

- 2026-12-03 — **Tiga bug navbar (menu button) diperbaiki.** (1) Logo + tombol
  Close hilang saat menu dibuka ulang: timeline close menutup
  `.menu-overlay__top` dengan `autoAlpha: 0`, menyisakan inline
  `visibility: hidden` yang tak dibersihkan timeline open (hanya `opacity`).
  Timeline close kini `opacity: 0` saja — `autoAlpha: 0` pada overlay sudah
  menyembunyikan seluruh tree. (2) Warna tombol salah setelah memilih menu /
  ganti rute: efek surface header hanya bergantung `[isCaseStudy]`, jadi
  `/` → `/works` → `/about` (sejenis, non-case-study) tidak memicu
  `syncSurface()` — label putih tertinggal di halaman terang sampai ada scroll.
  Kini efek jalan saat `pathname` berubah, plus satu `MutationObserver`
  (`childList` + `subtree` pada `document.body`, seumur komponen) menyinkron
  ulang saat Next menukar isi di `.page-stack` (race `pathname` mendahului DOM;
  hanya muncul di build produksi, bukan `next dev`). (3) Warna tombol salah
  setelah tutup menu: saat menu terbuka halaman ditandai `inert` dan ditutup
  overlay, `elementsFromPoint` jatuh ke `<body>` putih sehingga surface hero
  terang jadi salah (mis. `resize`/URL bar bergerak saat terbuka). Probe kini
  menahan bacaan (`menuOpenRef`) selama menu terbuka dan menyinkron ulang pada
  `site:menu-close`; `site-menu` melepas `inert` **sebelum** mengumumkan close.
  Tes baru di `navigation.spec.ts`. Gate: `lint`/`typecheck`/`build` bersih,
  `test:e2e` **175 lulus** (17 skip).

## Fakta yang sudah pasti

- Konten studi kasus hanya dipakai server component; `works-data` tidak masuk
  bundle client (`"use client"` hanya di scroll-motion, site-header,
  testimonial-deck, case-study-toc, site-menu).
- Test DSAI mengharapkan 11 section, 10 video, 3 panel AI-Ready, next work → Cazbox.
- Test Cazbox mengharapkan 4 goal, 4 step galeri, 12 shot, 7 caption pair,
  next work → DSAI.