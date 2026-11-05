# Project Brief — Portfolio Fairuz Fadhil

Dokumen ini adalah snapshot kondisi repo saat ini. Sumber kebenaran produk dan IA tetap `docs/prd.md`; brief ini menjawab "apa yang sudah ada" dan "apa yang belum".

| Field | Nilai |
| --- | --- |
| Versi | 1.0.1 |
| Terakhir diperbarui | 5 November 2026 |
| Sinkron dengan | `docs/prd.md` v1.0.3 |
| Status | Living document |
| Pemilik | Fairuz Fadhil |
| Repo | Lokal; belum ada remote |

## Cara Pakai

- Brief ini adalah snapshot, bukan spesifikasi. Jangan menyalin acceptance criteria PRD ke sini.
- Jika brief dan PRD berbeda, **PRD menang**; perbaiki brief.
- Perbarui brief saat: menyelesaikan epic/story, menambah route, mengubah model konten, mengubah gate, atau menambah aset besar.
- Selalu perbarui tiga hal bersamaan: bagian yang berubah, tabel status epic, dan changelog di akhir dokumen.

## Ringkasan

Portfolio pribadi Fairuz Fadhil, Product Designer. Situs menampilkan positioning, karya pilihan, studi kasus, About, dan Contact. Fokus saat ini adalah dokumentasi dan fondasi konten; halaman baru menunggu mockup, kecuali studi kasus Cazbox yang sudah mulai diimplementasikan.

| Area | Pilihan saat ini |
| --- | --- |
| Framework | Next.js 16.4.5 (App Router, Turbopack, Cache Components, Partial Prefetching) |
| UI | React 19.3, TypeScript strict |
| Styling | CSS biasa + design tokens; tanpa Tailwind/UI kit |
| Motion | GSAP 3.15 + ScrollTrigger, Lenis |
| Ikon | Phosphor Icons |
| Tes | Playwright 1.64.1 + axe-core 4.14 |
| Deploy | Belum dikonfigurasi |

## IA & Status

| Node IA | Route | Status | Epic |
| --- | --- | --- | --- |
| Homepage | `/` | Partial: copy belum dari model, tautan menyusul | E2 |
| Work index | `/works` | Partial: baris belum tertaut ke detail | E3 |
| Dashboard (Cazbox Supply Management) | `/works/cazbox-supply-management` | Partial: halaman ada, konten hard-coded, belum tertaut | E4 |
| DSAI (Hukomonline.com) | `/works/hukomonline-dsai` | Blocked (mockup) | E4 |
| BKKBN Mobile Apps (Cazbox White-Label) | `/works/bkkbn-mobile-apps` | Blocked (mockup) | E4 |
| About | `/about` | Partial: biografi belum dari model | E5 |
| Contact | `/contact` | Blocked (mockup) | E6 |
| Navigasi global | semua route | Partial: aktif state dan SEO belum | E7 |

Catatan: item Contact di menu masih berupa `mailto:` dari konfigurasi situs sampai E6 selesai.

## Yang Sudah Ada

### Route

| Route | Isi | Status |
| --- | --- | --- |
| `/` | Hero (h1, eyebrow, empat foto kolase), ringkasan About, Selected Works, footer | Berfungsi |
| `/works` | Judul "All Wooorks" dan tiga baris karya dengan judul `h2` | Berfungsi |
| `/works/cazbox-supply-management` | Studi kasus Cazbox: hero, TOC sticky, narasi, galeri solusi, next work | Berfungsi, konten hard-coded |
| `/about` | Judul "About Me", portrait, biografi, accordion tiga pengalaman | Berfungsi |
| `/_not-found` | Halaman 404 bawaan Next.js | Belum dikustomisasi (E7) |
| `/contact` | Belum ada | Blocked (E6) |
| `/works/hukomonline-dsai` | Belum ada | Blocked (E4) |
| `/works/bkkbn-mobile-apps` | Belum ada | Blocked (E4) |

### Komponen

| Modul | Peran |
| --- | --- |
| `components/site-config.ts` | Identitas situs, email, lokasi, sosial, navigasi primary/footer. Satu sumber untuk menu dan footer. |
| `components/works-data.ts` | Model `Project`, katalog tiga proyek, validasi slug duplikat, diurutkan berdasarkan `order`. |
| `components/experience-data.ts` | Tiga item pengalaman bertipe. |
| `components/site-header.tsx` | Badge logo dan tombol menu. |
| `components/site-menu.tsx` | Overlay fullscreen sebagai dialog: timeline GSAP, focus trap, `Esc`, `inert`, scroll lock, Lenis stop/start. |
| `components/site-footer.tsx` | Navigasi footer, email, lokasi, dan sosial dari konfigurasi situs. |
| `components/hero.tsx` | Hero, eyebrow, headline, kolase foto, transisi ke About. |
| `components/about-section.tsx` | Ringkasan About di homepage. Copy masih hard-coded. |
| `components/works-section.tsx` | Selected Works di homepage. |
| `components/work-row.tsx` | Kartu karya dengan `headingLevel` (`h2`/`h3`) dan statistik pertama. |
| `components/experience-accordion.tsx` | Accordion pengalaman dengan ARIA dan keyboard. |
| `components/case-study-toc.tsx` | Daftar isi sticky dengan IntersectionObserver dan `aria-current`. Disembunyikan di mobile. |
| `components/case-study-next.tsx` | Teaser "Next Work" yang saat ini mengarah ke `/works`. |
| `components/scroll-motion.tsx` | GSAP + ScrollTrigger + Lenis, reveal karya, count-up statistik, reveal studi kasus, reduced motion. |
| `app/works/cazbox-supply-management/case-study.css` | Gaya khusus halaman studi kasus Cazbox. |

### Model konten

- **Konfigurasi situs:** nama, peran, deskripsi, email, lokasi, copyright, sosial, navigasi primary dan footer.
- **Proyek:** field inti `slug`, `order`, `featured`, `client`, `projectName`, `cardTitle`, `media`; field studi kasus opsional `caseStudyTitle`, `summary`, `year`, `role`, `duration`, `team`, `stats`, `sections`, `seo`.
- **Katalog saat ini:**

| Slug | Order | Featured | Client | Project name | Statistik |
| --- | --- | --- | --- | --- | --- |
| `hukomonline-dsai` | 1 | Ya | Hukomonline.com | DSAI | 85% |
| `cazbox-supply-management` | 2 | Ya | Cazbox Supply Management | Dashboard | +45% |
| `bkkbn-mobile-apps` | 3 | Ya | Cazbox White-Label | BKKBN Mobile Apps | — |

- **Pengalaman:** tiga item, urut dari yang terbaru.
- **Belum terisi:** `sections`, `summary`, `year`, `role`, `duration`, `team`, `seo` untuk ketiga proyek.
- **Halaman Cazbox belum membaca katalog:** eyebrow, judul, meta, statistik, dan isi section masih ditulis langsung di halaman.
- **Masih hard-coded:** headline/eyebrow hero dan biografi About.

### Design system

| File | Isi |
| --- | --- |
| `design system/tokens.css` | CSS custom properties, semantic tokens, tema `.theme-dark`, utilitas tipografi. |
| `design system/tokens.json` | Token dalam format JSON untuk tooling. |
| `design system/design.md` | Prinsip desain, nilai terukur, komponen, motion, responsif. |

- Font: Inter untuk teks, Anton untuk wordmark/eyebrow, dimuat via `next/font` dan dipetakan ke token.
- Prinsip: UI monokrom, flat tanpa shadow, elemen statis tajam, elemen interaktif pill.
- Breakpoint: mobile `< 768`, tablet `768–1199`, desktop `≥ 1200`.
- Pengecualian: aturan axe `color-contrast` dimatikan karena warna mengikuti mockup; perbaikan menunggu pembaruan token.

### Motion

- GSAP, ScrollTrigger, dan Lenis dimuat dinamis di client.
- Homepage: intro kolase, pinned transition hero → About, reveal copy About.
- Works: media wipe, reveal teks, count-up statistik, drift artwork.
- Case study: reveal section copy dan media wipe untuk setiap gambar.
- Menu: tiga panel curtain, stagger link, fade meta, clip-path portrait.
- Semua animasi menghormati `prefers-reduced-motion` dan hanya menyentuh `transform`, `opacity`, `clip-path`.

### Aset

| Lokasi | Isi |
| --- | --- |
| `public/asset/` | 34 aset publik: 9 aset dasar (logo, selfie, empat foto hero, illustration, cazbox-dashboard, cazbox-mobile) + 25 gambar studi kasus dashboard. |
| `asset/` | Sumber mockup dan gambar: Beranda, Works, About, Study Case, logo, foto. |
| `asset/studycase/dashboard/` | 25 gambar sumber studi kasus dashboard. |
| `public/asset/studycase/dashboard/` | 25 gambar studi kasus yang sudah dipublikasikan untuk halaman Cazbox. |

Nama file publik memakai kebab-case; file sumber memakai spasi/PascalCase. Jangan menukar keduanya tanpa memperbarui referensi.

### Gate kualitas

| Item | Status |
| --- | --- |
| `npm run dev` | Tersedia |
| `npm run build` | Tersedia; route statis `/`, `/about`, `/works`, `/works/cazbox-supply-management` |
| `npm run start` | Tersedia |
| `npm run lint` | Tersedia dan hijau |
| `npm run typecheck` | Tersedia dan hijau (`tsc --noEmit`) |
| `npm run test:e2e` | Tersedia dan hijau |
| Playwright | Desktop Chrome + Pixel 7; webServer build + start pada port 3100 |
| Suite e2e | Enam spec, 12 kasus, 24 eksekusi desktop + mobile |
| Cakupan e2e | Homepage, Work index, studi kasus Cazbox, About, menu/footer, axe pada `/`, `/works`, `/works/cazbox-supply-management`, `/about` |
| CI | `.github/workflows/ci.yml` siap; belum aktif karena belum ada remote |
| Preview deploy | Belum ada |
| Smoke test produksi | Belum ada |

Hasil terakhir: **24 passed** pada 5 November 2026.

### Dokumentasi

| File | Isi |
| --- | --- |
| `docs/prd.md` | PRD v1.0.3: IA, 9 epic, 71 user story, implementation/testing decisions, change playbook. |
| `docs/agents/issue-tracker.md` | Tracker lokal: markdown di `.scratch/`. |
| `docs/agents/domain.md` | Domain docs single-context: `GLOSSARY.md` + `docs/adr/`. |
| `AGENTS.md` | Aturan Next.js + blok Agent skills. |
| `design system/design.md` | Panduan design system. |
| `project-brief.md` | Dokumen ini. |

### Dependensi utama

- Runtime: `@phosphor-icons/react`, `gsap`, `lenis`, `next`, `react`, `react-dom`.
- Dev: `@axe-core/playwright`, `@playwright/test` **1.64.1** (dipin karena rilis 1.65.0 di registry menunjuk `playwright-core` yang tidak tersedia), `eslint`, `eslint-config-next`, `typescript`, tipe Node/React.

## Gap & Risiko

- **E4 sebagian:** Cazbox sudah ada, tetapi kontennya hard-coded dan belum membaca model proyek; DSAI dan BKKBN masih menunggu mockup.
- **E6 blocked:** belum ada mockup untuk Contact.
- **Halaman studi kasus belum tertaut:** baris Work index dan kartu homepage belum mengarah ke `/works/cazbox-supply-management`.
- **Konten studi kasus belum sepenuhnya dimodelkan:** `sections` di katalog masih kosong.
- **Copy hero/About masih hard-coded:** E2/E5 berstatus Partial.
- **Selected Works belum memfilter `featured`:** saat ini semua proyek tampil.
- **Kontak hanya lewat menu:** footer sengaja tetap tiga item agar sesuai mockup; Contact penuh menunggu E6.
- **URL sosial masih generik:** `threads.com` dan `linkedin.com`, bukan profil.
- **SEO belum lengkap:** belum ada canonical, OG, sitemap, robots, dan 404 kustom.
- **Kontras warna:** dikecualikan sementara dari axe; jangan ubah token tanpa mockup/desain.
- **Belum ada remote/CI aktif/deploy:** workflow sudah disiapkan tetapi belum berjalan.
- **Playwright 1.65.0 bermasalah di registry:** versi dipin ke 1.64.1; evaluasi lagi saat registry diperbaiki.

## Cara Update Brief

1. Perbarui bagian yang berubah (route, komponen, model, gate, aset).
2. Samakan status epic dengan tabel di `docs/prd.md`.
3. Tambahkan entri changelog dengan tanggal dan alasan.
4. Jalankan `lint`, `typecheck`, dan `test:e2e`; catat hasil terakhir.
5. Jika PRD berubah versi, perbarui field "Sinkron dengan".

## Changelog

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.0.1 | 2026-11-05 | Tambah halaman studi kasus Cazbox, TOC, next work, 25 aset publik; E4 menjadi Partial; suite menjadi 24 kasus hijau; sinkron PRD v1.0.3. |
| 1.0.0 | 2026-11-05 | Snapshot awal: sinkron dengan PRD v1.0.2; E1/E9 selesai sebagian; 20 tes e2e hijau. |
