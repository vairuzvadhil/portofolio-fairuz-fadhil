# PRD — Portfolio Fairuz Fadhil

Dokumen ini adalah spec produk sekaligus kontrak pemeliharaan situs. IA (information architecture) menjadi sumber kebenaran struktur halaman; epic menjadi unit perubahan yang stabil.

| Field | Nilai |
| --- | --- |
| Versi | 1.0.3 |
| Status | Draft untuk review |
| Tanggal | 5 November 2026 |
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

Situs portofolio sudah memiliki Homepage, Work index, dan About yang mengikuti design system, tetapi belum mencerminkan information architecture yang ditetapkan. Node **Contact** belum ada sebagai halaman, dan tiga proyek di bawah **Work** belum memiliki halaman studi kasus. Akibatnya:

- Pengunjung tidak bisa menilai kedalaman proses dan dampak kerja. Kartu karya hanya menampilkan judul dan satu metrik, tanpa cerita di baliknya.
- Rekruter yang ingin menghubungi harus menemukan alamat email yang tersebar di menu, footer, dan tautan `mailto:`.
- Informasi global (email, sosial, navigasi) diduplikasi di beberapa komponen, sehingga satu perubahan harus diedit di banyak tempat dan rawan tidak konsisten.
- Belum ada model konten kanonik untuk studi kasus. Menambah proyek berpotensi menambah layout baru, bukan sekadar data baru.
- Belum ada quality gate (tes, script typecheck, CI), metadata SEO lengkap, sitemap, maupun halaman 404 kustom.
- Hierarki heading di halaman Work melompat dari `h1` ke `h3`.

Dari sisi pemilik situs, masalah utamanya: sulit memperbarui dan memperluas situs tanpa menyentuh banyak komponen, dan sulit menjaga konsistensi ketika konten berubah.

## Solution

Jadikan IA sebagai kontrak produk dan konten sebagai data.

1. **Struktur mengikuti IA:** Homepage, Work (index + 3 studi kasus), About, Contact.
2. **Satu model konten kanonik** untuk proyek, pengalaman, dan konfigurasi situs. Homepage, Work index, studi kasus, sitemap, dan navigasi membaca dari model yang sama.
3. **Template studi kasus reusable.** Isi studi kasus adalah urutan section bertipe; menambah section berarti menambah varian dan renderer, bukan membuat halaman baru.
4. **Kontak sebagai halaman.** Route Contact berisi email, sosial, lokasi, status ketersediaan, dan aksi copy email; tanpa backend form di v1.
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
└── Contact                                   /contact
```

### Peta IA → Route → Epic → Status

| Node IA | Route | Epic | Status saat ini |
| --- | --- | --- | --- |
| Homepage | `/` | E2 | Partial: copy belum dari model, tautan menyusul E4 |
| Work (index) | `/works` | E3 | Partial: baris belum tertaut ke detail |
| Project: Dashboard (Cazbox Supply Management) | `/works/cazbox-supply-management` | E4 | Partial: halaman ada, konten hard-coded, belum tertaut |
| Project: DSAI (Hukomonline.com) | `/works/hukomonline-dsai` | E4 | Blocked (mockup) |
| Project: BKKBN Mobile Apps (Cazbox White-Label) | `/works/bkkbn-mobile-apps` | E4 | Blocked (mockup) |
| About | `/about` | E5 | Partial: biografi belum dari model |
| Contact | `/contact` | E6 | Blocked (mockup) |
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
| E2 | Homepage | Homepage | P0 | Partial | E1 |
| E3 | Work Index | Work | P0 | Partial | E1 |
| E4 | Project Case Studies | Work (anak) | P1 | Partial | E1, E3 |
| E5 | About | About | P1 | Partial | E1 |
| E6 | Contact | Contact | P1 | Blocked (mockup) | E1 |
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
- [ ] Studi kasus dan sitemap membaca katalog yang sama (menunggu E4/E7).
- [x] Menambah proyek baru tidak memerlukan komponen layout baru.
- [ ] Section studi kasus memakai renderer varian bertipe (menunggu E4).
- [x] Slug unik dan tervalidasi saat build.
- [x] Nilai desain baru masuk ke token dan dokumen design system sebelum dipakai.
- [x] `lint`, `typecheck`, dan `build` hijau.

**Dampak perubahan:** perubahan field model wajib memperbarui epic ini, story konsumen, dan fixture pengujian.

### E2 — Homepage

**Tujuan:** memperkenalkan positioning, karya pilihan, dan jalur menuju About/Contact.

**Cakupan:** hero + kolase, ringkasan About, Selected Works, footer, transisi hero → About.

**Acceptance criteria**

- [x] Hero memakai satu `h1`, eyebrow nama, dan empat foto kolase.
- [ ] Copy hero dan About berasal dari model/konfigurasi, bukan hard-coded di JSX.
- [ ] Selected Works hanya menampilkan proyek `featured`, urut `order`, maksimal tiga.
- [ ] Setiap kartu karya menaut ke halaman studi kasus.
- [x] Transisi hero → About berjalan sesuai design system; `prefers-reduced-motion` menampilkan state akhir tanpa animasi.
- [x] Gambar hero yang menjadi LCP diberi prioritas; tidak ada layout shift.
- [x] Metadata halaman unik dan deskriptif.

**Dampak perubahan:** menambah karya unggulan cukup mengubah flag `featured` dan `order`; perubahan copy tidak boleh menyentuh JSX.

### E3 — Work Index

**Tujuan:** daftar lengkap proyek yang dapat dipindai dan dibuka.

**Cakupan:** route `/works`, daftar baris karya, tautan ke detail, empty state.

**Acceptance criteria**

- [ ] Semua proyek tampil sesuai field `order`.
- [ ] Hierarki heading benar: `h1` halaman, `h2` per judul proyek.
- [ ] Setiap baris memiliki satu tautan utama ke studi kasus; media tidak menciptakan fokus ganda.
- [ ] Hover dan focus state terlihat; pengguna keyboard dapat membuka detail.
- [ ] Empty state muncul jika katalog kosong.
- [ ] Metadata halaman unik.

**Dampak perubahan:** menambah proyek berarti memperbarui katalog, E4, sitemap, dan kasus e2e.

### E4 — Project Case Studies

**Tujuan:** tiga halaman studi kasus yang konsisten, dapat dibaca berurutan, dan mudah ditambah.

**Cakupan:** route detail, template section reusable, metadata per proyek, navigasi antar proyek.

**Struktur section minimum:** hero, meta (role, year, duration, team), context, problem, process, solution, impact, reflection, next project.

**Progres:** `/works/cazbox-supply-management` sudah diimplementasikan sebagai halaman mandiri (hero, TOC, narasi, galeri, next work). Kontennya masih hard-coded dan belum membaca model proyek; dua studi kasus lain menunggu mockup.

**Acceptance criteria**

- [ ] Tiga route tersedia dan dirender statis dari katalog.
- [ ] Seluruh konten berasal dari model proyek; tidak ada section yang ditulis ulang per halaman.
- [ ] Section opsional tidak dirender jika datanya kosong; tidak ada placeholder kosong.
- [ ] Metrik dampak tampil dari data proyek.
- [ ] Navigasi back to Work dan next/previous project berfungsi.
- [ ] Slug tidak dikenal menampilkan 404.
- [ ] Semua gambar memiliki dimensi, `sizes`, dan alt yang bermakna; tidak ada layout shift.
- [ ] Metadata dan gambar OG unik per proyek.
- [ ] Heading berurutan dan setiap section memiliki landmark yang jelas.

**Dampak perubahan:** section type baru berarti menambah varian model, renderer, story, dan kasus e2e. Rename slug berarti redirect permanen.

### E5 — About

**Tujuan:** menjelaskan latar belakang, filosofi, dan pengalaman kerja.

**Cakupan:** intro, portrait, biografi, experience accordion.

**Acceptance criteria**

- [x] Halaman memakai satu `h1`, diikuti heading section yang berurutan.
- [x] Layout dua kolom di desktop dan satu kolom di mobile.
- [ ] Biografi berasal dari model, bukan JSX.
- [x] Experience accordion hanya membuka satu panel pada satu waktu dan diurutkan dari yang terbaru.
- [x] Accordion memakai button, `aria-expanded`, `aria-controls`, dapat dioperasikan keyboard, dan panel tertutup tidak terbaca pembaca layar.
- [x] `prefers-reduced-motion` membuka/menutup tanpa animasi.
- [x] Metadata halaman unik.

**Dampak perubahan:** menambah pengalaman cukup mengubah model dan fixture e2e.

### E6 — Contact

**Tujuan:** menyediakan node Contact sesuai IA dan jalur kontak yang jelas.

**Cakupan:** route `/contact`, email, sosial, lokasi, status ketersediaan, aksi copy email.

**Acceptance criteria**

- [ ] Route `/contact` tersedia dan dapat diakses dari menu serta footer.
- [ ] Email, sosial (Threads, LinkedIn), dan lokasi berasal dari konfigurasi situs.
- [ ] Tombol copy email memberi feedback visual dan pengumuman aksesibel; fallback `mailto:` tersedia.
- [ ] Tidak ada backend form dan tidak ada form di v1.
- [ ] Metadata unik dan heading berurutan.
- [ ] Pengguna keyboard dapat menyalin email dan menerima konfirmasi.

**Dampak perubahan:** mengubah email/sosial cukup mengubah konfigurasi situs. Penambahan form menjadi epic baru.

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
- [ ] Setiap route memiliki title, description, canonical, dan OG image.
- [ ] Sitemap memuat seluruh route statis dan tiga studi kasus; robots tersedia.
- [ ] Halaman 404 kustom menyediakan jalan kembali ke Home dan Work.
- [ ] Tautan eksternal memakai `target` dan `rel` yang aman.

**Dampak perubahan:** route baru wajib masuk navigasi, sitemap, dan e2e. Ganti domain berarti memperbarui metadata base dan canonical.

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
37. Sebagai pengunjung, saya ingin pengalaman kerja dalam accordion, agar detail tidak memenuhi halaman.
38. Sebagai pengguna keyboard, saya ingin accordion bisa dibuka dengan Enter atau Space, agar halaman aksesibel.
39. Sebagai pembaca layar, saya ingin status buka/tutup diumumkan, agar saya tahu isi panel.
40. Sebagai pengunjung dengan reduced motion, saya ingin accordion tidak beranimasi, agar tetap nyaman.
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
- **Aksesibilitas target WCAG 2.2 AA.** Heading berurutan, satu `main`, focus terlihat, menu sebagai dialog, dan panel accordion yang tertutup tidak terbaca pembaca layar.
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
- Accordion About: buka/tutup via keyboard dan status ARIA.
- Contact: copy email dan fallback `mailto:`.
- Metadata: title dan description unik per route.
- Mode `prefers-reduced-motion`: konten dan state akhir tetap tampil.
- Audit aksesibilitas otomatis (axe) pada setiap route, ditambah assertion keyboard.

**Data pengujian**

Kasus proyek dibangkitkan dari katalog proyek, sehingga proyek baru otomatis tercakup tanpa mendaftar ulang. Fixture hanya berisi data yang sudah tervalidasi oleh model.

**Pengecualian sementara**

Aturan axe `color-contrast` dikecualikan karena token warna mengikuti mockup. Perbaikan kontras menunggu pembaruan token dan design system; jangan mengubah warna secara ad hoc.

**Prior art**

Suite e2e Playwright sudah tersedia di `tests/e2e` (enam spec, 24 kasus desktop + mobile). Struktur kasus, pola navigasi, dan assertion menjadi prior art untuk kasus baru.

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
| Homepage | Hero, ringkasan About, Selected Works, footer | Copy masih hard-coded; kartu belum menaut ke studi kasus |
| Work index | Tiga baris karya dari katalog | Heading sudah `h1` → `h2`; baris belum tertaut ke detail |
| Studi kasus | Cazbox Supply Management sudah ada sebagai halaman mandiri | Konten hard-coded; dua proyek lain belum ada |
| About | Intro, portrait, biografi, accordion pengalaman | Biografi masih hard-coded; audit a11y dasar sudah tercakup e2e |
| Contact | Hanya `mailto:` di menu dan footer | Belum ada halaman Contact |
| Konten | Konfigurasi situs, katalog karya, dan pengalaman sudah bertipe | Field studi kasus belum terisi; copy hero/About masih hard-coded |
| Design system | Token, dokumen, dan pemetaan font sudah ada | Perlu aturan governance saat menambah komponen |
| Motion | GSAP, ScrollTrigger, Lenis; reduced motion ditangani | Perlu audit konsistensi dan pembersihan |
| SEO | Title dan description dasar | Belum ada canonical, OG, sitemap, robots, 404 kustom |
| A11y | Focus visible, menu dialog, `inert`; audit axe pada empat route | Kontras dikecualikan; audit manual menyeluruh belum |
| Tes | Suite e2e Playwright + axe, 24 kasus | Visual regression dan route baru belum |
| CI/deploy | Workflow CI siap; belum ada remote | Belum ada preview maupun smoke test |
| Aset studi kasus | 25 gambar dashboard sudah dipublikasikan | Belum dipetakan ke model; dua proyek lain belum |

### Design & Mockup Dependencies

Situs mengikuti IA, tetapi belum semua node memiliki mockup. Implementasi halaman baru ditahan sampai desain tersedia; dokumentasi dan halaman yang sudah ada tetap dikerjakan.

| Epic | Halaman | Mockup yang dibutuhkan | Status |
| --- | --- | --- | --- |
| E4 | Tiga studi kasus | Cazbox sudah ada; DSAI + BKKBN menunggu desktop + mobile, struktur section, dan aset | Partial |
| E6 | Contact | Desktop + mobile | Blocked |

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
5. **E5** — audit dan perbaikan accordion pengalaman.
6. **E7** — metadata, canonical, sitemap untuk route yang sudah ada, dan 404 kustom.
7. **E8** — audit heading, keyboard, reduced motion, dan performa halaman yang sudah ada.

E2 dan E5 sudah berfungsi; sisa pekerjaan adalah memindahkan copy ke model dan polish, tercatat di E2/E5/E8.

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
| 1.0.3 | 2026-11-05 | Halaman `/works/cazbox-supply-management` masuk codebase; E4 menjadi `Partial`; 24 kasus e2e hijau termasuk audit a11y route studi kasus. |
| 1.0.2 | 2026-11-05 | E1: konfigurasi situs terpusat, model proyek diperluas, validasi slug, konsumen menu/footer/metadata. E9: Playwright + axe, script typecheck/test:e2e, CI workflow, 20 kasus e2e hijau. Koreksi status E2/E5 menjadi `Partial` karena copy belum dari model. Tandai pengecualian `color-contrast`. |
| 1.0.1 | 2026-11-05 | Tandai E4 dan E6 sebagai `Blocked (mockup)`; tambah Design & Mockup Dependencies dan Phase 0 tanpa mockup baru; setup issue tracker lokal dan domain docs |
| 1.0.0 | 2026-11-05 | Dokumen awal: IA, 9 epic, 71 user stories, implementation decisions, testing decisions, change playbook |
