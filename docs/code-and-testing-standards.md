# Standar Kode dan Testing

Dokumen ini adalah turunan operasional dari
[`.specify/memory/constitution.md`](../.specify/memory/constitution.md) v1.0.0.
Konstitusi menyatakan prinsip; dokumen ini menyebut cara memeriksanya. Jika
keduanya berbeda, konstitusi menang.

| Field | Nilai |
| --- | --- |
| Versi | 1.0.3 |
| Tanggal | 2026-12-08 |
| Basis | Audit codebase 2026-11-27; daftar utang teknis diaudit ulang 2026-12-04 dan 2026-12-08 |
| Bahasa | Indonesia untuk narasi; istilah teknis dalam bahasa Inggris |

---

## 1. Peta Arsitektur

```text
app/                        route App Router + CSS per route
  layout.tsx                satu-satunya layout; memuat tokens.css lalu site.css
  page.tsx                  /            → Hero, AboutSection, WorksSection
  about/                    /about       → about.css
  works/                    /works       → works.css
    case-study.css          milik renderer studi kasus bersama
    <slug>/case-study.css   override geometri per route + @import sheet bersama
components/                 12 komponen + modul konten
  case-study-model.ts       tipe studi kasus + `CS_*_SIZES` (tanpa impor konten)
  case-study-dsai.ts        konten studi kasus DSAI
  case-study-cazbox.ts      konten studi kasus Cazbox
  works-data.ts             katalog proyek + `getProject`/`getNextCaseStudy`
  *-content.ts              copy beranda/about/404/case-study shell
design system/              tokens.css (sumber kebenaran), tokens.json, design.md
tests/e2e/                  Playwright, 12 spec + support/ (helper bersama)
public/asset/               aset yang disajikan
asset/                      citra sumber Figma, tidak disajikan
docs/                       prd.md, standar ini, docs/agents/
.specify/                   spec-kit: konstitusi, template, skrip
.scratch/                   issue dan spec lokal (lihat docs/agents/issue-tracker.md)
```

**Urutan cascade CSS** — hafalkan, ini penyebab bug yang paling sering:

```text
tokens.css → site.css → app/works/case-study.css → app/works/<slug>/case-study.css
(layout)     (layout)       (route @import)              (isi file route)
```

Pada dev keduanya digabung dalam satu file sehingga urutan di atas berlaku. Di
build produksi **setiap sheet jadi chunk `<link>` sendiri**, jadi urutan
sisipnya ditentukan graph route — bukan urutan import. Konsekuensinya penting:

- Override route yang **seri spesifisitasnya** (0,1,0) dengan rule bersama akan
  **kalah diam-diam** saat chunk bersama disisipkan terakhir. Contoh nyata:
  `.cs-hero__media--dsai` (624px) kalah dari `.cs-hero__media` bersama (895px),
  kolase hero tampil 1,43× kebesaran secara intermiten.
- Karena itu **setiap override route WAJIB di-scope** dengan penanda route
  `.case-study--<slug>` yang dirender `CaseStudyPage` di `<main>` — menang lewat
  spesifisitas, bukan urutan. Contoh: `.case-study--hukomonline-dsai .cs-hero`.
- Jangan mengandalkan "sheet route selalu menang". Itu hanya benar di dev.

---

## 2. Standar Kode

### 2.1 Konten

| Aturan | Periksa dengan |
| --- | --- |
| Copy hanya di modul konten | `grep` string literal di `components/*.tsx` |
| Identitas hanya di `site-config.ts` | cari `@gmail.com`, `https://` di luar `site-config.ts` |
| Rich text sebagai run, bukan HTML | tidak ada `dangerouslySetInnerHTML` |
| Array media di modul konten | tidak ada array `{ src, width, height }` di `.tsx` |

Pola yang benar:

```ts
// components/about-content.ts
export type TextRun = { text: string; strong?: boolean };
export const aboutContent = { /* copy */ } as const;
```

```tsx
// components/about-section.tsx
const { about } = homeContent;   // impor modul, jangan salin string
```

### 2.2 Token

- Nilai desain baru → tambah token di `design system/tokens.css` dulu.
- `#hex`, `rgb()`, `font-size: 13px`, `line-height: 1.6` di `app/**` adalah
  pelanggaran. Satu-satunya pengecualian: artwork/inverted dengan komentar.
- Token komponen yang membungkus semantik bertema wajib di-redeclare di
  `.theme-dark`.

### 2.3 Kepemilikan Style

| Boleh di sheet route | Tidak boleh di sheet route |
| --- | --- |
| Override geometri ber-scope `#<section-id>` atau `.case-study--<slug>` | Rule untuk block yang dipakai route lain |
| Reset padding/offset untuk route itu | Aturan warna, tipografi, atau token baru |
| `@import` sheet bersama | Selector `.cs-*` yang tak di-scope penanda route (kalah urutan chunk) |

### 2.4 Komponen

- Server component sebagai default.
- `"use client"` hanya untuk browser API/state/effect, dengan alasan satu baris
  di header file.
- Satu komponen per file, named export sesuai nama file, kebab-case nama file,
  tanpa barrel `index.ts`, tanpa default export.
- Props: `type` lokal di atas komponen; union literal, bukan `enum`.
- Ikon di server component dari `@phosphor-icons/react/dist/ssr`.

### 2.5 Motion

- Motion spasial di dalam `@media (prefers-reduced-motion: no-preference)`.
- Dilarang: `animation-duration: 0.01ms !important` global.
- Transisi non-motion (opacity, warna, background, border) **tidak** di-guard —
  tetap aktif saat reduced motion. Kalau satu rule memuat keduanya, pecah:
  deklarasikan bagian non-motion di rule dasar, tambahkan properti spasial di
  blok no-preference.
- Dilarang: animasi properti layout (`width`, `height`, `top`, `left`,
  `margin`). Gunakan `opacity` dan `transform`.
- Konten tidak boleh bergantung pada JS untuk terlihat. State awal
  `opacity: 0`/`clip-path` wajib punya jalan keluar.
- Setiap controller wajib membersihkan: listener, rAF, `gsap.context`,
  `matchMedia`, flag `disposed`.

### 2.6 Nama dan Struktur

| Hal | Konvensi |
| --- | --- |
| File komponen | `kebab-case.tsx` |
| File konten | `*-content.ts` / `*-data.ts` |
| CSS route | mengikuti nama folder route |
| Class block studi kasus | `.cs-<block>__<element>` |
| Class state | atribut `data-*` (`data-surface`, `data-stuck`), bukan class `is-*` |

---

## 3. Standar Testing

### 3.1 Bentuk tes

```ts
// Benar: ekspektasi diturunkan dari model
import { aboutContent } from "../../components/about-content";

test("about lists every paragraph from the content model", async ({ page }) => {
  await expect(page.locator(".about-body p")).toHaveCount(
    aboutContent.paragraphs.length,
  );
});
```

```ts
// Salah: string literal yang menduplikasi model
test("about lists three paragraphs", async ({ page }) => {
  await expect(page.locator(".about-body p")).toHaveCount(3);
});
```

### 3.2 Cakupan wajib

| Area | Wajib |
| --- | --- |
| Setiap route di IA PRD | axe scan + cek horizontal overflow |
| Setiap studi kasus | urutan section, jumlah media, `HEAD` aset video |
| Setiap interaksi kustom | keyboard: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc` |
| Setiap perbaikan cacat | tes yang gagal sebelum perbaikan |
| Setiap route beranimasi | satu kasus `emulateMedia({ reducedMotion: "reduce" })` |

### 3.3 Aturan axe

- Rule dilarang dinonaktifkan secara global.
- Menonaktifkan satu rule butuh komentar alasan di dekatnya dan entri PRD.
- Route baru wajib masuk daftar scan.

### 3.4 Geometri

- Assertion geometri menyebut toleransi (`toBeLessThanOrEqual(72)`,
  `±2px`) — jangan samakan persis dengan float.
- Verifikasi visual: 320, 375, 390, 768, 1440.
- Tes mobile-only di-skip di project desktop lewat
  `test.skip(({ viewport }) => viewport.width > 767)`, bukan dengan
  menghapus tes.

### 3.5 Helper bersama

Assertion yang dipakai lebih dari satu spec tinggal di
`tests/e2e/support/`. Yang tersedia sekarang: `geometry.ts` —
`expectNoHorizontalOverflow(page)` (toleransi 1 px) dan
`measureHorizontalOverflow(page)` untuk tes yang juga butuh angkanya. Jangan
menyalin blok `scrollWidth <= clientWidth` ke spec baru; impor helper-nya.

---

## 4. Alur Kerja

```bash
npm run lint        # 1
npm run typecheck   # 2
npm run build       # 3
npm run test:e2e    # 4
```

Urutan itu wajib. Gate yang gagal diperbaiki, bukan dilewati.

Untuk perubahan ber-scope fitur, alur spec-driven:

```text
$speckit-specify → $speckit-clarify → $speckit-plan
→ $speckit-tasks → $speckit-analyze → $speckit-implement
```

Konstitusi dibaca otomatis oleh command tersebut; jangan menyalin ulang isinya
ke dalam spec.

---

## 5. Utang Teknis yang Sudah Diketahui

Dicatat agar tidak dianggap temuan baru. Masing-masing adalah pelanggaran
terhadap prinsip di konstitusi. Butir yang sudah lunas tetap dipertahankan
dengan tanda `Lunas` supaya riwayatnya terbaca, bukan dihapus.

Tabel ini diaudit ulang **4 Desember 2026** dan **8 Desember 2026**. Nomor tidak pernah dipakai ulang
(agar rujukan lama tetap sah); butir yang sudah lunas ditandai `Lunas`, bukan
dihapus.

| # | Temuan | Prinsip | Prioritas | Status |
| --- | --- | --- | --- | --- |
| 1 | `app/site.css:77` memakai `animation-duration: 0.01ms !important` global (bersama `transition-duration`) | V | P1 | **Lunas** — override global dihapus. Setiap transisi spasial (header slide, menu-link lift, chevron rotate, panel mobile TOC) kini dideklarasikan di `@media (prefers-reduced-motion: no-preference)` pada rule pemiliknya; transisi non-motion (opacity, warna, background, border) tetap hidup tanpa guard. Audit parser: 5 deklarasi transisi spasial, semuanya ber-guard. Tes regresi baru `tests/e2e/reduced-motion.spec.ts` (3 kasus × 2 project) **terbukti gagal** saat override lama dikembalikan, lulus setelah perbaikan. |
| 2 | `#cfdfe9`, `#fffcdd`, `#ffe197`, `#eaf8f5`, `#acfce7`, `#f9ecf7`, `#ffbff2` dulu hardcoded | II | P1 | **Lunas** — kini token `--color-surface-quote`, `--color-border-quote-merchant/operations/reviewer` (`tokens.css`) + `--color-surface-quote-*`; dikonsumsi lewat `var()` di sheet Cazbox/DSAI. Sisa hanya komentar yang menyebut `#fffcdd`. |
| 3 | `.cs-deck` Cazbox dulu `opacity: 0`, hanya diangkat `IntersectionObserver` | V | P1 | **Lunas** — reveal dihapus di PRD 1.0.12; `.cs-deck` kini tak punya `opacity: 0` dan konten tergambar sejak awal. |
| 4 | `/works/hukomonline-dsai` tidak masuk daftar axe scan | VI | P1 | **Lunas** — ditambahkan ke `a11y.spec.ts`; kini 5 route discan (10 tes, desktop + mobile) dan hijau. |
| 5 | `color-contrast` dinonaktifkan global di `a11y.spec.ts:5` | VI | P1 | **Lunas** — audit 2026-12-04 menemukan 100+ node gagal (akar: `--color-text-secondary` 3.45:1). Token semantik dinaikkan ke `neutral-09` (5.17:1), `--color-text-on-tint` `neutral-10` untuk permukaan ber-tint, `--color-status-live` → `#D92D20`; `color-contrast` kini **aktif** dan 5 route lolos tanpa pengecualian. |
| 6 | `components/works-data.ts` 1151 baris: tipe + katalog + dua pohon konten | I | P2 | **Lunas** — dipecah empat modul dengan dependensi satu arah (katalog → konten → model): `case-study-model.ts` (171 baris, tipe + `CS_*_SIZES`), `case-study-dsai.ts` (469), `case-study-cazbox.ts` (448), `works-data.ts` (118, katalog + `getProject`/`getNextCaseStudy`). Isi dipindah verbatim (diverifikasi: 0 baris kode hilang; satu-satunya selisih adalah dua `export` yang ditambahkan). Tipe tak terpakai tidak lagi di-re-export dari `works-data.ts`. |
| 7 | `hero.tsx:17` hardcodes array `heroPhotos`; `case-study-next.tsx:17` hardcodes copy dekoratif (`"Next Work:"`) | I | P2 | **Lunas** — `heroPhotos` dulu sudah pindah ke `home-content.ts` (`hero.photos`, `HeroPhoto[]`); sisa copy dekoratif kini di `case-study-content.ts` (`next.label`, `toc.fallbackLabel`), dibaca `case-study-next.tsx` dan `case-study-toc.tsx`. Render diverifikasi identik. |
| 8 | Style block `.cs-*` terpecah di 3 sheet (bersama + dua sheet route), sebagian tak di-scope penanda route | III | P2 | **Lunas** — block style renderer tinggal di `app/works/case-study.css` (satu sheet bersama); kedua sheet route hanya override geometri ber-scope `.case-study--<slug>` atau `#<section-id>`. Audit parser (comment-aware, ikut masuk `@media`): Cazbox 0 selector `.cs-*` tak ter-scope, DSAI 0 (selector liar `.cs-stills` di blok mobile dihapus; twin-nya `#context-documentation .cs-stills` identik). |
| 9 | Tidak ada `not-found.tsx` kustom | — | P2 | **Lunas** — `app/not-found.tsx` + `app/not-found.css` dibangun dari Figma `404` (node `1467:393`): mark `Logo404.png`, judul Averia Serif Libre Bold 24/32, aksi "Go back home" + "Let's talk via email" (email CTA turunan `site.email`). Copy di `not-found-content.ts`, token `--not-found-*` di `tokens.css`/`tokens.json`. Diverifikasi langsung: `/works/tidak-ada-slug-ini` → **404** dengan markup kustom, `/works/cazbox-supply-management` → 200. |
| 10 | Tidak ada helper bersama; assertion overflow terduplikasi 15× di 6 spec | VI | P2 | **Lunas** — `tests/e2e/support/geometry.ts` menyediakan `expectNoHorizontalOverflow()` (toleransi 1 px) dan `measureHorizontalOverflow()`. Keenam spec (`about`, `works`, `home`, `case-study`, `case-study-deck`, `dsai-case-study`) kini memakai helper; 0 assertion `scrollWidth <= clientWidth` mentah tersisa di luar helper. |
| 11 | `HOLDS Playground (Sementara)/` berisi design system Hukumonline, tidak terkait situs | — | P2 | **Lunas** — folder dihapus oleh pemilik repo (diverifikasi: tidak ada di `app/`, `asset/`, maupun root). |
| 12 | Pohon skill terduplikasi | — | P3 | **Lunas** — satu store nyata: `.agents/skills/` (19 skill). `agent/` (salinan basi, 4.3 M / 323 file) dihapus setelah audit checksum: 4 video byte-identik dengan aset yang sudah disajikan (`asset/` + `public/asset/studycase/dsai/`), 18 skill isinya identik dengan `.agents/skills` (beda hanya gaya frontmatter, versi `.agents` lebih baru), dan nol referensi dari repo. `.claude/skills/*` (19 symlink) dan `.commandcode/skills/*` (18 symlink) tetap sebagai jalur discovery menuju `.agents/skills`; 11 direktori nyata milik Command Code (`speckit-*`, `find-skills`, `extract-design-system`) tidak disentuh. |

---

## 6. Cara Menjaga Dokumen Ini

Standar ini mengikuti konstitusi. Bila konstitusi naik versi, perbarui bagian
yang terdampak dan catat di changelog `docs/prd.md`. Bila sebuah aturan ternyata
tidak bisa diperiksa, ganti dengan aturan yang bisa — jangan biarkan aturan yang
tidak dapat diverifikasi.
