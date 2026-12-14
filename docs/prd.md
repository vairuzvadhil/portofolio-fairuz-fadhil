# PRD — Portfolio Fairuz Fadhil

Dokumen ini adalah spec produk sekaligus kontrak pemeliharaan situs. IA (information architecture) menjadi sumber kebenaran struktur halaman; epic menjadi unit perubahan yang stabil.

| Field | Nilai |
| --- | --- |
| Versi | 1.1.43 |
| Status | Draft untuk review |
| Tanggal | 14 Desember 2026 |
| Pemilik | Fairuz Fadhil |
| Basis | Codebase saat ini, mockup `Beranda.png` / `Works.png` / `About.png`, dokumen design system, dan diagram `PORTOFOLIO WEB ARCHITECTURE.png` |
| Bahasa | Indonesia untuk narasi; istilah teknis dalam bahasa Inggris |

**Cara pakai dokumen ini**

- **IA = kontrak struktur.** Menambah/mengubah halaman berarti memperbarui pohon IA dan tabel pemetaan.
- **Epic = unit perubahan.** ID epic (E1–E9) dan ID story (E1-S1) tidak pernah dipakai ulang.
- **Setiap perubahan wajib menyentuh tiga tempat:** epic terkait, acceptance criteria, dan changelog di bagian akhir.
- **Status:** `Done`, `Partial`, `Not started`, `Blocked`. **Prioritas:** `P0` (harus), `P1` (berikutnya), `P2` (nanti).
- **Blocked** berarti pekerjaan tidak dimulai sampai dependensi desain tersedia. Alasan blokir dicatat di bagian Design & Mockup Dependencies.

---

## Problem Statement

Situs portofolio sudah memiliki Homepage, Work index, dan About yang mengikuti design system, tetapi belum mencerminkan information architecture yang ditetapkan. Tiga proyek di bawah **Work** belum memiliki halaman studi kasus. Akibatnya:

- Pengunjung tidak bisa menilai kedalaman proses dan dampak kerja. Kartu karya hanya menampilkan judul dan satu metrik, tanpa cerita di baliknya.
- Rekruter yang ingin menghubungi harus menemukan alamat email yang tersebar di menu dan footer.
- Informasi global (email, sosial, navigasi) diduplikasi di beberapa komponen, sehingga satu perubahan harus diedit di banyak tempat dan rawan tidak konsisten.
- Belum ada model konten kanonik untuk studi kasus. Menambah proyek berpotensi menambah layout baru, bukan sekadar data baru.
- Belum ada quality gate (tes, script typecheck, CI) maupun metadata SEO lengkap dan sitemap. *(Halaman 404 kustom sudah dibuat 2026-12-08.)*
- Hierarki heading di halaman Work melompat dari `h1` ke `h3`.

Dari sisi pemilik situs, masalah utamanya: sulit memperbarui dan memperluas situs tanpa menyentuh banyak komponen, dan sulit menjaga konsistensi ketika konten berubah.

## Solution

Jadikan IA sebagai kontrak produk dan konten sebagai data.

1. **Struktur mengikuti IA:** Homepage, Work (index + 3 studi kasus), About, Contact.
2. **Satu model konten kanonik** untuk proyek, pengalaman, dan konfigurasi situs. Homepage, Work index, studi kasus, sitemap, dan navigasi membaca dari model yang sama.
3. **Template studi kasus reusable.** Isi studi kasus adalah urutan section bertipe; menambah section berarti menambah varian dan renderer, bukan membuat halaman baru.
4. **Kontak tanpa halaman.** Item navigasi Contact langsung membuka `mailto:${site.email}`; email, sosial, dan lokasi tetap bersumber dari konfigurasi situs. Tanpa backend form di v1.
5. **Governance.** Token desain adalah satu-satunya sumber gaya; PRD berbasis epic dengan acceptance criteria dan change playbook.
6. **Satu seam pengujian** di level route (e2e), ditambah gate lint, typecheck, dan build.

Hasil yang diharapkan: menambah proyek atau mengubah konten berarti mengedit satu katalog dan asetnya. Tidak ada duplikasi data, dan setiap perubahan punya jejak di epic serta changelog.

## Information Architecture

### Pohon IA (v1)

```text
Web Portfolio
├── Homepage                                  /
├── Work                                      /works
│   ├── Dashboard (Cazbox Supply Management)  /works/cazbox-supply-management
│   ├── DSAI (Hukomonline.com)                /works/hukomonline-dsai
│   └── BKKBN Mobile Apps (Cazbox White-Label) /works/bkkbn-mobile-apps
├── About                                     /about
└── Contact                                   mailto: (tanpa route)
```

Contact sengaja **tidak** punya route. Item navigasi "Contact" langsung
membuka klien email lewat `mailto:${site.email}`, jadi tidak ada halaman yang
harus dirawat. Lihat E6.

### Peta IA → Route → Epic → Status

| Node IA | Route | Epic | Status saat ini |
| --- | --- | --- | --- |
| Homepage | `/` | E2 | Selesai: copy dari model konten (`home-content.ts`), kartu Selected Works menaut ke detail dan memfilter `featured` |
| Work (index) | `/works` | E3 | Selesai |
| Project: Dashboard (Cazbox Supply Management) | `/works/cazbox-supply-management` | E4 | Selesai: konten dari katalog, renderer `case-study-page.tsx`, sudah tertaut dari beranda/works |
| Project: DSAI (Hukomonline.com) | `/works/hukomonline-dsai` | E4 | Selesai: 11 section dari katalog (Figma `Study Case - DSAI` 674:857) |
| Project: BKKBN Mobile Apps (Cazbox White-Label) | `/works/bkkbn-mobile-apps` | E4 | Blocked (mockup) |
| About | `/about` | E5 | Selesai |
| Contact | `mailto:` (tanpa route) | E6 | Selesai: nav langsung `mailto:${site.email}`, tanpa halaman |
| Global navigation, menu, footer | semua route | E7 | Partial |

### Penamaan proyek kanonik

| Node IA | Slug | Client label (kartu) | Project name (studi kasus) |
| --- | --- | --- | --- |
| Dashboard (Cazbox Supply Management) | `cazbox-supply-management` | Cazbox Supply Management | Dashboard |
| DSAI (Hukomonline.com) | `hukomonline-dsai` | Hukomonline.com | DSAI |
| BKKBN Mobile Apps (Cazbox White-Label) | `bkkbn-mobile-apps` | Cazbox White-Label | BKKBN Mobile Apps |

Aturan penamaan:

- **Slug stabil.** Rename slug wajib disertai redirect permanen dan pembaruan sitemap.
- **Client label dan project name dipisah.** Label kecil di kartu memakai client; judul studi kasus memakai project name.
- **Urutan tampilan memakai field `order`.** Urutan pada diagram IA adalah hierarki, bukan urutan tampilan. Urutan editorial saat ini dipertahankan sampai ada keputusan lain.

## Epics

### Ringkasan Epic

| ID | Epic | IA node | Prioritas | Status | Dependensi |
| --- | --- | --- | --- | --- | --- |
| E1 | Fondasi, Design System & Model Konten | semua | P0 | Partial | — |
| E2 | Homepage | Homepage | P0 | Selesai | E1 |
| E3 | Work Index | Work | P0 | Selesai | E1 |
| E4 | Project Case Studies | Work (anak) | P1 | Partial | E1, E3 |
| E5 | About | About | P1 | Selesai | E1 |
| E6 | Contact | Contact | P1 | Selesai | E1 |
| E7 | Navigation, Discovery & SEO | semua | P1 | Partial | E1, E4, E6 |
| E8 | Motion, Accessibility & Performance | semua | P1 | Partial | semua |
| E9 | Quality, Testing & Release | semua | P0 | Partial | E1 |

### E1 — Fondasi, Design System & Model Konten

**Tujuan:** satu sumber kebenaran untuk token, konten, dan konfigurasi situs.

**Cakupan**

- Modul konfigurasi situs: nama, peran, email, lokasi, tautan sosial, item navigasi.
- Model `Project` kanonik: slug, order, featured, client, projectName, cardTitle, caseStudyTitle, summary, year, role, duration, team, stats, media, sections, SEO.
- Model `ExperienceItem`: company, role, location, period, summary, points, urutan.
- Model studi kasus: daftar section bertipe dengan satu renderer.
- Validasi build-time: slug unik, field wajib terisi, minimal satu media.
- Governance token: tidak ada warna, spacing, atau font hard-coded baru di komponen.

**Acceptance criteria**

- [x] Konfigurasi situs dipakai oleh menu dan footer; tidak ada string kontak yang diduplikasi di sana.
- [ ] Contact membaca konfigurasi situs yang sama (menunggu E6).
- [x] Homepage, Work index, dan navigasi membaca katalog proyek yang sama.
- [x] Studi kasus dan sitemap membaca katalog yang sama (menunggu E4/E7).
- [x] Menambah proyek baru tidak memerlukan komponen layout baru.
- [x] Section studi kasus memakai renderer varian bertipe (menunggu E4).
- [x] Slug unik dan tervalidasi saat build.
- [x] Nilai desain baru masuk ke token dan dokumen design system sebelum dipakai.
- [x] `lint`, `typecheck`, dan `build` hijau.

**Dampak perubahan:** perubahan field model wajib memperbarui epic ini, story konsumen, dan fixture pengujian.

### E2 — Homepage

**Tujuan:** memperkenalkan positioning, karya pilihan, dan jalur menuju About/Contact.

**Cakupan:** hero + kolase, ringkasan About, Selected Works, footer, transisi hero → About.

**Acceptance criteria**

- [x] Hero memakai satu `h1`, eyebrow nama, dan lima foto kolase bernomor (01–05) plus satu pelat catatan.
- [x] Keenam pelat hero tetap tampil di semua lebar; tidak ada `display: none` di viewport pendek.
- [x] Komposisi pelat memakai grid sel-nya sendiri, sehingga tidak ada pelat yang menimpa copy atau pelat lain.
- [x] Pelat masuk bertahap mengikuti scroll; label nomor berada di dalam pelat sehingga ikut bergerak.
- [x] Copy hero dan About berasal dari model/konfigurasi, bukan hard-coded di JSX.
- [x] Selected Works hanya menampilkan proyek `featured`, urut `order`, maksimal tiga.
- [x] Setiap kartu karya menaut ke halaman studi kasus.
- [x] Transisi hero → About berjalan sesuai design system; `prefers-reduced-motion` menampilkan state akhir tanpa animasi.
- [x] Gambar hero yang menjadi LCP diberi prioritas; tidak ada layout shift.
- [x] Metadata halaman unik dan deskriptif.

**Dampak perubahan:** menambah karya unggulan cukup mengubah flag `featured` dan `order`; perubahan copy tidak boleh menyentuh JSX.

### E3 — Work Index

**Tujuan:** daftar lengkap proyek yang dapat dipindai dan dibuka.

**Cakupan:** route `/works`, daftar baris karya, tautan ke detail, empty state.

**Acceptance criteria**

- [x] Semua proyek tampil sesuai field `order`.
- [x] Hierarki heading benar: `h1` halaman, `h2` per judul proyek.
- [x] Setiap baris memiliki satu tautan utama ke studi kasus; media tidak menciptakan fokus ganda.
- [x] Hover dan focus state terlihat; pengguna keyboard dapat membuka detail.
- [x] Empty state muncul jika katalog kosong.
- [x] Metadata halaman unik.

**Dampak perubahan:** menambah proyek berarti memperbarui katalog, E4, sitemap, dan kasus e2e.

### E4 — Project Case Studies

**Tujuan:** tiga halaman studi kasus yang konsisten, dapat dibaca berurutan, dan mudah ditambah.

**Cakupan:** route detail, template section reusable, metadata per proyek, navigasi antar proyek.

**Struktur section minimum:** hero, meta (role, year, duration, team), context, problem, process, solution, impact, reflection, next project.

**Progres:** kedua studi kasus sudah dibaca dari katalog proyek. `Project.caseStudy` menyimpan hero, eyebrow, judul, summary, meta, stat, dan daftar `CaseStudySection`; setiap section berisi `CaseStudyBlock` bertipe (copy, roles, subheading, shot, video, note, cards, pullquote, question, testimonials, flow, overview, landscape, goals, gallery, stills, panels, points). Satu renderer `components/case-study-page.tsx` melayani kedua route; `page.tsx` masing-masing tinggal metadata + `<CaseStudyPage slug=… />`. Rantai Next Work diturunkan dari field `order` lewat `getNextCaseStudy()`, bukan slug hard-coded. `components/dsai-content.ts` sudah dihapus.

**Acceptance criteria**

- [ ] Tiga route tersedia dan dirender statis dari katalog.
- [x] Seluruh konten berasal dari model proyek; tidak ada section yang ditulis ulang per halaman.
- [x] Section opsional tidak dirender jika datanya kosong; tidak ada placeholder kosong.
- [ ] Metrik dampak tampil dari data proyek.
- [ ] Navigasi back to Work dan next/previous project berfungsi.
  - Next project: **selesai** (`CaseStudyNext`, rantai dari field `order`).
  - Back to Work: **belum ada**, ditahan bersama BKKBN. Lihat "Design & Mockup Dependencies".
- [x] Slug tidak dikenal menampilkan 404 kustom (tidak ada route dinamis `[slug]`, jadi `app/not-found.tsx` yang melayani).
- [ ] Semua gambar memiliki dimensi, `sizes`, dan alt yang bermakna; tidak ada layout shift.
- [ ] Metadata dan gambar OG unik per proyek.
- [ ] Heading berurutan dan setiap section memiliki landmark yang jelas.

#### Plan — Study Case DSAI

Acuan desain: Figma `Study Case - DSAI` (node `674:857`, 1440×19352). Frame ini **ada dan lengkap**, jadi status lama "Blocked (mockup)" untuk DSAI memang keliru dan sudah dikoreksi menjadi `Partial`.

Urutan pengerjaan yang disepakati:

1. **Aset** — salin `asset/studycase/dsai/` ke `public/asset/studycase/dsai/`. Video dikompres dengan `peraz` (`https://github.com/arsyadcc/peraz.git`) memakai `--target-size 5MB --max-width 1600 --no-audio`; poster diambil dari frame pertama tiap video. Rasio poster diukur satu per satu (1280×672 sampai 1280×720) dan dicatat di model, bukan diasumsikan 16:9.
2. **Model konten** — konten DSAI disimpan di katalog proyek sebagai `Project.caseStudy`: eyebrow, judul, summary, meta (role/timeline/team/tools), stat, dan 11 `CaseStudySection`. Copy diambil literal dari Figma; paragraf yang tidak ada di frame Figma tidak ditambahkan.
3. **Halaman** — `app/works/hukomonline-dsai/page.tsx` merender 11 section lewat renderer bersama dengan urutan dan tinggi panel yang sama seperti frame: hero 1440×653, ilustrasi 624×337 di (408, 212), TOC 177 di x=126, kolom konten 997 di x=323, prose 793 di inset 102, ritme section 352.
4. **CSS bersama** — primitif yang dipakai kedua studi kasus dipindah ke `app/works/case-study.css` (hero, TOC, intro, meta, body, note, pullquote, media, next work). Aturan khusus DSAI tetap di `app/works/hukomonline-dsai/case-study.css`.
5. **Navigasi next project** — `CaseStudyNext` dibuat generik: menerima proyek berikutnya dari katalog, Cazbox menunjuk DSAI dan DSAI menunjuk Cazbox.
6. **Fidelity check** — audit geometri memakai ego-browser pada viewport 1440 (CDP `Emulation.setDeviceMetricsOverride`), dibandingkan node Figma satu per satu.
7. **Selesai** — konten DSAI dan Cazbox sama-sama dibaca dari katalog; `components/dsai-content.ts` dihapus dan renderer bersama dipakai kedua route.

**Catatan desain yang tertangkap saat implementasi:**

- TOC di frame DSAI masih berisi entri Cazbox ("Business Landscape", "The Problem"). Entri itu tidak dipakai; TOC mengikuti section DSAI sebenarnya.
- Frame `AI-Ready Design System` (674:857 → Frame 191) berisi **tiga panel** bertumpuk (Prompt to Interface, Token-Driven Implementation, Component Catalog Translation), bukan tiga section terpisah — maka TOC hanya punya satu entri untuknya.
- Section `Variable Architecture` membaca urutan **teks → panel → teks**; section `Context Documentation` hanya punya satu paragraf setelah panel dan heading-nya berukuran 20px, bukan 24px.
- Frame `Context Documentation` → Frame 165 memakai dua still 437×332 di dalam panel 481×437; aset aslinya tidak tersedia di repo, sehingga dua still diambil dari video `context-documentation.mp4` (bukan hasil export Figma).
- Aset motion yang punya **Figma Motion timeline** diekspor lewat `figma_export_animation`, bukan direkam ulang. Timeline menempel pada frame top-level, jadi frame kecil yang memuatnya (`▶ Frame 160`, `1044:2445`) harus diduplikat sementara ke level page lebih dulu, lalu duplikat dihapus setelah render. Latar ekspor mengikuti fill frame di Figma (`#f6f6f6`), dan nilai itu wajib dipakai juga oleh panel `.cs-shot__media`, kalau tidak akan muncul pita gelap saat panel dipaksa lebih tinggi dari rasio video.

**Dampak perubahan:** section type baru berarti menambah varian model, renderer, story, dan kasus e2e. Rename slug berarti redirect permanen.

### E5 — About

**Tujuan:** menjelaskan latar belakang, filosofi, dan pengalaman kerja.

**Cakupan:** intro, portrait, biografi, tombol Request full CV, daftar experience.

**Acceptance criteria**

- [x] Halaman memakai satu `h1`, diikuti heading section yang berurutan.
- [x] Layout dua kolom di desktop dan satu kolom di mobile.
- [x] Biografi berasal dari model, bukan JSX.
- [x] Experience list diurutkan dari yang terbaru sesuai Figma `Frame 34`.
- [x] Metadata halaman unik.

**Catatan revisi:** Figma `About` (436:1144) menampilkan experience sebagai daftar statis 4 baris dengan rule pemisah, bukan accordion. Kriteria accordion lama (buka satu panel, `aria-expanded`, `aria-controls`, reduced-motion) dibatalkan karena tidak ada di desain; komponen `experience-accordion.tsx` dihapus dan diganti daftar bertipe dari model.

**Dampak perubahan:** menambah pengalaman cukup mengubah model dan fixture e2e.

### E6 — Contact

**Tujuan:** menyediakan jalur kontak yang jelas tanpa halaman yang harus dirawat.

**Cakupan:** item navigasi `Contact`, email, sosial, lokasi — semuanya dari konfigurasi situs. **Tidak ada route `/contact`.**

**Keputusan (2026-12-08):** Contact **tidak** dibangun sebagai halaman. Item navigasi di menu dan footer langsung menuju `mailto:${site.email}`, jadi satu klik sudah membuka klien email pengunjung. Keputusan ini menutup blokir mockup: tidak ada lagi desain halaman yang ditunggu, karena tidak ada halaman.

**Acceptance criteria**

- [x] Contact dapat diakses dari menu dan footer sebagai tautan `mailto:` (bukan route).
- [x] Email, sosial (Threads, LinkedIn), dan lokasi berasal dari `components/site-config.ts`.
- [x] Tidak ada backend form dan tidak ada form di v1.
- [x] Alamat email tidak diketik ulang di JSX; semua turunan `site.email`.

**Acceptance criteria — Deprecated (rencana halaman `/contact`, tidak akan dikerjakan):**

- [~] ~~Route `/contact` tersedia.~~ Deprecated 2026-12-08 — diganti tautan `mailto:`.
- [~] ~~Tombol copy email dengan feedback aksesibel.~~ Deprecated — tidak ada halaman tempat tombol itu hidup.
- [~] ~~Metadata unik dan heading berurutan untuk halaman Contact.~~ Deprecated — tidak ada halaman.
- [~] ~~Pengguna keyboard menyalin email lewat tombol.~~ Deprecated — klien email menangani ini.

**Dampak perubahan:** mengubah email/sosial cukup mengubah `site-config.ts`. Menambahkan halaman Contact kelak berarti mengaktifkan kembali AC yang di-deprecate di atas, bukan epic baru.

### E7 — Navigation, Discovery & SEO

**Tujuan:** navigasi konsisten di semua halaman dan halaman mudah ditemukan mesin pencari.

**Cakupan:** header, fullscreen menu, footer, metadata per route, sitemap, robots, halaman 404.

**Acceptance criteria**

- [ ] Satu sumber item navigasi; menu dan footer konsisten.
- [ ] Halaman aktif ditandai di navigasi.
- [ ] Menu berperan sebagai dialog: `aria-modal`, `inert` saat tertutup, focus trap, `Esc` menutup, fokus kembali ke tombol pemicu.
- [ ] Scroll halaman terkunci selama menu terbuka dan smooth scroll dihentikan lalu dipulihkan.
- [ ] Menu menghormati `prefers-reduced-motion`.
- [ ] Footer menampilkan navigasi, detail kontak, dan sosial; menumpuk satu kolom di mobile.
- [x] Setiap route memiliki title dan description.
- [~] ~~Setiap route memiliki canonical dan OG image.~~ **Ditunda 2026-12-08** — butuh origin absolut, dan situs belum punya domain.
- [~] ~~Sitemap memuat seluruh route statis dan tiga studi kasus; robots tersedia.~~ **Ditunda 2026-12-08** — alasan sama: `loc` dan baris `Sitemap:` wajib URL penuh.
- [x] Halaman 404 kustom tersedia (`app/not-found.tsx`, Figma `404` node `1467:393`), memakai mark `Logo404.png`, dengan aksi Home dan "Let's talk via email".
- [x] Halaman 404 menyediakan jalan kembali ke Home: tombol sekunder "Go back home" menaut ke `/` (menggantikan "Retry" reload, desain menyesuaikan AC). Tautan Work tetap tidak ada karena frame Figma `404` hanya punya satu aksi sekunder.
- [ ] Tautan eksternal memakai `target` dan `rel` yang aman.

**Ditunda — SEO teknis (2026-12-08).** Canonical, OG image, `sitemap.ts`, dan `robots.ts` **tidak dikerjakan sekarang** karena ketiganya memerlukan origin absolut sementara domain produksi belum ada. Title dan description sudah benar di semua route (terverifikasi di build produksi); `sitemap.xml` dan `robots.txt` saat ini membalas 404. Rencana saat domain tersedia: `metadataBase` + `alternates.canonical` di layout/route, `app/sitemap.ts` diturunkan dari `projects`, `app/robots.ts` menunjuk sitemap, lalu satu aset OG 1200×630.

**Dampak perubahan:** route baru wajib masuk navigasi dan e2e, serta sitemap setelah SEO teknis aktif. Ganti domain berarti memperbarui metadata base, canonical, dan sitemap sekaligus.

### E8 — Motion, Accessibility & Performance

**Tujuan:** pengalaman bergerak yang halus tanpa mengorbankan aksesibilitas dan performa.

**Cakupan:** GSAP, ScrollTrigger, Lenis, reduced motion, audit a11y, budget performa.

**Acceptance criteria**

- [ ] Target WCAG 2.2 AA: urutan heading, focus terlihat, kontras, landmark, alt text, target size.
- [ ] Animasi hanya menyentuh `transform`, `opacity`, dan `clip-path`.
- [ ] `prefers-reduced-motion` mematikan animasi dan scroll effect; semua state akhir langsung diterapkan.
- [ ] Tidak ada layout shift; semua gambar punya dimensi.
- [ ] Budget: LCP < 2,5 detik (mobile), CLS < 0,1, INP < 200 ms, Lighthouse accessibility ≥ 95.
- [ ] Menu dibersihkan saat unmount; tidak ada scroll lock yang bocor.
- [ ] Semua komponen interaktif dapat dioperasikan dengan keyboard.

**Dampak perubahan:** animasi baru wajib menambah story reduced motion dan kasus e2e. Komponen baru wajib melewati audit a11y.

### E9 — Quality, Testing & Release

**Tujuan:** regresi tertangkap sebelum deploy dan perubahan konten mudah diverifikasi.

**Cakupan:** satu seam e2e, script kualitas, CI, preview deploy, smoke test.

**Acceptance criteria**

- [x] Satu suite e2e (Playwright) berjalan terhadap build produksi.
- [x] Script `typecheck` dan `test:e2e` tersedia.
- [x] Gate `lint`, `typecheck`, `build`, dan `e2e` hijau sebelum merge.
- [ ] CI berjalan pada setiap pull request (workflow siap; aktif setelah remote dibuat).
- [ ] Preview deploy tersedia untuk review.
- [ ] Smoke test pasca-deploy memverifikasi route utama.
- [x] Kasus e2e proyek dibangkitkan dari katalog, bukan didaftar manual satu per satu.

**Dampak perubahan:** route baru menambah kasus pada seam yang sama; tidak membuat suite baru.

## User Stories

### E1 — Fondasi, Design System & Model Konten

1. Sebagai pemilik situs, saya ingin semua data kontak dan navigasi tersimpan di satu konfigurasi, agar perubahan cukup dilakukan sekali.
2. Sebagai developer, saya ingin model proyek bertipe ketat, agar kesalahan konten terdeteksi saat build.
3. Sebagai developer, saya ingin slug proyek unik dan tervalidasi, agar tidak ada route yang bertabrakan.
4. Sebagai desainer, saya ingin token warna, tipografi, dan spacing menjadi satu-satunya sumber gaya, agar UI konsisten dengan design system.
5. Sebagai developer, saya ingin komponen section reusable, agar halaman baru tidak menduplikasi layout.
6. Sebagai pemilik situs, saya ingin menambah proyek hanya dengan mengubah data, agar biaya pemeliharaan tetap rendah.
7. Sebagai developer, saya ingin validasi field wajib saat build, agar halaman tidak pernah tampil dengan data kosong.

### E2 — Homepage

8. Sebagai pengunjung, saya ingin homepage memperkenalkan Fairuz dan positioning-nya dalam satu layar, agar saya cepat memahami fokusnya.
9. Sebagai pengunjung, saya ingin melihat karya pilihan di homepage, agar saya mendapat gambaran kualitas kerja.
10. Sebagai pengunjung, saya ingin setiap karya pilihan bisa dibuka ke studi kasus, agar saya bisa membaca detail.
11. Sebagai pengunjung, saya ingin transisi hero ke About terasa halus, agar pengalaman menjelajah nyaman.
12. Sebagai pengunjung dengan reduced motion, saya ingin animasi dimatikan, agar konten tetap nyaman dibaca.
13. Sebagai rekruter, saya ingin CTA menuju About dan Contact, agar saya bisa lanjut tanpa mencari.
14. Sebagai pemilik situs, saya ingin menandai proyek sebagai unggulan, agar homepage dan Work index bisa berbeda.
15. Sebagai pengunjung, saya ingin copy homepage konsisten dengan halaman lain, agar tidak ada informasi yang bertentangan.

### E3 — Work Index

16. Sebagai pengunjung, saya ingin halaman Work menampilkan semua proyek, agar saya bisa membandingkan karya.
17. Sebagai pengunjung, saya ingin urutan karya konsisten dengan kurasi, agar navigasi terasa disengaja.
18. Sebagai pengunjung, saya ingin judul proyek menjadi tautan ke detail, agar mudah membuka studi kasus.
19. Sebagai pengguna keyboard, saya ingin setiap baris karya memiliki satu fokus tautan, agar tidak bingung.
20. Sebagai pembaca layar, saya ingin heading halaman berurutan, agar struktur daftar karya jelas.
21. Sebagai pengunjung, saya ingin empty state saat belum ada proyek, agar halaman tidak terlihat rusak.
22. Sebagai pemilik situs, saya ingin mengatur urutan proyek lewat data, agar kurasi tidak mengubah kode.

### E4 — Project Case Studies

23. Sebagai pengunjung, saya ingin membaca studi kasus Cazbox Supply Management, agar memahami proses desain dashboard.
24. Sebagai pengunjung, saya ingin membaca studi kasus DSAI Hukomonline, agar memahami pekerjaan design system dan AI.
25. Sebagai pengunjung, saya ingin membaca studi kasus BKKBN Mobile Apps, agar memahami redesign untuk pengguna mobile.
26. Sebagai rekruter, saya ingin melihat role, tahun, durasi, dan tim di awal studi kasus, agar konteksnya jelas.
27. Sebagai rekruter, saya ingin masalah, proses, solusi, dan dampak tersusun konsisten, agar kualitas kerja mudah dinilai.
28. Sebagai pengunjung, saya ingin metrik dampak ditampilkan, agar hasil kerja terukur.
29. Sebagai pengunjung, saya ingin studi kasus bisa dibaca berurutan tanpa kehilangan alur, agar saya memahami ceritanya.
30. Sebagai pengunjung, saya ingin berpindah ke proyek berikutnya, agar saya bisa lanjut menjelajah.
31. Sebagai pengunjung, saya ingin slug yang tidak ada menampilkan 404, agar saya tidak menemukan halaman rusak.
32. Sebagai pemilik situs, saya ingin menambah section baru lewat model, agar studi kasus bisa berkembang tanpa mengubah layout.
33. Sebagai pengunjung, saya ingin gambar studi kasus tajam dan tidak bergeser saat dimuat, agar membaca tetap nyaman.
34. Sebagai pengunjung, saya ingin section kosong tidak ditampilkan, agar halaman tidak berisi placeholder yang membingungkan.
35. Sebagai pemilik situs, saya ingin mengganti slug dengan redirect permanen, agar tautan lama tidak rusak.

### E5 — About

36. Sebagai pengunjung, saya ingin halaman About menjelaskan latar belakang dan filosofi, agar saya mengenal Fairuz.
37. Sebagai pengunjung, saya ingin pengalaman kerja tampil sebagai daftar ringkas, agar riwayat mudah dipindai.
38. Sebagai pengunjung, saya ingin tombol Request full CV mudah dijangkau, agar saya bisa meminta riwayat lengkap.
41. Sebagai pemilik situs, saya ingin pengalaman kerja diurutkan otomatis dari yang terbaru, agar tidak perlu mengatur manual.
42. Sebagai pengunjung, saya ingin foto portrait memiliki alt yang deskriptif, agar konteks tetap tersampaikan.

### E6 — Contact

43. Sebagai pengunjung, saya ingin halaman Contact, agar saya tahu cara menghubungi Fairuz.
44. Sebagai rekruter, saya ingin tombol copy email, agar alamat email mudah dipakai.
45. Sebagai pengunjung, saya ingin tautan sosial, agar saya bisa melihat aktivitas profesional.
46. Sebagai pengunjung, saya ingin status ketersediaan, agar saya tahu apakah Fairuz terbuka untuk peluang.
47. Sebagai pengunjung, saya ingin Contact dapat diakses dari menu dan footer, agar tidak tersembunyi.
48. Sebagai pengguna keyboard, saya ingin aksi copy email memberi feedback, agar saya tahu aksi berhasil.
49. Sebagai pembaca layar, saya ingin konfirmasi copy diumumkan, agar saya tidak menebak hasilnya.

### E7 — Navigation, Discovery & SEO

50. Sebagai pengunjung, saya ingin navigasi konsisten di semua halaman, agar saya tidak tersesat.
51. Sebagai pengunjung, saya ingin menu fullscreen bisa ditutup dengan `Esc`, agar cepat.
52. Sebagai pengguna keyboard, saya ingin fokus terkunci di dalam menu, agar tidak keluar tanpa sengaja.
53. Sebagai pembaca layar, saya ingin menu diumumkan sebagai dialog, agar konteksnya jelas.
54. Sebagai pengunjung, saya ingin halaman aktif ditandai di navigasi, agar saya tahu posisi.
55. Sebagai pengunjung, saya ingin footer berisi navigasi, kontak, dan sosial, agar informasi mudah ditemukan.
56. Sebagai mesin pencari, saya ingin sitemap dan metadata, agar halaman terindeks dengan benar.
57. Sebagai pengunjung, saya ingin halaman 404 yang ramah, agar saya bisa kembali ke konten utama.
58. Sebagai pengunjung, saya ingin tautan eksternal membuka tab baru dengan aman, agar situs saya tidak hilang.

### E8 — Motion, Accessibility & Performance

59. Sebagai pengunjung, saya ingin animasi hanya memakai properti yang murah, agar halaman tetap lancar.
60. Sebagai pengguna keyboard, saya ingin focus ring terlihat, agar saya bisa menjelajah tanpa mouse.
61. Sebagai pembaca layar, saya ingin heading dan landmark berurutan, agar struktur halaman mudah dipahami.
62. Sebagai pengunjung, saya ingin gambar memiliki alt yang bermakna, agar konteks tetap ada.
63. Sebagai pengunjung mobile, saya ingin halaman cepat dan tidak bergeser, agar nyaman digunakan.
64. Sebagai pengguna reduced motion, saya ingin semua animasi dan scroll effect dimatikan, agar tidak memicu ketidaknyamanan.
65. Sebagai pengunjung, saya ingin menu tidak meninggalkan scroll terkunci setelah ditutup, agar halaman bisa digulir kembali.

### E9 — Quality, Testing & Release

66. Sebagai developer, saya ingin satu suite e2e, agar perilaku semua route terverifikasi.
67. Sebagai developer, saya ingin lint, typecheck, build, dan e2e menjadi gate, agar regresi tertangkap sebelum deploy.
68. Sebagai pemilik situs, saya ingin preview deploy, agar perubahan bisa ditinjau sebelum rilis.
69. Sebagai developer, saya ingin smoke test pasca-deploy, agar produksi terverifikasi.
70. Sebagai developer, saya ingin menambah proyek cukup di satu katalog dan satu fixture test, agar pemeliharaan murah.
71. Sebagai developer, saya ingin kasus e2e dibangkitkan dari katalog, agar proyek baru otomatis tercakup.

## Implementation Decisions

- **Stack tetap.** Next.js App Router, React, dan TypeScript strict yang sudah dipakai. Tidak ada migrasi framework.
- **Styling tetap CSS biasa di atas token.** Tidak memakai Tailwind atau UI kit baru. CSS per route boleh ada, tetapi warna, spacing, tipografi, radius, dan motion harus merujuk token.
- **Font tetap dimuat melalui `next/font`.** Inter untuk teks, Anton untuk wordmark dan eyebrow.
- **Konten adalah data bertipe.** Proyek, pengalaman, dan konfigurasi situs berada di modul TypeScript. Tidak ada CMS di v1.
- **Satu konfigurasi situs.** Nama, peran, email, lokasi, sosial, dan item navigasi didefinisikan sekali, lalu dikonsumsi menu, footer, Contact, dan metadata.
- **Satu katalog proyek.** Katalog menggerakkan homepage, Work index, route detail, sitemap, dan pengujian.
- **Model proyek kanonik.** Field: slug, order, featured, client, projectName, cardTitle, caseStudyTitle, summary, year, role, duration, team, stats, media, sections, SEO.
- **Studi kasus adalah daftar section bertipe.** Satu renderer menangani semua varian; section opsional tidak dirender saat data kosong.
- **Routing detail memakai slug.** Tiga slug kanonik sudah ditetapkan. Slug tidak dikenal menghasilkan 404. Rename slug disertai redirect permanen.
- **Urutan editorial memakai `order`.** Hierarki IA tidak menentukan urutan tampilan.
- **Satu sumber navigasi.** Menu dan footer membaca daftar yang sama; Contact menjadi item navigasi, bukan tautan `mailto:` langsung.
- **Contact tanpa backend.** v1 hanya email, sosial, lokasi, status ketersediaan, dan copy email. Form kontak memerlukan epic terpisah.
- **Metadata per route.** Title, description, canonical, dan OG image. Sitemap dan robots dibangkitkan dari daftar route dan katalog.
- **Motion memakai GSAP, ScrollTrigger, dan Lenis** dengan dynamic import. Semua animasi menghormati `prefers-reduced-motion` dan hanya menyentuh transform, opacity, atau clip-path.
- **Ikon memakai Phosphor** (`@phosphor-icons/react`), konsisten dengan komponen yang sudah ada.
- **Aksesibilitas target WCAG 2.2 AA.** Heading berurutan, satu `main`, focus terlihat, menu sebagai dialog, dan alt deskriptif pada media.
- **Gambar memakai `next/image`** dengan dimensi eksplisit, `sizes`, dan prioritas hanya untuk gambar LCP.
- **Tidak ada analytics di v1.**
- **Deploy target Vercel** (preview per pull request, produksi dari branch utama), menunggu repo remote dan CI aktif.
- **Tidak ada breakpoint baru.** Breakpoint mengikuti design system: mobile < 768, tablet 768–1199, desktop ≥ 1200.

## Testing Decisions

**Apa yang membuat tes baik**

Tes hanya memverifikasi perilaku eksternal yang dilihat pengguna: URL, heading yang tampil, tujuan tautan, dialog yang terbuka/tertutup, feedback copy, halaman 404, dan metadata. Tes tidak memeriksa nilai token, geometri piksel, struktur komponen internal, atau timeline GSAP.

**Seam tunggal**

Satu seam di level route: Playwright end-to-end terhadap build produksi (`build` lalu `start`). Ini seam tertinggi yang tersedia dan menutup halaman, navigasi, metadata, serta perilaku menu tanpa menambah unit test yang rapuh.

**Cakupan**

- Homepage, Work index, tiga studi kasus, About, Contact, dan 404.
- Navigasi menu dan footer dari setiap halaman.
- Menu: buka, fokus masuk, `Esc`, fokus kembali, scroll terkunci lalu pulih.
- Contact: copy email dan fallback `mailto:`.
- Metadata: title dan description unik per route.
- Mode `prefers-reduced-motion`: konten dan state akhir tetap tampil.
- Audit aksesibilitas otomatis (axe) pada setiap route, ditambah assertion keyboard.

**Data pengujian**

Kasus proyek dibangkitkan dari katalog proyek, sehingga proyek baru otomatis tercakup tanpa mendaftar ulang. Fixture hanya berisi data yang sudah tervalidasi oleh model.

**Pengecualian: tidak ada lagi**

Aturan axe `color-contrast` dulu dikecualikan; sejak v1.1.22 ia **aktif** dan lima route wajib lolos tanpa pengecualian. Audit 2026-12-04 mengukur pelanggaran nyata: `/` **0**, `/works` 2, `/about` 8, Cazbox **41**, DSAI **55** — dan **semuanya berakar pada satu token**: `--color-text-secondary` (`--color-neutral-08` `#8A8A8A`) memberi rasio **3.45:1** di atas putih, di bawah 4.5:1 yang diminta axe untuk teks 20px. `design.md` mencatat `neutral-08` sebagai "teks sekunder di atas putih", jadi nilainya berasal dari mockup Figma. Keputusan desain 2026-12-04: chrome web naik satu langkah ke `neutral-09` (`#6D6D6D`, 5.17:1) — tetap monokrom, primitive Figma tidak diubah. Permukaan ber-tint memakai `--color-text-on-tint` (`neutral-10`) dan `--color-status-live` dinaikkan ke `#D92D20`. Penyelewengan ini didokumentasikan di `design.md` §2 sebagai deviasi sadar dari mockup.

**Prior art**

Suite e2e Playwright sudah tersedia di `tests/e2e` (11 spec, 187 kasus lulus / 17 skip pada 2026-12-04). Struktur kasus, pola navigasi, dan assertion menjadi prior art untuk kasus baru.

**Gate**

`lint`, `typecheck`, `build`, dan `e2e` wajib hijau sebelum merge. Pemeriksaan manual tetap diperlukan untuk fidelity visual terhadap mockup dan rasa animasi.

## Out of Scope

- CMS, admin panel, atau editor konten.
- Backend form kontak, pengiriman email transaksional, atau penyimpanan pesan.
- Autentikasi dan area privat.
- Analytics, tracking, heatmap, dan A/B testing.
- Blog, newsletter, komentar, dan fitur komunitas.
- Pencarian, filter, dan sorting lanjutan pada Work index.
- Internasionalisasi dan konten multi-bahasa.
- Toggle dark mode sebagai preferensi pengguna; tema gelap hanya konteks section.
- E-commerce, pembayaran, dan booking.
- 3D, WebGL, atau animasi canvas kustom.
- Visual regression testing otomatis pada v1.
- Migrasi stack, Tailwind, UI kit baru, atau design system baru.
- Redesign visual di luar token dan panduan design system.
- Optimasi SEO tingkat lanjut (structured data lengkap, hreflang).

## Further Notes

### Baseline codebase

| Area | Kondisi saat ini | Gap terhadap IA |
| --- | --- | --- |
| Homepage | Hero, ringkasan About, Selected Works, footer | Copy dari model konten; kartu Selected Works menaut ke detail |
| Work index | Tiga baris karya dari katalog | Heading `h1` → `h2`; tiap baris tertaut ke detail (kecuali yang `locked`) |
| Studi kasus | Cazbox Supply Management dan DSAI sebagai halaman dari katalog | BKKBN belum ada |
| About | Intro, portrait, biografi, tombol Request full CV, daftar pengalaman | Biografi dari model konten; audit a11y dasar sudah tercakup e2e |
| Contact | Tautan `mailto:` langsung di menu dan footer | Selesai — tanpa halaman, sesuai keputusan 2026-12-08 |
| Konten | Konfigurasi situs, katalog karya, dan pengalaman sudah bertipe | `heroPhotos` masih inline di `hero.tsx`; copy dekoratif `case-study-next.tsx` masih hard-coded |
| Design system | Token, dokumen, dan pemetaan font sudah ada | Perlu aturan governance saat menambah komponen |
| Motion | GSAP, ScrollTrigger, Lenis; reduced motion ditangani | Utang `0.01ms !important` global belum dicabut |
| SEO | Title dan description di semua route; halaman 404 kustom dari Figma `404` (1467:393) | Canonical, OG image, sitemap, robots **ditunda** sampai ada domain |
| A11y | Focus visible, menu dialog, `inert`; audit axe pada lima route termasuk DSAI; `color-contrast` aktif | Audit manual menyeluruh (200% zoom, RTL) belum |
| Tes | Suite e2e Playwright + axe, 187 kasus lulus | Visual regression dan helper bersama belum |
| CI/deploy | Workflow CI siap; git remote sudah ada (`vairuzvadhil/portofolio-fairuz-fadhil`) | Preview dan smoke test dikerjakan terakhir, setelah semua selesai |
| Aset studi kasus | 25 gambar dashboard sudah dipublikasikan | Terpetakan ke katalog untuk Cazbox + DSAI; BKKBN belum |

### Design & Mockup Dependencies

Situs mengikuti IA, tetapi belum semua node memiliki mockup. Implementasi halaman baru ditahan sampai desain tersedia; dokumentasi dan halaman yang sudah ada tetap dikerjakan.

| Epic | Halaman | Mockup yang dibutuhkan | Status |
| --- | --- | --- | --- |
| E4 | Tiga studi kasus | Cazbox (436:1339) dan DSAI (674:857) sudah ada; BKKBN masih menunggu desktop + mobile, struktur section, dan aset | Partial |
| E4 | Tautan "Back to Work" pada studi kasus | Belum ada frame. `CaseStudyNext` sudah ada, tetapi tidak ada acuan desain untuk arah sebaliknya | Blocked (mockup) |
| E7 | SEO teknis (canonical, OG, sitemap, robots) | Bukan mockup — menunggu **domain produksi**. Semua field ini butuh origin absolut | Blocked (domain) |
| E9 | Preview deploy, smoke test, CI aktif | Bukan mockup — dikerjakan setelah seluruh pekerjaan lain selesai | Not started |

E6 **tidak lagi terdaftar di sini**: Contact diputuskan sebagai tautan `mailto:`
tanpa halaman (2026-12-08), sehingga tidak ada mockup yang ditunggu.

Aturan:

- Jangan membuat layout baru berdasarkan asumsi. Jika konten sudah tersedia tetapi desain belum, tulis kontennya di model terlebih dahulu.
- Mockup mengikuti token dan prinsip design system. Pola baru harus ditambahkan ke design system sebelum implementasi.
- Saat mockup tersedia: perbarui status epic, acceptance criteria, dan changelog.

### Phase 0 — Tanpa Mockup Baru

Pekerjaan yang bisa dijalankan sekarang, tanpa menunggu desain halaman baru:

1. **Dokumentasi** — jaga PRD, design system, dan `AGENTS.md` tetap sinkron.
2. **E1** — konfigurasi situs dan model konten kanonik.
3. **E9** — script typecheck, Playwright, dan gate lint/typecheck/build/e2e untuk route yang sudah ada.
4. **E3** — perbaiki hierarki heading; tautan detail disiapkan setelah E4.
5. **E5** — selesai: biografi dari model konten, tombol Request full CV, daftar pengalaman sesuai Figma.
6. **E4** — halaman DSAI dibangun dari Figma `Study Case - DSAI` (674:857); tinggal memindahkan kontennya ke katalog proyek dan menambah kasus e2e.
7. **E7** — 404 kustom **selesai**. SEO teknis (canonical, OG, sitemap, robots) **ditunda** sampai ada domain.
8. **E8** — audit heading, keyboard, reduced motion, dan performa halaman yang sudah ada.
9. **E9** — preview deploy dan smoke test **dikerjakan terakhir**, setelah seluruh pekerjaan lain selesai.

E2, E4 (DSAI), dan E5 sudah berfungsi; sisa pekerjaan adalah memindahkan copy ke model dan polish, tercatat di E2/E4/E5/E8.

### Definition of Done (berlaku untuk semua epic)

- [ ] Acceptance criteria epic terpenuhi.
- [ ] `lint`, `typecheck`, `build`, dan `e2e` hijau.
- [ ] Diperiksa pada mobile, tablet, dan desktop sesuai breakpoint design system.
- [ ] Keyboard, focus, dan `prefers-reduced-motion` diverifikasi.
- [ ] Metadata, canonical, dan alt text sesuai.
- [ ] Dokumentasi epic dan changelog diperbarui.

### Change Playbook

**1. Menambah proyek**

1. Tambahkan entri katalog: slug, order, featured, client, projectName, cardTitle, caseStudyTitle, summary, year, role, duration, team, stats, media, sections, SEO.
2. Tambahkan aset gambar ke folder publik dan isi dimensi serta alt.
3. Verifikasi route detail, tautan dari homepage dan Work index, serta sitemap.
4. Tambahkan fixture bila ada data khusus; kasus e2e umum otomatis tercakup.
5. Perbarui changelog dan status E4.

**2. Mengganti nama atau slug proyek**

1. Ubah slug di katalog.
2. Tambahkan redirect permanen dari slug lama.
3. Perbarui tautan internal dan sitemap.
4. Jalankan e2e; pastikan tidak ada 404 baru.

**3. Mengubah copy global**

1. Ubah konfigurasi situs untuk email, sosial, lokasi, dan navigasi.
2. Ubah katalog atau model pengalaman untuk copy spesifik halaman.
3. Jangan menyalin string ke JSX.
4. Verifikasi semua konsumen: menu, footer, Contact, metadata.

**4. Menambah section studi kasus**

1. Tambahkan varian section ke model.
2. Tambahkan renderer untuk varian tersebut.
3. Tambahkan story dan kasus e2e.
4. Pastikan section opsional tidak dirender saat kosong.
5. Perbarui dokumentasi epic E4.

**5. Mengubah token atau visual**

1. Ubah token terlebih dahulu, lalu dokumen design system.
2. Ganti pemakaian nilai hard-coded di komponen.
3. Audit kontras dan focus state.
4. Verifikasi ketiga breakpoint dan mode reduced motion.

**6. Menambah route atau halaman**

1. Perbarui pohon IA dan tabel pemetaan.
2. Tambahkan ke navigasi dan sitemap.
3. Tentukan epic pemilik dan acceptance criteria.
4. Tambahkan kasus e2e pada seam yang sama.

**7. Menutup epic**

1. Centang acceptance criteria.
2. Jalankan seluruh gate.
3. Tandai status `Done` di tabel ringkasan.
4. Catat perubahan di changelog.

### PRD Governance

- **Versi mengikuti semver.** Mayor untuk perubahan IA atau kontrak konten; minor untuk epic/story baru; patch untuk klarifikasi.
- **ID stabil.** Epic dan story yang dihapus tidak dipakai ulang; tandai `Deprecated` bila perlu.
- **Satu pull request = satu epic atau satu story.** Acceptance criteria menjadi checklist review.
- **AC berisi perilaku, bukan implementasi.** Detail teknis boleh berubah tanpa mengubah AC.
- **Perubahan konten tidak boleh mengubah layout.** Jika harus, itu perubahan epic dan harus disetujui.

### Open Decisions

| # | Keputusan | Rekomendasi | Status |
| --- | --- | --- | --- |
| 1 | Contact form di v1 | Tanpa form; email + copy + `mailto:` | Sementara |
| 2 | Sumber konten jangka panjang | Modul TypeScript; CMS hanya jika volume konten naik | Sementara |
| 3 | Target deploy | Vercel, preview per PR | Perlu konfirmasi |
| 4 | Pemetaan nama dan slug proyek | Ikuti tabel penamaan kanonik | Perlu konfirmasi |
| 5 | Seam pengujian | Satu suite Playwright e2e | Perlu konfirmasi |
| 6 | Urutan karya | Pertahankan urutan editorial saat ini via `order` | Sementara |

### Changelog

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.1.43 | 2026-12-14 | **Google Tag Manager dipasang di seluruh route.** Container `GTM-MSSLQV3G` dimuat dari root layout `app/layout.tsx` lewat `next/script` dengan strategi `beforeInteractive` — `gtm.js` + skrip `dataLayer`/`gtag('js')` inline, tanpa menambah dependency runtime (`@next/third-parties` tidak dipakai). Root layout berlaku untuk semua route, jadi tepat satu tag per halaman; Next memuat `gtm.js` dari `<head>` sebelum hidrasi. ID disimpan sebagai data di `components/site-config.ts` (`site.analytics.googleTagManagerId`), bukan literal di JSX, mengikuti aturan konten sebagai data. Tag analytics di dalam container (termasuk GA4) dikonfigurasi dari GTM, jadi tidak ada `gtag('config')` di kode. Gate: `lint`/`typecheck`/`build` bersih. |
| 1.1.42 | 2026-12-10 | **Hero mobile mengikuti frame Figma `Section` (1510:2700); garis kolom dihapus.** Arahan pemilik: tanpa garis di mobile, tata letak sesuai Figma, animasi sama seperti desktop — di mobile hanya peletakan yang berbeda. **Frame acuan:** 440x1517, kolom konten 392. Urutan turun: 03 kanan (y80), 01 kiri (y123), eyebrow/headline/CTA, 04 kanan (y623), 02 kiri (y834), 05 tengah (y1034), catatan kanan (y1285). **Perubahan CSS (blok `max-width: 767px`):** `.hero`/`.hero-stage` jadi alur (`height: auto`, stage statis, tanpa pin), `.hero-canvas` kolom flex, dan lebar tiap plat = porsi kolom 392 (12.8% / 29.1% / 29.3% / 23.2% / 29.3% / 22.2%) dengan ritme vertikal Figma 48/8/50/43/95/161. `align-self` disentuh eksplisit karena sisa aturan breakpoint 1023px sempat mendorong 01 dan 02 ke kanan. Dua garis `.hero-canvas::before/::after` dihapus. **Animasi:** bahasa geraknya sama dengan desktop (plat naik lalu memudar), tetapi karena frame ponsel satu kolom panjang, tiap plat mendapat gilirannya sendiri saat melintas layar (`start: top 92%`, `end: bottom top`, `scrub: 1`). Plat yang sudah terlihat saat halaman mendarat dimulai dalam keadaan diam dan hanya exit-nya yang di-scrub (`start: top top`), supaya tidak tampak separuh transparan di layar pertama. Permukaan memutih setelah plat terakhir lewat. Terukur: tinggi hero 1434 px di 390, 0 overflow, 0 plat yang tumpang tindih; saat load 01/03/04/02 `opacity 1`, 05 dan catatan 0 lalu naik masuk. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **251 lulus** (19 skip). |
| 1.1.41 | 2026-12-10 | **Hero mobile: track tiga kolom ala referensi, dan scrub diperlambat.** Arahan pemilik (setelah usulan "plate di bawah layar" dibatalkan lewat revert `d9f4366`): pertahankan pin 100svh, cukup perbaiki **penempatan** dan **kecepatan**. Rujukan: `creativegiants.art` — tiga kolom dengan garis pemisah halus, satu gambar di atas teks, sisanya tersebar di bawah dengan jarak lega. **Terukur sebelumnya (390x844):** empat plate (b 565, d 505, e 676, note 745) berdesakan di bawah teks, dengan dua plate merentang dua baris sehingga saling bertumpuk. **Perubahan CSS (hanya blok `max-width: 767px`):** `grid-template-rows: 1fr auto 1fr 1fr` dengan area `"a a c" / "t t t" / "b . d" / "e . n"` — dua plate di atas, dua tepat di bawah teks, dua di dasar; tidak ada lagi rentang baris ganda. `a` dipusatkan di atas headline, `c` di kanan atas. Dua garis pemisah kolom ditambahkan lewat `.hero-canvas::before/::after` memakai `--color-border-inverse` (tanpa nilai warna literal). **Kecepatan:** `.hero` pada ponsel (khusus `prefers-reduced-motion: no-preference`) dinaikkan 180svh menjadi 230svh, sehingga jarak scrub 675 px menjadi **1097 px** (+62%), jadi plate keluar lebih lambat untuk gerakan scroll yang sama. Terukur: 6 plate, **0 pasangan bertumpuk**, layar pertama tetap memuat teks + 01/03. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **251 lulus** (19 skip). |
| 1.1.39 | 2026-12-10 | **Hero studi kasus beranimasi pada kunjungan langsung (cold load).** Keluhan: di Vercel, membuka `/works/cazbox-supply-management` atau `/works/hukomonline-dsai` langsung membuat hero tidak naik dari bawah, sedangkan refresh beranimasi. **Akar masalah (diukur, bukan ditebak):** hero memakai `next/image` dengan `priority`, sehingga kunjungan pertama meminta `/_next/image` membangun file teroptimasi — diukur butuh ~2,2 s. Tween rise berjalan 1,1 s sejak mount, jadi **55 frame gerakan habis sebelum artwork bisa dilukis**; gambar lalu muncul sudah di posisi akhir, yang terbaca sebagai "tidak ada animasi". Refresh cepat karena berkas itu sudah ter-cache. **Perbaikan:** `components/scroll-motion.tsx` kini menahan pose awal sampai artwork benar-benar bisa dilukis (`img.decode()`), lalu bermain; gate kurtain tetap berlaku untuk navigasi klien, jadi keduanya digabung (main hanya bila **painted ∧ lifted**). Dua batas waktu menjaga hero tak pernah tertinggal tak terlihat: `ART_READY_MS` 2500 ms untuk artwork dan `CURTAIN_FALLBACK_MS` 2000 ms untuk event kurtain. Cleanup membatalkan kedua timer dan mengembalikan style seperti sebelumnya. **Tes:** kasus baru `the cazbox hero rise waits for its artwork on a cold load` menunda `/_next/image` 1,2 s lalu membaca pose tepat saat artwork mendarat — **terbukti gagal** tanpa perbaikan (`opacity 1`, artinya tween sudah selesai) dan lulus setelahnya (`opacity ≤ 0,05`, `y > 200`). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **251 lulus** (19 skip). |
| 1.1.38 | 2026-12-10 | **TOC studi kasus disamakan penuh dengan Figma.** Masukan pemilik: warna teks beberapa elemen studi kasus tidak sesuai Figma — disebut TOC, eyebrow, metadata; lalu ditegaskan "pada toc di studycase, disamakan saja dari figma". **Yang diukur (bukan ditebak):** nilai di file `PORTOOO` node `57:106` adalah `neutral-06 #B9B9B9` (caption TOC Cazbox), `neutral-07 #A8A8A8` (caption TOC DSAI, eyebrow, section label), dan `neutral-08 #8A8A8A` (tautan TOC, label metadata, body); kontrasnya **1.96:1 / 2.38:1 / 3.45:1** di atas putih, semuanya di bawah 5.17:1 milik `--color-text-secondary` (`neutral-09`) yang dipakai sebelumnya. Typeface sudah sesuai (Plus Jakarta Sans Label/12, line-height 18, letter-spacing 0), begitu pula gap 14 dan jarak caption→daftar 16. **Keputusan pemilik:** kolom TOC memakai warna Figma apa adanya — caption per-route (`neutral-06` Cazbox, `neutral-07` DSAI), tautan tidak aktif `neutral-08`, tautan aktif `neutral-11`. Eyebrow, label metadata, ringkasan, dan body tetap `neutral-09` (5.17:1) karena itu teks yang dibaca berurutan. **Perubahan:** token `--color-text-decorative: var(--color-neutral-08)` untuk baris TOC, dan token komponen `--cs-toc-caption` (default `neutral-07`, di-override `neutral-06` di sheet route Cazbox) di `app/works/case-study.css`; dipakai `.cs-toc__label` dan `.cs-toc__list a` — tanpa nilai literal di JSX/TSX. `.cs-toc` tidak pernah berada di bawah `.theme-dark`, jadi tidak perlu re-declare tema. **Gate aksesibilitas:** `color-contrast` **tidak** dinonaktifkan global; `tests/e2e/support/contrast-exemption.ts` membuang hanya pelanggaran yang id-nya `color-contrast` **dan** elemennya cocok `.cs-toc__label` atau `.cs-toc__list a`, sehingga node lain yang gagal tetap memerahkan scan. **Tes:** `tests/e2e/case-study-toc-label.spec.ts` mengunci caption `rgb(185,185,185)` (Cazbox) / `rgb(168,168,168)` (DSAI), tautan aktif `rgb(50,50,50)`, tautan tidak aktif `rgb(138,138,138)`, serta memastikan eyebrow dan label metadata tetap `rgb(109,109,109)` — gagal sebelum perubahan. Deviasi dicatat di `design system/design.md` §Catatan kontras. |
| 1.1.37 | 2026-12-10 | **Entrance hero studi kasus kini berjalan saat klik proyek, bukan hanya setelah refresh.** Keluhan dua: (1) dari `/works`, klik baris Cazbox → halaman studi kasus, animasi hero tidak berjalan, sedangkan refresh membuatnya berjalan; (2) di hero DSAI, ilustrasi hanya **sebagian** muncul dan tidak ada gerakan dari bawah ke atas. **Akar masalah (diukur di production build, bukan dari bacaan CSS):** tween-nya selalu jalan, tetapi `components/page-transition.tsx` menaikkan kurtain gelap **sebelum** router mendorong rute tujuan, jadi halaman tujuan ter-mount **di balik kurtain opak**. Tween "rise from below" dimulai langsung saat mount sehingga hilang di balik tirai: saat kurtain terangkat (opacity < 0,1) Cazbox sudah di `opacity 0,70 / y 118` (dari 392), dan pada DSAI keenam pelat sudah di `op [0,69, 0,54, 0,36, 0,12, 0, 0]` — chip, tooltip, dan input **belum pernah terlihat**. Pada refresh tidak ada kurtain, jadi tween mulai dari `opacity 0 / y 392` dan seluruh stagger terlihat. **Perbaikan:** `components/page-transition.tsx` menerbitkan fase kurtain di `<html data-curtain>` (`covering` → `waiting` → `revealing`) dan menembakkan event `site:curtain-settled` tepat saat kurtain menjadi transparan; `components/scroll-motion.tsx` memasang pose awal (`opacity 0`, `y` di bawah tepi bawah hero) lalu **menahan** tween sampai event itu datang, dengan fallback timer 2 s agar artwork tak pernah tertinggal tak terlihat bila event hilang. `autoAlpha` diganti `opacity` saja — `autoAlpha` ikut menyetel `visibility: hidden` sehingga artwork keluar dari accessibility tree selama menunggu (Prinsip V); `visibility` kini tetap `visible`. Di bawah `prefers-reduced-motion` guard `gsap.matchMedia` tidak pernah menjalankan tween sama sekali, jadi artwork tampil utuh tanpa gerakan. **Tes:** `tests/e2e/case-study-hero-entrance.spec.ts` (4 kasus) memasang pengamat **sebelum** klik dan merekam pose hero pada frame pertama saat kurtain transparan — yang diuji adalah pose awal, bukan mid-flight (terbukti gagal pada perilaku lama: Cazbox `opacity 0,83`, DSAI `opacity 0,83` saat kurtain terangkat). **Terukur di browser (production build, `localhost:3300`):** Cazbox nav = 41 state animasi dan reload = 41 state, pose awal identik (`y 392`); DSAI nav = 65 state dan reload = 65 state, keenam pelat mulai dari `y 372/395/303/274/311/186` dengan `opacity 0`. Screenshot saat tirai terangkat dilihat: Cazbox dan DSAI sama-sama masih kosong, persis seperti refresh. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **247 lulus** (17 skip). |
| 1.1.36 | 2026-12-09 | **Jarak hero Cazbox ke navbar di mobile kini sama dengan DSAI.** Keluhan: di tampilan mobile, ilustrasi hero `Study Case - Dashboard` Cazbox menempel ke navbar, terlalu dekat. Penyebabnya nilai bersama `.cs-hero { padding-top: 72px }` di `app/works/case-study.css` — navbar fixed 80 px (`--layout-header-height`), jadi artwork mulai di y=72, **di atas** tepi bawah navbar (80); ruang yang benar-benar bersih hanya 8 px, dan tween GSAP "rise from below" (`components/scroll-motion.tsx`) menambah ruang kosong saat motion berjalan. Hero DSAI sudah menanganinya di sheet route-nya (`padding: 104px 0 32px` = 80 navbar + 24px udara); Cazbox tidak punya override sehingga tetap 72/0. Perbaikan: blok `@media (max-width: 767px)` baru di `app/works/cazbox-supply-management/case-study.css` dengan `.case-study--cazbox-supply-management .cs-hero { padding: 104px 0 0 }` — ter-scope route (Konstitusi III), tanpa nilai desain baru. **Bawah tetap 0, bukan 32 seperti DSAI:** screenshot Cazbox bukan kolase mengambang — ia harus tetap menempel di tepi bawah hero agar gradasi bawah (`::after` 94 px) meredupkannya ke gradient, dan itu yang dijaga tes `hero screenshot emerges from the bottom edge into place` (kebocoran awal: gap 32 px, gagal). **Tes:** `case-study hero drops to the mobile padding` di `tests/e2e/mobile-layout.spec.ts` diubah dari "Cazbox memakai padding bersama (≤72/0)" menjadi "Cazbox menyamai jarak DSAI": padding-top ≥ tinggi navbar (80) dan padding-bottom tetap 0. Terukur di browser pada `/works/cazbox-supply-management`: 320/375/390 → jarak navbar→media **24 px** (identik dengan `/works/hukomonline-dsai`), 768 → 16 px, overflow horizontal 0 di semua lebar. Screenshot 320/375/390 dilihat: navbar → ilustrasi → gradasi bawah, sama seperti DSAI. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **239 lulus** (17 skip). |
| 1.1.35 | 2026-12-09 | **404: "Retry" diganti tautan "Go back home".** AC E7 lama meminta jalan kembali ke Home/Work, desain Figma `404` (1467:393) memakai Retry + email — keputusan pemilik: desain yang menyesuaikan AC, bukan sebaliknya. Aksi sekunder kini `<Link href="/">` berlabel "Go back home" di `app/not-found.tsx`, copy di `not-found-content.ts` (`actions.home`), sehingga satu klik mengembalikan pengunjung ke beranda alih-alih reload URL yang toh tetap 404. `components/not-found-retry.tsx` dihapus (tidak ada pemakai lain). Kedua AC 404 di E7 kini tercentang; tautan Work tidak ditambahkan karena frame hanya punya satu aksi sekunder. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` hijau. |
| 1.1.34 | 2026-12-08 | **Utang teknis #1, #6, #7, #10, #11 ditutup — daftar 12 item kini nol.** **(1) #1 (P1) — override motion global dihapus:** `@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important } }` di `app/site.css` dibuang. Pola itu dilarang Konstitusi V (membuat sebagian transisi menyentak dan tak bisa menyatakan "tanpa animasi"). Keempat transisi spasial — header slide (`.site-header`), menu-link lift (`.menu-link`), chevron rotate (`.cs-mobile-toc__chevron`), panel mobile TOC (`.cs-mobile-toc__panel`) — dipindah ke `@media (prefers-reduced-motion: no-preference)` di rule pemiliknya; transisi non-motion (opacity, warna, background, border) tetap hidup tanpa guard, sesuai Konstitusi V ("transisi non-motion tetap aktif"). Audit parser (comment-aware, ikut `@media`): 5 deklarasi transisi spasial, semua ber-guard, 0 liar. Tes regresi baru `tests/e2e/reduced-motion.spec.ts` (3 kasus × 2 project) **terbukti gagal** saat override lama + transisi tak ter-guard dikembalikan (3/3 merah), lulus setelah perbaikan (6/6). **(2) #6 — `works-data.ts` 1160 → 118 baris:** dipecah empat modul, dependensi satu arah katalog → konten → model: `case-study-model.ts` (171 baris: tipe + `CS_*_SIZES`), `case-study-dsai.ts` (469), `case-study-cazbox.ts` (448), `works-data.ts` (118: katalog + `getProject`/`getNextCaseStudy`). Pemindahan verbatim, diverifikasi 0 baris kode hilang (satu-satunya beda: dua `export` ditambahkan); tipe tak terpakai tidak lagi di-re-export. **(3) #7 — copy dekoratif keluar dari JSX:** `heroPhotos` sudah pindah ke `home-content.ts` (`hero.photos`, `HeroPhoto[]`); sisa literal `"Next Work:"` (`case-study-next.tsx`) + fallback `"Table of contents"` (`case-study-toc.tsx`) dipindah ke `case-study-content.ts` (`next.label`, `toc.fallbackLabel`); render diverifikasi identik lewat HTML server-render. **(4) #10 — helper tes bersama:** dibuat `tests/e2e/support/geometry.ts` (`expectNoHorizontalOverflow` toleransi 1 px + `measureHorizontalOverflow`); keenam spec memakainya, 0 assertion `scrollWidth <= clientWidth` mentah tersisa di luar helper (tadinya 15 salinan). **(5) #11 — `HOLDS Playground (Sementara)/` sudah dihapus pemilik** (diverifikasi tidak ada). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **237 lulus** (17 skip), 0 gagal. Verifikasi visual 1440 px normal vs reduced: konten identik (tak bergantung animasi), di reduced About langsung tercapai tanpa runway sticky, warna header benar di permukaan terang. |
| 1.1.33 | 2026-12-08 | **Utang teknis #8 dan #12 ditutup.** **(1) #8 — style `.cs-*`:** audit parser ketiga sheet studi kasus (comment-aware, selector di dalam `@media` ikut dihitung) menemukan **satu** selector liar tersisa: `.cs-stills` di blok mobile `app/works/hukomonline-dsai/case-study.css:130`, berdiri sendiri di samping twin-nya `#context-documentation .cs-stills` yang deklarasinya identik. Selector tak ter-scope itu dihapus; twin ber-scope tetap menang lewat spesifisitas, bukan urutan chunk. Setelahnya **0** selector `.cs-*` tak ter-scope di kedua sheet route — Cazbox 4 rujukan (semua ter-scope), DSAI 19 (semua ter-scope). Block style renderer tetap di satu sheet bersama `app/works/case-study.css`. Terukur di browser pada `/works/hukomonline-dsai`: mobile 375 → 1 kolom 321 px, gap 24 px, margin-top 56 px; mobile 320 → 1 kolom 266 px; desktop 1440 → 2 kolom 482.5 px, gap 32 px, margin-top 152 px; overflow horizontal 0 di semua lebar. Screenshot 375 px dilihat: dua still tersusun ke bawah (token JSON gelap di atas, panel DESIGN.md di bawah). **(2) #12 — pohon skill terduplikasi:** `agent/` (4.3 M, 323 file) dihapus setelah audit checksum: keempat video byte-identik dengan aset yang sudah disajikan (`agent/ai-workflow-motion.mp4` = `asset/studycase/dsai/key-insight.mp4` = padanan `public/`; `animasi-komponen.mp4` = `contextual-gap.mp4`; `explainer-dsai.mp4` = `project-origin.mp4`; `explainer-komponen.mp4` = `component-catalog-translation.mp4`), 18 skill isinya identik dengan `.agents/skills` (beda hanya gaya frontmatter — versi `.agents/skills` lebih baru: blok `description: |` satu baris + `disable-model-invocation`), dan nol referensi dari repo (bukan symlink, bukan di `.gitignore`, bukan di `eslint.config.mjs`, tak ada import). Satu store nyata tersisa: `.agents/skills/` (19 skill); `.claude/skills/*` (19 symlink) dan `.commandcode/skills/*` (18 symlink) tetap sebagai jalur discovery menuju `.agents/skills`, sedangkan 11 direktori nyata milik Command Code (`speckit-*`, `find-skills`, `extract-design-system`) tidak disentuh. Verifikasi: 37 symlink terbaca, 0 rusak; 19/19/29 `SKILL.md` terjangkau per pohon. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **231 lulus** (17 skip), 0 gagal. |
| 1.1.32 | 2026-12-08 | **Keputusan pemilik situs atas empat epic + halaman 404 selesai.** **(1) E6 Contact → `Selesai`:** Contact tidak dibangun sebagai halaman; item nav di menu dan footer langsung `mailto:${site.email}`, terverifikasi di `site-config.ts:18` dan tidak ada route `/contact`. Blokir mockup gugur karena tidak ada halaman yang ditunggu; AC halaman dipindah ke daftar **Deprecated** (tidak dihapus). Pohon IA, tabel IA, ringkasan epic, dan tabel dependensi disinkronkan. **(2) E4 tetap `Partial`/blocked:** BKKBN masih menunggu mockup. **(3) E7 SEO teknis ditunda:** canonical, OG image, `sitemap.ts`, dan `robots.ts` butuh origin absolut dan domain belum ada — terverifikasi `sitemap.xml`/`robots.txt` membalas 404, sementara title+description sudah benar di kelima route. AC-nya ditandai `Ditunda`, bukan dicabut, berikut rencana saat domain tersedia. **(4) "Back to Work" → `Blocked (mockup)`:** belum ada dan belum perlu; Next Work sudah jalan lewat `CaseStudyNext`. **(5) E9 dikerjakan terakhir:** preview deploy dan smoke test menunggu semua pekerjaan lain selesai. **(6) 404 kustom selesai:** `app/not-found.tsx` dari Figma `404` (node `1467:393`), mark `Logo404.png`, aksi Retry + "Let's talk via email"; AC "slug tak dikenal menampilkan 404" dicentang. Satu AC 404 **belum** terpenuhi dan dicatat apa adanya: AC lama meminta jalan kembali ke Home/Work, sedangkan desain Figma memakai Retry + email — perlu keputusan mana yang menyesuaikan. Tanpa perubahan kode pada entri ini. |
| 1.1.31 | 2026-12-07 | **Pelat hero desktop tidak lagi mepet navbar.** Regresi dari 1.1.30: blok kolase ditengahkan di seluruh viewport, jadi di jendela pendek (`01` = 109 px, sekitar 1440×649) tepi atas `01` jatuh di **y=8** sementara navbar berakhir di **y=80** — pelat 72 px di belakang bar. Di file `208:60`, `01` diklem di y=168, yaitu 88 px di bawah navbar 80 px. Perbaikan: yang ditengahkan kini blok kolase **di dalam pita di bawah navbar** (dari tepi bawah header ke tepi bawah viewport, inset 8 px di tiap ujung), bukan seluruh viewport. `--hero-k` dikurangi tinggi header, `(100svh − header − 16 − 228) / 678`, dan `--hero-copy-y` menjadi `(100svh + header)/2 − 106px·k`. Terukur: `01` selalu ≥ 88 px (8 px di bawah navbar) di 1440×649/800/900, 1512×982, 1280×700; 1440×1203 tetap 110 px karena `k` = 1. **Tes:** `hero collage stays centred and clears the stage` diperketat jadi `hero collage stays centred in its band and clears the navbar` — kini mengukur pusat relatif **pita di bawah header**, dan menuntut `top ≥ headerBottom + 6`. **Terbukti gagal** sebelum perbaikan (`blockCentre` 40 vs ≤8 di 1440×1203; `top` 8 vs ≥86). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **223 lulus** (17 skip). |
| 1.1.30 | 2026-12-07 | **Pelat hero desktop dibesarkan ke ukuran Figma; yang ditengahkan kini blok kolase, bukan copy.** Keluhan: "dimensi img pada hero kekecilan". Penyebabnya bukan transkripsi — offset dan lebar pelat sudah persis file (`208:60`) — melainkan `--hero-k`: karena copy dipusatkan di display, seluruh kolase harus menyusut agar muat satu layar, dan di 1440×900 hanya tersisa **72%** Figma (01 = 132 px dari 183). Pembacaan ulang node `208:60` menunjukkan blok kolase (tepi atas `01` → tepi bawah `note`) hampir simetris di kanvasnya: 168 px di atas `01`, 129 px di bawah `note`; copy sendiri di 42,8% tinggi kanvas. Jadi yang benar ditengahkan adalah **bloknya**, bukan copy. `--hero-k` sekarang `min(1, (100svh − 16px − 228px) / 678px, lebar)` — `228` adalah tinggi copy yang tak pernah diskalakan, blok setinggi 906 px pada `k` = 1 = 233 (01) + 228 (copy) + 445 (note), dan `678` bagian yang ikut berskala. Copy duduk di `var(--hero-copy-y)` = `50% − 106px·k`, kompensasi asimetri 01-di-atas / note-di-bawah; keenam `top` pelat memakai variabel itu, bukan `50%` lagi. Hasil terukur: 1440×900 **97%** (01 = 177 px), 1440×800 82%, 1512×982 dan 1440×1203 **100%**, tidak ada pelat terpotong di semua ukuran. **Tes:** `hero copy sits in the middle of the display` diganti `hero collage stays centred and clears the stage` — mengunci pusat blok ≤8 px dari pusat viewport, copy terangkat di atas pusat, dan tak ada pelat keluar panggung, di 1440×1203/900/1280×800/1024×768. Tes offset Figma di 1440×1203 tetap lulus tanpa diubah karena offset-nya relatif terhadap copy. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **223 lulus** (17 skip). |
| 1.1.29 | 2026-12-07 | **Ukuran pelat hero disatukan jadi satu unit, dari desktop sampai mobile.** Penempatan sudah benar (1.1.28), tapi ukurannya masih dikarang per breakpoint: `84% / 52% / 68% / 72%` di tablet, `92% / 52% / 74% / 72%` di ponsel, dan `140 / 64 / 112 / 140 / 140 / 104 px` di ≤1099 — semuanya ditulis tangan, bukan turunan dari file. Akibatnya hierarki Figma hilang (di tablet `02` jadi sebesar `01`, dan `04` justru lebih kecil dari `01`, padahal di file `04`/`05` adalah yang terbesar) dan ukuran melompat 2,4× di batas 1024 (250 px → 102 px). Kini setiap lebar di bawah 1024 adalah lebar frame Figma (`a` 183, `b` 146, `c` 80, `d` 185, `e` 185, `note` 139) dikali satu variabel `--hero-u`. `--hero-u` = nilai terkecil dari: `1` (tidak pernah lebih besar dari file), lebar sel (185 boleh mengisi 94% satu sel), dan anggaran tinggi (kolom terpanjang grid tiga kolom = 144 + 269 + 139 = 552 px Figma di sekitar copy 228 + padding 128 + gap 64) — batas tinggi inilah yang mencegah `04` melampaui barisnya dan bertabrakan dengan `note` di 1023 px, sekaligus menyambungkan ukuran di batas 1024 karena desktop memakai anggaran tinggi yang sama. Tabel lebar per-breakpoint dihapus seluruhnya; blok ≤1099 px ikut dibuang. Hero pendek (≤767 px & ≤700 px tinggi) memakai lebar saja tanpa batas tinggi, karena di sana hero mengalir, bukan di-pin. **Tes:** dua tes baru — `hero scales every plate from one unit, so Figma's size order survives` (skala tiap pelat harus sama dalam 2% di 8 lebar, urutan 04/05 > 01 > 02 > 03, dan skala di 320/390 harus jelas lebih kecil dari 1440) dan `hero plate size does not step across the 1024 boundary` (beda 1023 vs 1025 < 25%). Tes pertama **terbukti gagal** saat lebar dikembalikan ke px tetap (skala 1 vs 0,575 yang diharapkan), tes kedua **terbukti gagal** dengan tabel lama (183 px → 102 px). Terukur di 16 lebar (1440/1366/1280/1100/1024/1023/834/768/600/430/414/390/375/360/320 × 2 tinggi): 0 pelat di luar margin, 0 menimpa copy, 0 bertumpuk — termasuk 1023 yang sebelumnya `d`/`note` bertumpuk. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **223 lulus** (17 skip). |
| 1.1.28 | 2026-12-07 | **Posisi kolase hero desktop kini diambil dari Figma, bukan diturunkan dari mobile.** Revisi atas 1.1.27: sebaran desktop masih dikarang dengan hati (grid tiga pita + offset margin), padahal acuan yang benar adalah file desainnya sendiri. Acuan dikoreksi ke Figma **"Beranda" node `208:60`** (PORTOOO): kanvas 1440, margin 120, blok copy 582×228, keenam pelat menggantung pada jarak tetap dari blok copy — zigzag yang memakai keempat kolom. Di desktop (≥1024px), `.hero-canvas` berhenti menjadi grid: `.hero-text` dipusatkan absolut, tiap `.hero-photo` diposisikan absolut dari tepi blok copy dengan offset Figma (`a` −3/233, `c` 607/150, `b` −308/99, `e` 302/332, `d` 707/350, `note` −105/534) dan lebar dari frame (`183/80/146/185/185/139`). **Deviasi yang diminta eksplisit:** copy **ditengahkan di display** (Figma menaruhnya di 33% tinggi kanvas); agar kolase tetap muat satu layar, semua ukuran dan jarak dikalikan satu variabel `--hero-k = min(1, …)` yang dihitung dari ruang di sekitar copy, sehingga komposisi selalu skala seragam file — 1:1 pada display setinggi kanvas Figma, menyusut bersama di layar pendek, dan tidak pernah lebih besar dari Figma. Mobile/tablet **tidak berubah** (tetap grid tiga kolom). **Tes:** `hero spreads plates inward instead of lining them up on two sides` (lemah — mengukur pusat pelat, lulus juga di layout lama) diganti dua tes baru: **`desktop collage reproduces the Figma plate offsets`** mengunci tiap offset pelat relatif blok copy dan lebarnya (±2px) di 1440×1203, dan **`hero copy sits in the middle of the display`** menuntut pusat copy ≤1px dari pusat viewport di 1440×1203/1440×900/1280×800/1024×768. Keduanya **terbukti gagal 4/4** saat blok desktop dinonaktifkan (offset meleset, copy bergeser 156px), lulus saat dipasang. Terukur di browser 1024/1280/1440 (1203/900/720) + 768/390/320: 0 pelat di luar margin, 0 menimpa copy, 0 pelat bertumpuk, 0 overflow horizontal. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **219 lulus** (17 skip). |
| 1.1.27 | 2026-12-07 | **Sebaran kolase hero diperluas ke kolom dalam.** Sebaran mobile sudah benar, tapi desktop masih membaca sebagai dua rail kiri-kanan: dengan `a t t c / b t t d / e t t n`, copy memegang dua kolom tengah sehingga pelat hanya bisa menghuni kolom 1 dan 4, dan kedua rail itu simetris. Referensi (creativegiants) justru menaruh pelat di kolom dalam juga — ada foto di atas dan di bawah copy, di dalam margin, bukan hanya di tepi. Grid desktop kini tiga pita dengan pita atas dan bawah bebas di keempat kolom: `"a c . ." / "b t t d" / ". n e ."`; copy tetap memegang `t` (dua kolom tengah, pita tengah) sehingga tabrakan tetap mustahil secara konstruksi. Pelat `a`, `c`, `n`, `e` mengisi kolom dalam dengan `justify-self` ke arah tengah, dan tiap pelat diberi `align-self` + margin vertikal berbeda (`c` 96 px, `d` 48 px, `b`/`note` 24–32 px) supaya tidak terbaca sebagai baris yang dirata. Konsekuensi yang dijaga: margin vertikal itu **di-reset** (`margin-block: 0`) di breakpoint ≤1023 dan ≤767, karena pada grid tiga kolom ia mendorong pelat menabrak copy — terukur sebagai `d/note` bertumpuk di 768/390/360 dan `b` menimpa copy di 360 sebelum reset. Mobile tidak berubah sama sekali. **Tes:** `hero plates never cross the layout margin or the copy` kini juga mengunci **pelat vs pelat** (pasangan `id/id` yang beririsan), dan tes baru **`hero spreads plates inward instead of lining them up on two sides`** menuntut ≥2 pelat berpusat di separuh tengah kanvas — terbukti gagal (0) pada grid dua-rail lama, lulus (3) pada grid baru. Terukur di browser 320/360/390/768/1024/1280/1440: 0 pelat di luar margin, 0 pelat menimpa copy, 0 pelat bertumpuk, 0 overflow horizontal. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **217 lulus** (17 skip). |
| 1.1.26 | 2026-12-04 | **Hero beranda di-pin lagi: copy diam, warna berubah, pelat keluar satu per satu.** Revisi atas 1.1.25, yang salah menarik kesimpulan: "pembatas yang memotong" dilaporkan sebagai *divider*, padahal mekanismenya adalah panel About menimpa hero yang dulu `sticky`. Solusinya bukan melepas pin, karena tanpa pin copy ikut tergulir dan tidak ada transisi warna sama sekali — persis keluhan baru. Riset ulang referensi lewat browser (Webflow/GSAP/Lenis) memastikan creativegiants **memang** mem-pin: `.home-hero_bottom { position: sticky; top: 0; height: 100svh }` di dalam `section_home-hero { height: 140svh }`. Perbaikan: `.hero` jadi runway `180svh`, `.hero-stage` baru memegang `sticky; top: 0; 100svh; overflow: hidden`; `overflow: hidden` **tidak boleh** di `.hero` karena leluhur ber-overflow non-visible mematikan `sticky`. Warna latar dipindah ke `.hero` (di belakang panggung) sehingga transisi dan probe navbar `readSurface` membaca satu sumber. Timeline kini berjalan sepanjang jarak pin (`hero height − 100svh`), bukan `bottom top`: **(a) copy tidak lagi dianimasikan keluar** — ia tetap di tempat, lalu **berbalik warna** tepat saat permukaan memutih (headline/eyebrow → `neutral-11`, CTA → isi `neutral-12` + label `neutral-00`), bukan memudar; **(b) pelat tetap keluar satu per satu** sebelum warna mulai (`stagger` 0,1, warna di `0.95`). **Sebaran:** `grid-template-areas` dirancang ulang — copy memegang dua kolom tengah, tiap pelat mendapat **barisnya sendiri** di kolom luar (kiri/kanan bergantian: `a t t c / b t t d / e t t n`); baris `auto` + `align-content: space-between` membuat viewport pendek memampatkan jarak alih-alih meluber. Ini memperbaiki dua bug nyata yang terukur: `d`/`note` bertumpuk di ≥1024 dan copy menyempit jadi ~106 px di ponsel (dulu hanya menempati kolom tengah). **Lebih penting:** dulu pelat memakai lebar `px` mati di dalam sel `1fr`, sehingga di 320×568 ia meluber keluar grid **dan melewati margin** — keluhan "foto melewati grid/margin". Semua pelat sekarang lahir di dalam `--layout-margin-inline`. Di ponsel pendek (≤700 px tinggi) hero **tidak** di-pin — sama seperti referensi yang `top: auto` di ponsel — panggung mengalir `min-height: 100svh`, headline turun ke H3, dan timeline memakai jarak scrub minimum setengah viewport agar exit tidak melompat. **Tes:** `home.spec.ts` diperbarui — `rolls away one by one` kini menurunkan jarak dari tinggi hero − viewport; tes baru **`hero copy stays pinned while the plates leave`** (copy bergeser ≤1 px di tengah pin, **terbukti gagal**: 288 px saat `sticky` dilepas) dan **`hero plates never cross the layout margin or the copy`** (5 lebar, **terbukti gagal** saat satu pelat didorong ke `60vw`); `clears before the surface turns white` kini juga mengunci warna headline `rgb(50,50,50)` di akhir; `About does not cut across the copy` diubah ke geometri panggung, bukan titik temu hero/About. Terukur di browser 320/360/390/768/1024/1280/1440: 0 tumpang-tindih, 0 pelat di luar margin, 0 overflow horizontal; copy `y` tetap 364 di 1440 sementara opacity pelat 0,19/0,58/0,96/1,00 di sy=150; permukaan 20→255 hanya setelah semua pelat 0. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **215 lulus** (17 skip). |
| 1.1.25 | 2026-12-04 | **Hero beranda disusun ulang mengikuti creativegiants: sebaran + exit bertahap.** Empat keluhan. **(1) Pelat hilang serentak saat scroll:** exit dulu `stagger: 0.02` (praktis bersamaan); kini `stagger: 0.1` dengan `ease: none`, jadi tiap pelat bergulir keluar satu per satu. **(2) CTA ber-outline:** `border: 1px solid neutral-11` dihapus → pill putih polos seperti tombol nav referensi. **(3) Pelat baru muncul setelah scroll:** state pra-JS `.hero-photo { opacity: 0; translateY(28px) }` **dihapus**, jadi keenam pelat langsung tampil saat load; tween entry juga dihapus. **(4) Ada pembatas yang memotong:** bukan garis CSS, melainkan tepi panel About yang menimpa hero `sticky` (`margin-bottom: 40vh`). Hero kini `position: relative` setinggi **150svh** (175svh mobile) tanpa `margin-bottom`, sehingga About menyusul di aliran normal dan tidak ada tepi panel yang mengiris copy. **Sebaran:** grid 4 kolom (3 di bawah 1024px) memakai `grid-template-areas` bernama, tiap pelat `align-self` + offset vertikal berbeda — bukan dua band rata, mengikuti cara referensi menyebar foto. Copy dipaku `top: 50svh` (di ≤767px kembali ke aliran grid karena kotaknya bisa menabrak pelat). Timeline warna dipindah ke `0.95`, **setelah** pelat terakhir pergi; copy tidak lagi dianimasikan (bergulir natural), sehingga tidak ada teks putih di atas putih. `site-header.tsx`: cabang `position: sticky` di `readSurface` dihapus, probe backdrop dipakai untuk semua section. **Tes:** `home.spec.ts` ditulis ulang — collage paints immediately, CTA is a plain fill with no outline, rolls away one by one (sebaran opacity > 0,4 di tengah hero; **terbukti gagal** dengan stagger 0,005), clears before the surface turns white, About does not cut across the copy, scatters instead of stacking in bands; `case-study-model.spec.ts` tak lagi berpremis sticky. Terukur di browser 320/360/390/768/1024/1280/1440: 0 tumpang-tindih, 0 overflow horizontal, copyCenter = viewport center, CTA `borderTopWidth` 0. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **209 lulus** (17 skip). |
| 1.1.24 | 2026-12-04 | **Hero beranda: komposisi grid + reveal kolase mengikuti scroll.** Tiga keluhan. **(1) Muncul serentak:** keenam pelat dulu muncul bersamaan saat load; kini satu timeline `scrub` memasukkannya bertahap (urut 01→05→catatan) seiring scroll. Awal tersembunyi dipasang lewat CSS `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)` — tanpa guard itu keenam pelat sempat tampil opacity 1 (~600 ms di dev) lalu disembunyikan GSAP, yaitu kilatan yang justru menjadi keluhan awal. **(2) Nomor mendahului gambar:** tween dulu menyasar `.hero-photo__media`, kini menyasar `.hero-photo` sehingga label nomor ikut bergerak bersama gambarnya. **(3) Pelat bertumpuk (terutama mobile):** posisi `left/top` persentase diganti grid — rail kiri/kanan mengapit kolom copy 582 px di ≥1024 px, menumpuk tiga kolom × tiga baris di bawahnya; setiap pelat memegang selnya sendiri sehingga tidak mungkin menimpa copy atau pelat lain. Keenam pelat tetap tampil (dua blok `display:none` dihapus); viewport ≤740px dan ≤620px hanya mengecilkan ukuran lewat aturan baru, terukur bebas tumpang-tindih di 320/360/390/412/768/900/1024/1280/1440. **Copy kini bertahan** saat permukaan hero memutih: eyebrow/headline beralih ke `neutral-11`, CTA menjadi tombol gelap `neutral-12`, dan `.hero-fade` turun ke `z-index: 2` (di bawah copy) agar tidak memutihkan teks. Warna timeline dibaca dari token, mengganti `#ffffff` lama. **Kontras:** label "Now" di About dulu menganimasikan opacity teksnya sampai 0,45 → 2,07:1 (di bawah AA, axe gagal intermiten); pulse dipindah ke titik status dekoratif, teks tetap opacity 1. Data kolase dipindah dari JSX ke `homeContent.hero.photos` (utang teknis `heroPhotos` inline lunas); `hero.tsx` kini merender dari model. **Tes:** lima tes baru di `home.spec.ts` (reveal bertahap, nomor di dalam pelat, copy bertahan + CTA gelap, enam pelat utuh di 320×568, state akhir reduced motion) dan tes navbar di `case-study-model.spec.ts` kini menurunkan offset dari posisi `.about` aktual, bukan `1500`/`2400` hardcode. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **200 lulus** (17 skip). |
| 1.1.23 | 2026-12-04 | **Tipe studi kasus disnap ke ramp Figma, desktop + mobile.** Audit `figma_get_status` → file `PORTOOO` (bridge tersambung) lalu baca text style asli node `897:446` (Data Sanitation): **Body 1/20/SemiBold** = 20 px / lh 32. Ternyata **desktop sudah benar** (20/32, 24/36, 44/66, 32/48, 36/54 — semuanya step Figma); yang melenceng adalah **mobile**, yang memakai leading di luar file Figma: `16/26` (Body 2 seharusnya 16/**24**), `22/32`, `30/40`, `32/44`, `38/56`. Body mobile karena itu turun tepat satu step ke **16/24** (Body 2/16), heading & question ke **24/36** (Title/24), title ke **32/48** (H3/32) dengan `≤1199` **36/54** (H2/36), stat ke **32/48**, dan `.cs-points__item` DSAI `20/28` → `20/32`. Deviasi yang memang disengaja — `--cs-deck-line` kartu testimoni Cazbox (26 desktop / 24 mobile, dirapatkan dari 32 agar muat satu viewport) — **dibiarkan** karena sudah tercatat di `design.md` §6. `design.md` §8 mendapat tabel skala tipe responsif studi kasus. Tes regresi baru `dsai-case-study.spec.ts` ("DSAI type stays on the Figma ramp at 1440px / 390px") mengunci setiap pasangan ukuran/leading ada di ramp, dan **terbukti gagal** (11 node `16/26`) saat CSS lama dikembalikan. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **191 lulus** (17 skip). |
| 1.1.22 | 2026-12-04 | **Kontras WCAG AA ditegakkan: `color-contrast` aktif, DSAI masuk scan.** Audit axe atas 5 route menemukan 100+ node teks gagal — `/works` 2, `/about` 8, Cazbox 41, DSAI 55 — **semuanya berakar pada satu token**: `--color-text-secondary` (`neutral-08` `#8A8A8A`) hanya 3.45:1 di atas putih, di bawah 4.5:1 untuk teks badan. Keputusan desain: token semantik dinaikkan ke `neutral-09` (`#6D6D6D`, 5.17:1, tetap monokrom); primitive Figma tidak diubah. Teks di permukaan ber-tint (`.cs-evidence__card` `#E1F0FF`, tooltip `#EEEEEE`) memakai token baru `--color-text-on-tint` (`neutral-10`, 7.06:1) karena `neutral-09` hanya 4.46:1 di sana; `--color-status-live` dinaikkan dari `#FF383B` (3.57:1) ke `#D92D20` (4.83:1). DSAI ditambahkan ke `a11y.spec.ts`, aturan `color-contrast` **dinyalakan** (sebelumnya dikecualikan sejak 1.0.2) → 10 tes hijau tanpa pengecualian. `design.md` §2 + `tokens.json` disinkronkan dengan catatan deviasi sadar dari mockup. Dua tes DSAI yang memaku hex lama kini membaca token. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **187 lulus** (17 skip). |
| 1.1.21 | 2026-12-04 | **Koreksi dokumen basi + audit ulang utang teknis.** Tabel IA (`Peta IA → Route → Epic → Status`) dan tabel `Baseline codebase` masih menandai Homepage "copy belum dari model" dan Cazbox "konten hard-coded, belum tertaut" — padahal keduanya sudah selesai (copy dari `home-content.ts`, kartu Selected Works menaut + memfilter `featured`, dua studi kasus membaca katalog lewat `case-study-page.tsx`). Kedua tabel disinkronkan dengan kondisi kode dan brief. `docs/code-and-testing-standards.md` naik ke v1.0.1: 12 butir utang diaudit ulang — **#2** (hex quote dulu hardcoded) dan **#3** (`.cs-deck` `opacity: 0`) sudah **lunas**; **#9** dikoreksi (slug tak dikenal membalas **404**, bukan 500 — tak ada route dinamis `[slug]`, jadi gap sebenarnya hanya 404 belum dikustom); **#12** dikoreksi (`.claude/skills/*` sepenuhnya symlink ke `.agents/skills/*`, bukan salinan keempat); **#6** diperbarui (1151 baris) dan **#10** (15× di 6 spec). Tanpa perubahan kode. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **185 lulus** (17 skip). |
| 1.1.20 | 2026-12-03 | **Ritme antar-section studi kasus dipisahkan dari jarak dalam section.** Di tablet (≤1099) dan mobile (≤767) jarak antar-section diturunkan ke 152 px / 88 px — **persis sama** dengan jarak blok terbesar *di dalam* satu section, sehingga batas section tak lagi terbaca dan pembaca tidak merasa masuk babak baru saat scroll. Acuan Figma `Frame 204` (`itemSpacing 352`) menjaga batas section ≈2.3× jarak blok di dalamnya (40/80/152). Token baru `--cs-section-rhythm` menggantikan angka literal di `app/works/case-study.css` + kedua sheet route: 352 px desktop, 320 px `≤1199` (2.1×), 248 px `≤767` (2.8×). `--cs-section-rhythm` juga menggerakkan `.cs-section`, `.cs-next`, `.cs-solution`, dan `#project-origin`. Tercatat di `tokens.json` (component.case-study) + `design.md` §6.11. Tes regresi baru `case-study.spec.ts` ("case-study sections keep a gap wider than any gap inside them") mengunci jarak antar-section ≥2× jarak terbesar di dalam section di 390 & 768 px, dan **terbukti gagal** (88 < 128) dengan CSS lama. Beranda/works/about sudah memenuhi aturan ini (diaudit: batas 96–405 px vs blok dalam 24–32 px), jadi tidak diubah. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **185 lulus** (17 skip). |
| 1.1.19 | 2026-12-03 | **Foto portrait menu memakai aset yang sama dengan beranda.** Portrait menu navbar (`components/site-menu.tsx`) masih memakai `/asset/selfie.jpg` sementara pelat beranda memakai `/asset/beranda-fotoprofile.png`; kini keduanya berbagi `beranda-fotoprofile.png`. Karena rasio aset beranda 203:253 (dengan bingkai pink tergambar di dalam gambar), frame `.menu-overlay__portrait-media` diubah dari `9 / 16` (`object-fit: cover`, yang akan memotong bingkai) ke `203 / 253` dengan `object-fit: contain`; lebarnya dipertahankan (140px, plus pengecilan untuk viewport pendek). Background container (`--color-background-muted` `#eeeeee`) dihapus — tiga sudut PNG transparan sehingga latar terang itu bocor sebagai "fill putih" di atas overlay gelap. Tes baru di `navigation.spec.ts` membandingkan `src` portrait menu dengan pelat beranda. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **183 lulus** (17 skip). |
| 1.1.18 | 2026-12-03 | **Transisi antar-halaman + bug scroll ke dasar saat pindah rute.** Dua permintaan. **(1) Kurtain fade (motion.dev):** komponen baru `components/page-transition.tsx` menutupi viewport dengan panel `neutral-12` (`.page-curtain`, z-index 95 — di atas konten & header, di bawah menu fullscreen 100) saat rute internal berubah, lalu membukanya. Klik ditangkap di fase capture dan `preventDefault` (bukan `stopPropagation`, supaya Lenis tetap menerima klik) — `next/link` batal di `defaultPrevented`, jadi router hanya dipanggil dari `router.push` setelah cover naik; tanpa itu halaman tujuan sempat terlihat sebelum kurtain. Push digerakkan timer (bukan callback animasi) karena rAF berhenti di tab tersembunyi. Dikecualikan: tautan eksternal, tab baru, `download`, tombol modifier, path sama, dan tautan di dalam menu fullscreen (overlay punya animasi tutupnya sendiri). `prefers-reduced-motion` melewati kurtain sepenuhnya. Durasi mengikuti `--motion-ease-standard` (cover 280ms, reveal 450ms). **(2) Bug scroll:** saat Lenis masih meluncur (`.lenis-scrolling`), `scrollTo(0,0)` bawaan Next ditulis ulang oleh animasi Lenis yang masih jalan (terukur 0 → 1296 → 1800), sehingga halaman tujuan membuka di **dasar** halaman — persis keluhan "langsung ke bagian terakhir". Next 16 tidak lagi memaksa `scroll-behavior: auto` saat navigasi (lihat `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`). Perbaikan: `Lenis({ stopInertiaOnNavigate: true })` + helper `resetScrollPosition()` dipanggil tepat sebelum `router.push` (layar sudah tertutup kurtain, jadi lompatan tak terlihat). Tes baru di `navigation.spec.ts`: rute internal mulai dari atas (gagal tanpanya — dapat 13264/14760), kurtain tak pernah menerima klik (`pointer-events: none`, `aria-hidden`, opacity 0 saat diam), dan reduced-motion tetap mulai dari atas tanpa kurtain. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **181 lulus** (17 skip). |
| 1.1.17 | 2026-12-03 | **Tiga bug navbar menu.** (1) **Logo + tombol Close hilang saat menu dibuka ulang.** Timeline close menutup `.menu-overlay__top` dengan `autoAlpha: 0`, menyisakan inline `visibility: hidden` yang tak pernah dibersihkan timeline open (yang hanya menganimasikan `opacity`) — jadi buka kedua menampilkan header kosong. Kini timeline close memakai `opacity: 0` saja; `autoAlpha: 0` pada overlay sendiri sudah menyembunyikan seluruh tree. (2) **Warna tombol salah setelah pilih menu/ganti rute.** Efek surface header hanya bergantung `[isCaseStudy]`, jadi ganti antar-rute sejenis (`/` → `/works` → `/about`) tak memicu `syncSurface()` — label putih tertinggal di halaman terang sampai ada scroll. Kini `syncSurface()` jalan saat `pathname` berubah, dan satu `MutationObserver` (`childList` + `subtree` pada `document.body`, seumur komponen) memicu sync ulang saat Next menukar isi halaman di `.page-stack` — race `pathname` mendahului DOM (muncul di build produksi, bukan `next dev`). (3) **Warna tombol salah setelah tutup menu.** Saat menu terbuka, halaman ditandai `inert` dan ditutup overlay, sehingga `elementsFromPoint` tak bisa melihat hero — probe jatuh ke `<body>` (putih) dan surface hero terang jadi salah. Kini probe menahan bacaan (`menuOpenRef`) selama menu terbuka dan menyinkron ulang pada `site:menu-close`; `site-menu` melepas `inert` **sebelum** mengumumkan close. Tes baru di `navigation.spec.ts`: header tetap punya logo + tombol Close di tiap buka, surface mengikuti rute yang dipilih, dan surface bertahan saat menu dibuka/ditutup (termasuk `resize` saat terbuka). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **175 lulus** (17 skip). |
| 1.1.16 | 2026-12-03 | **Tautan sosial navbar & footer menunjuk profil asli.** `site.social` di `components/site-config.ts` masih generik (`threads.com`, `linkedin.com`); kini Threads `https://www.threads.com/@frzfdhl` dan LinkedIn `https://www.linkedin.com/in/fairuzfadhil`. Menu navbar dan footer sama-sama membaca `site.social`, jadi satu sumber. Tes `navigation.spec.ts` diperluas: Threads memakai URL baru dan LinkedIn ditambahkan. |
| 1.1.15 | 2026-12-03 | **Koreksi: setiap img showcase kembali punya pembungkus container.** Perubahan 1.1.14 membuat tiap panel "memeluk rasio aset" dan crop mengisi tepi (`--cs-media-ratio` + `inset: 0`), sehingga crop bleed ke tepi panel dan surface `neutral-01` hilang — tidak ada container yang membungkus img. Aturan mobile dikembalikan agar sama dengan desktop: panel memakai rasio panel Figma + penempatan `box`, sehingga surface `neutral-01` membungkus tiap crop dengan margin terlihat (terukur 27–56px di 390px; 12 panel, overflow 0). Pair menumpuk satu kolom pada `488.5×500.5` (bukan persegi), empat panel penuh tetap lanskap (1.305–2.012). `--cs-media-ratio` yang tak terpakai dicabut dari renderer. Tes `showcase panels hug their screenshot and fill edge to edge` diganti `each showcase panel frames its screenshot in a visible container` (margin tiap sumbu > 6px, tanpa spill). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.14 | 2026-12-03 | **Mobile: semua panel showcase Solution memenuhi container.** Di HP desktop dipakai apa adanya, sehingga crop yang ditempatkan lewat `box` hanya mengisi ~74–85% lebar panel: dashboard terlihat mengambang kecil di dalam bingkai `neutral-01` lebar (panel penuh ber-letterbox horizontal, pair di dalam kotak persegi) — tidak konsisten dengan section/preview yang memanjang proporsional. Tiap panel kini memeluk rasio asetnya sendiri (`--cs-media-ratio`, dikirim renderer berdampingan dengan `--cs-shot-ratio`) dan crop mengisi container sampai tepi (`inset: 0` + `object-fit: cover`); keempat panel penuh tetap lebar dan proporsional (rasio 1.305–2.012), tidak dipaksa persegi. Terukur 12 panel: `panelR ≈ natR`, fill `100×100`, overflow 0. Tes mobile diganti `showcase panels hug their screenshot and fill edge to edge` (rasio panel ≈ rasio aset ±2%, fill > 0.99, tanpa spill). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.13 | 2026-12-03 | **Galeri Solution: surface seragam + perbaikan crop pair di mobile.** Dua cacat setelah rebuild crop-dalam-panel: (1) warna container tidak konsisten — tujuh panel memakai radial `Rectangle 48`, lima panel solid `neutral-01`; semua panel kini `neutral-01` dan token `--case-study-showcase-surface` dicabut bersama field `surface` untuk galeri ini. (2) crop pair kepotong di mobile — panel persegi `365×365` tapi `img` tumbuh sampai `365×450` karena `place-items: center` membuat `height: 100%` resolve ke `auto`, lalu `overflow: hidden` memotongnya; kini `position: absolute; inset: 0` + `object-fit: contain` mengunci crop di dalam kotak. Tes mobile diperluas: tiap `img` tidak boleh melebihi panelnya (≤1px), terbukti gagal sebelum perbaikan. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.12 | 2026-12-03 | **Mobile: empat panel Solution penuh tetap proporsional, tidak lagi persegi.** Aturan mobile lama menjadikan semua panel galeri 1:1. Empat panel **penuh** (step 1–4) adalah crop lanskap lebar (rasio 1.305–2.012); dipaksa persegi mereka mengecil jadi kotak letterbox dan screenshot terlihat kepotong. Kini hanya **pair** yang persegi (`336×336`); panel penuh mempertahankan rasio Figma (`997×644` → `336×217`, `997×500` → `336×168`) dan penempatan `box`-nya, proporsional seperti chart di section overview. Tes `every showcase panel is a square on a phone` diganti `showcase pairs square up but full panels keep their landscape ratio`. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.11 | 2026-12-03 | **Galeri Solution Cazbox disamakan Figma: crop dalam panel, bukan panel utuh.** Set `dashboard-terbaru` ternyata berisi **crop dalam** panel (mis. `Dashboard1 1` 736×564 = 3× `solution-overview` 2208×1692), bukan gambar panel penuh. Renderer sebelumnya merender crop itu seolah panel utuh, sehingga gradient `Rectangle 48` tidak muncul dan penempatan meleset. Kini panel dibangun di CSS dengan rasio Figma — `997×644` (step 1–2), `997×500` (step 3–4), pair `488.5×500.5` — dan crop ditempatkan lewat `CaseStudyMedia.box` (persen) + `.cs-shot__media--boxed`. Token baru `--case-study-showcase-surface` (radial `neutral-02`→`03`→`01`) dipakai `CaseStudyMedia.surface: "gradient"` pada tujuh panel yang di Figma memakai `Rectangle 48`; lima panel solid tetap `neutral-01`. Field `panel`/`box`/`surface` ditambahkan ke `CaseStudyMedia` dan tercatat di `design.md` §6.10 + `tokens.json`. Tes "overview previews sit where Figma draws them" (box belum punya rule CSS) kini hijau. Cleanup: `overview-chart/-dashboard/-disbursement.png` (sisa pra-perbaikan) dan duplikat sumber `Highlighting submissions that require review.png` dihapus; publik dashboard 23 berkas, seluruhnya terpakai. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.10 | 2026-12-03 | **Autoplay carousel deck 15s → 25s.** Satu kutipan penuh butuh waktu baca lebih lega, jadi `AUTOPLAY_MS` dinaikkan ke 25000; fallback CSS `--cs-deck-duration` ikut `25000ms`. Progress bar tetap satu penggerak dengan kartu (`animationend`), jadi durasi bar dan kartu tak mungkin melenceng. Tes "the active slide is a 25s progress bar with a Phosphor pause icon" memperbarui nama + asersi durasi (`"25s"`). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.9 | 2026-12-03 | **Deck kartu jadi compact; carousel terlihat di desktop maupun mobile.** Kartu Figma setinggi aslinya (kartu depan 630px, dua kartu belakang 773–807px karena punya 4 paragraf) membuat stage terisi 814px dan deck total **950px** — progress bar jatuh di bawah layar laptop (top 954 pada viewport 900). Deck kini memakai token ritme sendiri (`--cs-deck-line` 26px, `--cs-deck-quote-gap` 22px, `--cs-deck-card-pad` 22/22/36) dan stage mengikuti kartu (`--cs-deck-stage` 656px) alih-alih kanvas Figma 814px; jarak stage→kontrol 80px → 40px. Hasil: kartu depan 490px, deck **752px** — seluruh carousel masuk viewport 768px. Di mobile ritme dirapatkan lagi (24px / 16px / 16-16-24) sehingga deck 390px turun 808→714px dan kontrol terlihat. Tes baru "the deck and its controls stay within one laptop viewport"; fixture offset section di `case-study-model.spec.ts` disesuaikan (dua section setelah deck naik 198px). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **169 lulus** (17 skip). |
| 1.1.8 | 2026-12-03 | **Deck kartu di mobile tidak lagi memenuhi layar.** Di HP kartu testimoni dulu `min(100%, 488px)` sehingga membentang dari tepi ke tepi dan kartu belakang menonjol ke luar deck. Sekarang lebar dibatasi dengan ruang tepi: kartu depan `min(92%, 440px)`, dua kartu belakang `min(96%, 452px)` — fan muncul dari **beda lebar** (depan tersempit, belakang lebih lebar, seperti kartu Figma yang dirotasi terbaca lebih lebar), bukan dari offset `x` yang akan memotong sudut di layar 320px. Sudut miring mobile diturunkan `±3/−2°` → `±2/−1.5°` agar sudut miring tidak menyentuh tepi. Terukur di 390px: kartu depan 309×598, margin tepi ~21px (sebelumnya ~0); di 320px margin ~17px; tidak ada overflow horizontal. Tes baru "phone cards keep breathing room and fan by width instead of edge-to-edge". Juga memperbaiki tes fan desktop yang flaky: kartu mount dengan bentuk mobile (x:0) lalu spring ke fan desktop, jadi poll lama (`transform !== none`) lulus di tengah animasi; poll kini menunggu fan benar-benar settle. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **167 lulus** (17 skip). |
| 1.1.7 | 2026-12-03 | **Studi kasus Cazbox: overview & deck disamakan dengan Figma.** **(1) Penempatan overview:** tiga aset tidak lagi `contain` center; Figma `Frame 117` (`616:277`) menaruhnya persis — `preview-01` kotak 400×227 di (45,118), `preview-02` 386×374 di (102,74) flush pojok kanan-bawah, `preview-03` 790×462 di (104,0) flush atas (bukan center 40px). Field baru `CaseStudyMedia.box` (persen panel) + `.cs-chart__panel` memakai `--cs-shot-ratio`; padding inset 103/104 dilepas. **(2) Deck "Understanding the Users" dikoreksi ke Figma `Frame 215`/`Group 146`:** tiga kartu lebar **488** yang **fan ke samping** (depan center; Reviewer +3° geser kiri; Operations −2° geser kanan), bukan tumpukan yang naik tegak; **opacity penuh** (sebelumnya kartu belakang `0.55` sehingga terlihat pudar); kutipan dipecah jadi **paragraf** dengan berat **Light (300)** sesuai Figma, sehingga tinggi kartu 630px mendekati 628px Figma. **(3) Progress bar 15 detik:** carousel bukan dot yang membesar melainkan **track** 98×8 (`#dcdcdc`) + **fill** `#4f4f4f` yang mengisi penuh selama 15s (`animation-play-state` dibekukan saat jeda, bukan direset), dengan 2 dot 8×8; tombol jeda memakai ikon **Phosphor** (`Play`/`Pause`). Bar yang menggerakkan kartu (`animationend`), sehingga bar dan kartu tidak mungkin tak sinkron. Token baru `--font-weight-light`. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **166 lulus** (16 skip). |
| 1.1.6 | 2026-12-02 | **Studi kasus Cazbox: tujuh revisi (aset + motion + geometri).** **(1) Hero naik dari bawah:** media hero Cazbox memakai gerak "muncul dari bawah" yang sama dengan DSAI (`gsap.from` di `scroll-motion.tsx`, `clearProps`); `.cs-hero__media` route di-`overflow: visible` agar batas clip jadi tepi hero, bukan kotak media. **(2) Nama tim:** `Intan Ratna Wulan` → role *Product Manager*, `Stephan Immanuel` → *Product Owner*; tooltip `Nama - Peran` muncul seperti DSAI. **(3) Overview:** pair `preview-01`/`preview-02` (panel 489×448) + chart `preview-03` (panel 997×542) dari `dashboard-terbaru`. **(4) Warna Business Landscape:** copy kuat kini `--color-text-strong` (neutral-11) via token, bukan neutral-08. **(5) The Problem:** kartu `.cs-evidence` dipertahankan (biru-muda, tilt ±4°), track proporsional. **(6) Understanding the Users:** deck kartu ditulis ulang memakai **motion.dev** (`drag` swipe + caret + keyboard), warna solid per role dari token baru (`--color-surface/border/text-quote-merchant/operations/reviewer`), 15s autoplay yang hanya aktif saat deck terlihat (`IntersectionObserver`) dan bisa dijeda (tombol Pause mengikuti Figma `1365:538`). **(7) Solution:** panel showcase diseragamkan dari Figma — single 997×644, pair 488.5×500.5, mobile 1:1. Dependency runtime baru `motion`. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **161 lulus** (15 skip). |
| 1.1.5 | 2026-12-02 | **Override studi kasus menang lewat spesifisitas, bukan urutan chunk.** Bug intermiten: saat langsung membuka `/works/hukomonline-dsai`, kolase hero kadang tampil 1,43× kebesaran. Sebabnya CSS route dan `app/works/case-study.css` bersama dikirim sebagai **chunk terpisah**, dan override route (`.cs-hero`, `.cs-hero__media--dsai`, `.cs-hero__frame`, `--cs-body-gap`, `.cs-step`) hanya **seri** dengan rule bersama pada spesifisitas (0,1,0) — pemenangnya ditentukan chunk mana yang disisipkan browser terakhir, sehingga chunk bersama yang telat membuat media 624px kalah jadi 895px. Renderer kini menambahkan penanda route (`case-study--<slug>`) di `<main>`, dan setiap override route di-scope dengan penanda itu (`.case-study--hukomonline-dsai .cs-hero__media--dsai`, dst.) sehingga menang tanpa bergantung urutan. Terverifikasi dengan memindahkan tiap stylesheet ke akhir `<head>`: sebelum perbaikan media berubah 624→895 dan padding hero 212/104→173/0; sesudahnya nol selisih di DSAI/Cazbox pada 1440/1024/375. Tes regresi "DSAI route overrides survive any stylesheet order" gagal (`Expected 624, Received 895`) terhadap CSS lama. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **146 lulus** (14 skip). |
| 1.1.4 | 2026-12-02 | **Next Work: pratinjau dashboard flush ke dasar panel.** Koreksi dari v1.1.3: pratinjau diberi `padding` + `object-fit: contain` sehingga ter-center, padahal kartu proyek di beranda/works menambatkan dashboard flush ke dasar (`.media-dashboard` left 13.58% / top 19.87% / width 72.83%). Figma Next Work memang sejajar dengan kartu itu (inset bawah ≈ 0). Panel kini membungkus span `.media-<kind>` dan memakai aturan `.media-*` bersama, jadi dashboard duduk flush seperti kartu proyek; token `--next-work-panel-padding-*` dihapus (tak terpakai). Terukur: left 66 / top 63 / bottom 0 (Figma 66 / 62.8 / −0.5). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **144 lulus** (14 skip). |
| 1.1.3 | 2026-12-02 | **Section Next Work: panel penyelimut ilustrasi.** Figma `Frame 210`/`Frame 118` memakai band `neutral-12` (`#141414`) berisi panel `neutral-11` 488×316 yang meng-inset pratinjau; di web band dan media sama-sama `neutral-11` dan gambar `cover` penuh, sehingga panel tak terbaca dan grafik dashboard terpotong. Band kini `--color-background-inverse` (`#141414`), media jadi panel `--next-work-panel-background` (`neutral-11`) dengan padding proporsional 8.2%/13.1% (Figma 40/64 dari panel 488) dan `object-fit: contain` agar pratinjau utuh di tiap lebar. Token baru `--next-work-panel-ratio/padding-*/background` tercatat di `tokens.json` + `design.md` (§6.9). Tes regresi: "next work wraps its preview in a panel inside a darker band". Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **144 lulus** (14 skip). |
| 1.1.2 | 2026-12-02 | **Hero DSAI: titik awal animasi & spacing.** **(1) Clip animasi desktop:** `.cs-hero__media--dsai` (box 212→549) mewarisi `overflow: hidden` dari media bersama, sehingga still yang naik terpotong di tengah gradien (batas hero sebenarnya 653 karena `padding-bottom: 104`). Media kini `overflow: visible` — batas clip diserahkan ke hero (`overflow: hidden`), jadi kolase naik dari tepi bawah hero di tiap lebar. **(2) Spacing mobile:** padding hero mobile dinaikkan `72px 0 0` → `104px 0 32px`; kolase kini 40px dari navbar (dari 8px, sebelumnya tertutup navbar 80px) dan 50px di atas dropdown TOC (dari 18px). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **142 lulus** (14 skip). |
| 1.1.1 | 2026-12-02 | **Empat koreksi lanjutan studi kasus DSAI.** **(1) Hero:** animasi kolase dibatasi vertikal — keenam still naik dari tepi bawah hero (bukan menyebar dari segala arah), dan ilustrasi kini ter-center di setiap lebar (`margin-inline: auto` menggantikan `translateX(85px)` yang hanya pas di 1440; terukur center 720/640/550/450 di 1440/1280/1100/900). **(2) Tooltip metadata:** ditumpuk nama di atas, role di bawah (Figma `tooltip-role` — `#eeeeee` radius 14, padding 12/16, gap 2; nama SemiBold `#4f4f4f`, role Medium `#8a8a8a`). Token `--radius-tooltip: 14px` ditambah. **(3) Hover TOC:** underline sweep kini dibungkus span `.cs-toc__text` sehingga mengikuti lebar teks, bukan lebar baris link. **(4) Kartu Challenge mobile:** rotasi ±4° dipertahankan (menyamai kartu dashboard), dengan inset 12px agar sudut miring tidak memicu overflow horizontal. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **139 lulus** (13 skip). |
| 1.1.0 | 2026-12-02 | **Studi kasus DSAI disamakan dengan Figma `PORTOOO` (9 perubahan).** **(1) Hero berkumpul:** `works-dsai.png` diganti enam still `hero-preview/*` yang beranimasi menyatu saat muat (`gsap.from`, sekali, `clearProps`); kotak hero tetap 624×337 agar offset section tidak bergeser. **(2) Nama tim:** tipe `MetaValue` (`string \| {text, role}`) — nama ter-underline, dan di DSAI hover/fokus memunculkan tooltip `Nama - Peran` mengikuti kursor. **(3) TOC hover:** underline sweep kiri→kanan di TOC desktop & mobile, link aktif dikecualikan. **(4) Kartu Challenge:** tiga kartu 317px, gap 23, fill `#fffcdd`, radius 24, rotasi ±4°, judul Neutral07, isi `--color-text-quote`. **(5) Lede:** "This led me to question" kini 20/32 Regular Neutral08 ter-center. **(6) Container HMW:** `.cs-question--hmw` diberi panel `--color-neutral-01` 793px, radius 24, padding 44. **(7) Stills:** aset diganti `designtoken.png` (surface neutral-11) + `designMD.png` (neutral-01), gap 32. **(8) Panel Token-Driven:** aset di-inset 32px di dalam surface 996×524 (varian `overhang`), tidak lagi terisi penuh. **(9) Next Work:** gambar memakai `next.media` (dashboard asli), sampler hardcode + CSS mati dihapus. Token `--radius-2xl: 24px` ditambah. Offset DSAI `FIGMA_SECTIONS` dihitung ulang dari halaman ter-render (challenge 2927…key-learnings 17793). Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **135 lulus** (11 skip). |
| 1.0.16 | 2026-12-02 | **Foto profil halaman About tidak lagi melar di mobile.** Pada `max-width: 767px` kolomnya jadi satu, dan `.about-intro__portrait` memakai `width: 100%` + `max-width: 386px` sehingga pelatnya membentang penuh — terukur 342×432 di 390px, terlihat besar di samping copy. Ukuran mobile kini disamakan dengan pelat beranda: `width: 203px; max-width: 100%; aspect-ratio: 203 / 253` → terukur 203×253, identik dengan `.about-portrait` di beranda (`.about-intro__portrait` di desktop tetap 285×360, dan tablet 768–1199 tetap 178–263 tanpa perubahan). `sizes` di `about-content.ts` ikut disesuaikan (`(max-width: 767px) 203px, 285px`) agar browser tidak mengunduh bitmap lebih besar dari kotaknya. Tes regresi di `about.spec.ts` ("mobile portrait matches the home plate instead of stretching") membandingkan kedua pelat dan gagal (342 vs 203) saat CSS lama dipakai. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **112 lulus** (10 skip). |
| 1.0.15 | 2026-12-01 | **Scrim TOC tidak lagi memburamkan hero.** Efek sebelumnya memakai `position: fixed; inset: 0` sehingga kurtain menutupi seluruh viewport: saat pengguna baru masuk studi kasus lalu membuka dropdown, hero ikut terblur. Scrim kini di-anchor ke **bar TOC**, bukan viewport — `position: absolute; top: 0; height: 100vh` di dalam root `.cs-mobile-toc` yang `sticky`. Karena bar duduk tepat di bawah hero sebelum menempel, kurtain mulai persis di ujung hero dan ikut bergerak bersama bar sampai terkunci di bawah navbar; terukur scrim 257…1101 dengan hero 0…257 (hero tidak tersentuh), dan tetap `scrimTop === barTop` pada scroll 120/1400/3000. Tes regresi baru di `mobile-layout.spec.ts` mengunci `position: absolute`, `scrimTop ≈ barTop`, dan `scrimTop ≥ heroBottom − 1`; tes itu gagal (dapat `fixed`) saat CSS lama dipakai. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **111 lulus** (9 skip). |
| 1.0.14 | 2026-12-01 | **Dropdown TOC mobile menjadi permukaan yang menonjol.** Divider di bawah `.cs-mobile-toc`/`.cs-mobile-toc__bar` dihapus — garis itu menggandakan garis di bawah navbar. Saat daftar dibuka, sebuah scrim ber-blur (`--overlay-scrim-blur` 6px) dengan tint `neutral-09` 24% (`--overlay-scrim-background`, `color-mix`) menutupi area di belakang bar dan panel, sehingga daftar terbaca terangkat dari artikel; scrim memakai `pointer-events: none` dan `z-index: -1` sehingga klik di luar tetap menutup panel lewat listener dokumen (terverifikasi: klik di luar menutup, `elementFromPoint` di bawah panel mengembalikan `cs-body`). **Animasi tutup disamakan dengan buka:** sebelumnya opacity dan transform memakai durasi berbeda (160ms `ease` vs 320ms) sehingga penutupan terasa mendadak; kini keduanya `--motion-duration-base` + `--motion-ease-standard`, terukur 26 langkah opacity dan `translateY` 0 → −8px pada kedua arah. Catatan build: minifier menyimpan `-webkit-backdrop-filter` dan **membuang** properti standar bila keduanya dideklarasikan, yang membuat blur mati — maka hanya properti tanpa prefix yang ditulis. Tiga tes baru di `tests/e2e/mobile-layout.spec.ts` mengunci ketiadaan divider, blur scrim (opacity 0 → 1, `blur(`, tint 0.24), dan kesamaan `transition-duration`/`transition-property` antara state buka dan tutup. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **110 lulus** (8 skip). |
| 1.0.13 | 2026-12-01 | **Navbar studi kasus berhenti menghilang saat scroll.** Rute `/works/*` kini menahan header di tempatnya, bukan memudarkannya seperti beranda, `/works`, dan `/about`. Begitu hero bergulir lewat, navbar berubah dari transparan menjadi **band putih selebar viewport** dengan fade `--motion-duration-base`; label dan pill Menu ikut berganti ke surface `light` pada saat yang sama, sehingga tidak pernah ada label putih di atas band transparan. Pemicunya `caseStudyFilled()`: TOC menempel di offset sticky-nya (`cs-toc` desktop 104px, `cs-mobile-toc` 80px) **atau** hero sudah lewat di bawah header — dua kondisi karena keduanya tidak persis bersamaan, dan celah di antaranya akan menaruh label putih di atas artikel putih. Band digambar lewat `.site-header::before` selebar `100vw` karena header dibatasi 1440px: latar langsung pada header menyisakan celah transparan di 1920. Mekanisme TOC mobile yang mengejar header (`data-header-hidden`, `translateY`) dihapus karena header kini tidak pernah bergeser. Ruang lingkup dijaga: beranda, `/works`, dan `/about` tetap hide-on-scroll (`data-scrolling`) dan tidak pernah menerima `data-pinned`. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **107 lulus** (5 skip). |
| 1.0.12 | 2026-12-01 | **Studi kasus berhenti menganimasikan kontennya; rekaman yang bergerak.** Reveal `.cs-section`/`.cs-shot__media` dihapus dari `scroll-motion.tsx`, begitu pula fade-in `.cs-deck` (opacity 0 + IntersectionObserver) dan `data-stuck` yang disetel tanpa pemakai CSS — konten kini tergambar sejak awal, jadi tidak ada narasi yang hilang saat observer tidak terpanggil. **Rekaman menggantikan player:** komponen baru `components/case-study-video.tsx` memutar `muted`/`loop`/`playsInline` tanpa `controls`, hanya saat terlihat (IntersectionObserver `rootMargin` 200px) dan berhenti untuk `prefers-reduced-motion`; seluruh video DSAI dan flow Cazbox memakainya. **Geometri media diseragamkan:** wadah aset 997px dengan tinggi mengikuti rasio asli (tidak crop, tidak letterbox) dan radius `--radius-lg` 12px; tinggi panel terkunci (437/500/524/530) dihapus sehingga pita gelap dari `object-fit: contain` di atas panel gelap tidak lagi muncul — terukur lebar 997 dan `gapY` 0–2px untuk 10 video DSAI di 1440. Prop `wrap` (`tall`/`layers`) dihapus dari model, data, dan renderer. **`flow.mp4` Cazbox diperbaiki:** file menyimpan pita hitam 7px terbakar di tepi kanan; dipotong (`crop=1892:1052`, 131 KB → 77 KB) dan rasionya disesuaikan di model. **Offset DSAI bergeser ke bawah dengan sengaja** sejak `variable-architecture` (10592…17737) karena tinggi rekaman kini mengikuti rasio asli, bukan tinggi panel Figma — dicatat di `case-study-model.spec.ts`. **TOC mobile mengikuti navbar:** bar bergeser −80px (`translateY`) begitu header menyembunyikan diri saat scroll dan kembali ketika scroll berhenti, sehingga celah 80px tidak terbuka; `data-header-hidden` hanya disetel saat bar benar-benar menempel. *(Digantikan di v1.0.13: navbar studi kasus kini tidak pernah menyembunyikan diri, jadi mekanisme ini dihapus.)* **Bug lama `/works` diperbaiki:** `.work-row` memakai `autoAlpha` sehingga `visibility: hidden` mengeluarkan link Cazbox dari accessibility tree sampai trigger jalan (flaky, melanggar Prinsip V) — kini `opacity`. `tests/e2e/case-study-media.spec.ts` mengunci autoplay/loop/tanpa-kontrol, radius 12px, dan ketiadaan pita. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **105 lulus** (5 skip). |
| 1.0.11 | 2026-12-01 | **`key-insight.mp4` kini hasil ekspor Figma Motion, bukan konversi manual.** Motion key-insight ternyata timeline Figma (bukan prototype reaction) di `1046:401/402/403` pada frame `Study Case - DSAI`, durasi 6.85 s; API `animations` tidak tersedia di MCP sebelumnya sehingga aset lama dibuat dari rekaman. Ekspor video hanya berjalan pada frame top-level, sedangkan timeline menempel di frame 1440×19352 — jadi `▶ Frame 160` (`1044:2445`) diduplikat sementara ke level page, dirender (`figma_export_animation`, MP4/HIGH/30 fps/1280 px), lalu duplikat dihapus; frame asli dan timeline tidak berubah. Hasil 1280×680 dan 74 KB (sebelumnya 998×530, 141 KB) dengan latar mengikuti fill panel Figma `#f6f6f6`. **Poster** dibuat ulang dari frame 4 s saat ketiga chip settle, menggantikan poster yang berlatar hitam dan menangkap chip "Design Token" di tengah fade. **Pita gelap pada panel `layers` hilang:** `.cs-shot__media` memakai `neutral-11` sementara semua video DSAI berlatar `#f6f6f6`, dan panel dikunci 530px sehingga di bawah 1017px muncul pita 4–88px; panel `layers` kini `neutral-01` sesuai Figma. Gate: `lint`/`typecheck`/`build` bersih, `test:e2e` **99 lulus** (5 skip desktop-only). |
| 1.0.10 | 2026-11-27 | **`AGENTS.md` diisi aturan kerja agen.** Di luar blok auto-generated Next.js, dokumen kini memuat: hierarki aturan (PRD → konstitusi → standar → AGENTS → design.md), urutan baca wajib sebelum menyentuh kode, peta skill beserta batas pemakaiannya, aturan Figma (file dan node acuan, wajib verifikasi bridge dan ukur node), aturan kode per area, aturan testing, aturan verifikasi (kapan klaim dianggap sah), aturan git & dokumentasi, tiga alur kerja, tujuh larangan keras, dan checklist sebelum melapor. Setiap aturan merujuk bug yang sudah benar-benar terjadi di repo ini. |
| 1.0.9 | 2026-11-27 | **Konstitusi proyek dan standar kode/testing ditetapkan.** GitHub Spec Kit dipasang (`uv` + `specify init --integration command-code`) sehingga `.specify/` menyimpan konstitusi, template, skrip, dan workflow; sembilan skill `speckit-*` tersedia. Konstitusi **v1.0.0** di `.specify/memory/constitution.md` memuat 7 prinsip yang diturunkan dari audit codebase — konten sebagai data, token sebagai satu-satunya kosakata styling, satu pemilik per stylesheet, server-first dengan alasan tertulis, motion opsional, tes diturunkan dari model, gate sebelum klaim — plus gate kualitas dan governance. Turunan operasional di `docs/code-and-testing-standards.md`: peta arsitektur + urutan cascade CSS, aturan per area (konten, token, kepemilikan style, komponen, motion), cakupan tes wajib, dan 12 utang teknis terverifikasi. `npm run speckit` menjalankan CLI via `uvx` agar tooling mengikuti `main`. Tidak ada perubahan kode aplikasi; gate tetap hijau. |
| 1.0.8 | 2026-11-27 | **Tombol Menu salah membaca permukaan di beranda.** Hero beranda `position: sticky`, jadi rect-nya tak pernah keluar viewport: probe lama (`hero.bottom < headerHeight/2`) mengira masih di area gelap padahal panel About yang putih sudah menggulir di atasnya — tombol tetap putih dan tak terlihat sampai y≈4000. `readSurface()` kini memakai panel yang benar-benar terlihat di belakang header (`elementsFromPoint` → walk up sampai ada warna yang dilukis), khusus saat hero sticky; di route lain hero tetap acuan. **Gaya permukaan putih diganti pill solid `neutral-12` + label `neutral-00`** (sebelumnya outline `neutral-04`/`neutral-11`), mengikuti nav creativegiants. Dua state gelap tidak berubah. `case-study-model.spec.ts` diperluas: background pill dan tes khusus hero sticky beranda. |
| 1.0.7 | 2026-11-27 | Audit tampilan responsif mobile (320–430px). **Bug urutan cascade:** CSS route dimuat setelah `app/works/case-study.css`, sehingga padding hero desktop (212/104) menang atas 72px bersama — DSAI kini `72px 0 0`. **Cazbox chart** menyisakan inset 103/104 di 390px dan memampatkan gambar jadi 129×58 (kini 288×129); **kartu testimoni** meluap keluar stack 420px karena diposisikan absolut dengan tinggi desktop — di mobile kartu berbagi satu grid cell sehingga stack ikut tumbuh. **DSAI** `#data-sanitation` menyisakan `margin-top: 152px`; **TOC mobile** 553px tidak bisa di-scroll sehingga tautan terakhir tak terjangkau. **Hero beranda** bertabrakan dengan kolase di layar pendek; dua breakpoint tinggi (≤740px, ≤600px) menata ulang kolase. Spasi 152px → 24px dan padding kartu 24px diselaraskan. `tests/e2e/mobile-layout.spec.ts` mengunci kelima perbaikan. |
| 1.0.6 | 2026-11-27 | Audit fidelity Figma menyeluruh atas kedua studi kasus. **DSAI: 11/11 section kini tepat di offset Figma** (sebelumnya melesat sampai −92px) — stat 163px agar caption membungkus, urutan video/paragraf dibetulkan di 4 section, urutan Key Learnings, heading Context Documentation yang terpotong, reset margin `.cs-panel`/`.cs-question p`, padding frame HMW & challenge 44/44, tipografi kartu challenge, ritme note 32/40, dan crop stills `437×332`. **Cazbox sudah sesuai** (semua section dalam 2px) sehingga tidak diubah. Navbar: `data-surface` kembali diprobe per frame scroll dengan tiga varian terukur dari Figma (neutral-10 / neutral-04 / light), sehingga tombol Menu berubah gelap begitu melewati hero. |
| 1.0.5 | 2026-11-27 | E4: konten kedua studi kasus pindah ke katalog proyek. `Project.caseStudy` menampung hero/meta/stat + `CaseStudySection[]` dengan 18 varian `CaseStudyBlock`; renderer tunggal `components/case-study-page.tsx` dipakai kedua route, `components/dsai-content.ts` dihapus, Next Work diturunkan dari `order`. Geometri 1440 tidak berubah (section Cazbox tetap 2879/4152/5546/8103/9382; DSAI 1562…16849) dan `test:e2e` 86 lulus. |
| 1.0.4 | 2026-11-25 | E4: halaman `/works/hukomonline-dsai` dibangun dari Figma `Study Case - DSAI` (674:857) — 11 section, model konten di `components/dsai-content.ts`, CSS bersama di `app/works/case-study.css`, `CaseStudyNext` jadi generik (Cazbox ↔ DSAI). Aset video dikompres dengan `peraz` (276MB → 30MB, target 5MB/video). Koreksi status DSAI dari `Blocked (mockup)` menjadi `Partial` dan tambahkan plan DSAI ke PRD. |
| 1.0.3 | 2026-11-05 | Halaman `/works/cazbox-supply-management` masuk codebase; E4 menjadi `Partial`; 24 kasus e2e hijau termasuk audit a11y route studi kasus. |
| 1.0.2 | 2026-11-05 | E1: konfigurasi situs terpusat, model proyek diperluas, validasi slug, konsumen menu/footer/metadata. E9: Playwright + axe, script typecheck/test:e2e, CI workflow, 20 kasus e2e hijau. Koreksi status E2/E5 menjadi `Partial` karena copy belum dari model. Tandai pengecualian `color-contrast`. |
| 1.0.1 | 2026-11-05 | Tandai E4 dan E6 sebagai `Blocked (mockup)`; tambah Design & Mockup Dependencies dan Phase 0 tanpa mockup baru; setup issue tracker lokal dan domain docs |
| 1.0.0 | 2026-11-05 | Dokumen awal: IA, 9 epic, 71 user stories, implementation decisions, testing decisions, change playbook |
