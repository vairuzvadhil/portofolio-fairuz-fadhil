# Design System — Portfolio Fairuz Fadhil

Design token dan design system ini **berasal langsung dari file Figma**, bukan lagi dari pengukuran pixel mockup PNG.

| Sumber | Nilai |
| --- | --- |
| File | `PORTOOO` — `6HxjGliGwwJa4Juiwobg3z` |
| Halaman acuan | `foundation` (57:105) dan `Interface` (57:106) |
| Kanvas | 1440 px |
| Inventaris Figma | 13 paint style · 32 text style · 1 grid style (`Default`) · 0 effect style · 13 component |

| File | Isi |
| --- | --- |
| `tokens.css` | Token sebagai CSS custom properties + `.theme-dark` + kelas type role |
| `tokens.json` | Token dalam format JSON untuk tooling (Style Dictionary, Tailwind, dsb.) |
| `design.md` | Dokumen ini — audit, penamaan, dan panduan pemakaian |

---

## 1. Penamaan Token

Mengikuti model tiga tingkat dari EightShapes — [*Naming Tokens in Design Systems*](https://medium.com/eightshapes-llc/naming-tokens-in-design-systems-9e86c7444676):

| Tingkat | Pola | Contoh | Aturan |
| --- | --- | --- | --- |
| **Primitive** | `--<kategori>-<nilai>` | `--color-neutral-11`, `--space-4`, `--radius-xl` | Nilai mentah, tanpa makna. **Jangan dipakai langsung oleh komponen.** |
| **Semantic** | `--<kategori>-<peran>` | `--color-text-primary`, `--space-gap-section` | Peran dalam UI. Komponen membaca tingkat ini. |
| **Component** | `--<komponen>-<properti>` | `--button-height`, `--chip-padding-block` | Spesifik satu komponen. |

Komponen → semantic → primitive. Warna chrome (teks, border, background) selalu dibaca dari semantic, sehingga perubahan nilai mentah tidak merusak UI.

**Pengecualian yang disengaja:** geometri belum punya token semantik untuk setiap nilai, jadi ukuran seperti `gap: var(--space-2)` di overlay menu masih boleh membaca skala primitive. Begitu juga warna *artwork* di dalam ilustrasi studi kasus (`--color-neutral-08` untuk garis ikon, gradient hero) — itu bagian dari gambar, bukan chrome. Yang **tidak** boleh: warna teks/border/background chrome memakai `--color-neutral-*` secara langsung.

> **Jebakan: token komponen yang membungkus semantic theme-sensitive.**
> `--chip-background: var(--color-background-subtle)` di `:root` me-resolve `var()` **sekali, saat komputasi di `:root`**, lalu mewariskan nilai literal ke seluruh dokumen. Override `.theme-dark` pada `--color-background-subtle` tidak pernah sampai ke chip — akibatnya chip putih dengan teks putih di section gelap.
> Aturan: setiap token komponen yang membungkus semantic yang di-override `.theme-dark` **harus dideklarasikan ulang di dalam `.theme-dark`**. Saat ini hanya `--chip-background` yang terkena; `--logo-badge-background` dan `--work-media-background` belum punya konsumen, jadi belum bermasalah.

Aturan penamaan yang dipakai:

- **Nama menurut peran, bukan tampilan.** `--color-text-secondary`, bukan `--color-gray-500`.
- **Skala bernomor hanya untuk primitive.** `--space-4` boleh; komponen memakai `--space-stack-snug`.
- **Nama mengikuti arah properti CSS.** `padding-block` / `padding-inline`, `gap-inline-lg`, bukan `padding-y`.
- **Tanpa singkatan.** `--font-size-heading-2`, bukan `--fs-h2`.

---

## 2. Warna

Figma punya **13 paint style netral** (`Neutral00`–`Neutral12`) plus 3 gradient. Tidak ada style semantik di Figma — pemetaan peran di bawah ini hasil audit penggunaan nyata di halaman `Interface`.

### Primitive

| Token | Hex | Catatan |
| --- | --- | --- |
| `--color-neutral-00` | `#FFFFFF` | Putih |
| `--color-neutral-01` | `#F6F6F6` | Permukaan lembut (footer, chip, thumbnail) |
| `--color-neutral-02` | `#EEEEEE` | Badge logo |
| `--color-neutral-03` | `#E5E5E5` | |
| `--color-neutral-04` | `#DCDCDC` | Outline kontrol di atas terang |
| `--color-neutral-05` | `#CBCBCB` | |
| `--color-neutral-06` | `#B9B9B9` | Teks sekunder di atas gelap |
| `--color-neutral-07` | `#A8A8A8` | Label mikro di atas putih |
| `--color-neutral-08` | `#8A8A8A` | Teks sekunder di atas putih — **dinaikkan ke `neutral-09` untuk chrome web** (lihat catatan kontras) |
| `--color-neutral-09` | `#6D6D6D` | — dipakai `--color-text-secondary`/`tertiary` setelah koreksi kontras |
| `--color-neutral-10` | `#4F4F4F` | Outline di atas gelap; `--color-text-on-tint` |
| `--color-neutral-11` | `#323232` | Teks utama |
| `--color-neutral-12` | `#141414` | Section gelap |

### Semantic

| Token | Terang | Di atas gelap (`.theme-dark`) |
| --- | --- | --- |
| `--color-background-default` | `neutral-00` | `neutral-12` |
| `--color-background-subtle` | `neutral-01` | `neutral-11` |
| `--color-background-muted` | `neutral-02` | `neutral-02` |
| `--color-background-inverse` | `neutral-12` | `neutral-00` |
| `--color-text-primary` | `neutral-11` | `neutral-00` |
| `--color-text-secondary` | `neutral-09` | `neutral-06` |
| `--color-text-tertiary` | `neutral-09` | `neutral-08` |
| `--color-text-on-tint` | `neutral-10` | — |
| `--color-text-decorative` | `neutral-08` | Baris TOC studi kasus (label + tautan) — 3.45:1, pengecualian ter-scope (lihat catatan kontras) |
| `--color-border-subtle` | `neutral-04` | `neutral-10` |
| `--color-border-strong` | `neutral-11` | `neutral-00` |
| `--color-border-inverse` | `neutral-10` | — |

### Catatan kontras (deviasi sadar dari mockup)

Mockup Figma memakai `Neutral08` (`#8A8A8A`) untuk teks sekunder. Di atas putih itu hanya **3.45:1**, di bawah 4.5:1 yang diminta WCAG AA untuk teks badan — dan audit axe 2026-12-04 menemukan 100+ node teks gagal di Cazbox/DSAI karena satu token ini. Chrome web karena itu memakai `neutral-09` (`#6D6D6D`, **5.17:1**) untuk `--color-text-secondary`/`tertiary`, satu langkah lebih gelap dari mockup tapi tetap monokrom. Nilai Figma tetap dicatat sebagai `neutral-08`; primitive tidak diubah, hanya pemetaan semantiknya.

**Satu pengecualian disetujui pemilik (10-12-2026): seluruh kolom TOC.** Atas permintaan pemilik ("pada toc di studycase, disamakan saja dari figma"), TOC studi kasus memakai warna Figma apa adanya: label `Table of Content` `neutral-06` (`#B9B9B9`, Cazbox) / `neutral-07` (`#A8A8A8`, DSAI), tautan tidak aktif `neutral-08` (`#8A8A8A`), tautan aktif `neutral-11`. Terukur: label 1.96:1 / 2.38:1, tautan 3.45:1 — semuanya di bawah 4.5:1. Ini satu-satunya bagian situs yang turun di bawah AA; eyebrow, label metadata, ringkasan, dan body tetap `--color-text-secondary` (5.17:1). `tests/e2e/support/contrast-exemption.ts` membuang hanya pelanggaran `color-contrast` yang elemennya cocok `.cs-toc__label` atau `.cs-toc__list a`; rule tetap aktif untuk seluruh halaman, dan `.cs-toc` tidak pernah berada di bawah `.theme-dark` sehingga token ini tidak butuh override tema.

Teks di atas permukaan ber-tint (`.cs-evidence__card` `#E1F0FF`, tooltip `#EEEEEE`) memakai `--color-text-on-tint` = `neutral-10` (`#4F4F4F`), karena `neutral-09` hanya mencapai 4.46:1 di sana. `--color-status-live` dinaikkan dari `#FF383B` (3.57:1) ke `#D92D20` (**4.83:1**). Aturan axe `color-contrast` aktif untuk lima route dan tidak dinonaktifkan global; satu-satunya pengecualian adalah kolom TOC di atas, ter-scope ke dua selector.

### Aksen — hanya artwork

`--color-artwork-blue` `#00458A` dan `--color-artwork-yellow` `#FFE168` hanya muncul di dalam gambar/ilustrasi proyek. **Jangan** dipakai untuk tombol, link, border, atau state.

### Permukaan naratif studi kasus

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--color-surface-note` | `#E1F0FF` | Kartu insight |
| `--color-surface-quote` | `#FFFCDD` | Kartu testimoni |
| `--color-text-quote` | `#735200` | Teks di kartu testimoni |
| `--color-text-strong` | `neutral-11` | Paragraf body tebal (`.cs-body--strong`) |

### Kartu deck studi kasus (Figma `card-testi 1-3`)

Satu surface, satu border, dan satu warna teks per role. Merchant memakai token
quote di atas; Operations dan Reviewer punya sendiri. Sumber: node `469:108`
(Merchant), `470:114` (Reviewer), `469:111` (Operations).

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--color-surface-quote-merchant` | `#FFFCDD` | Kartu Merchant |
| `--color-border-quote-merchant` | `#FFE197` | Border kartu Merchant |
| `--color-text-quote-merchant` | `#735200` | Teks kartu Merchant |
| `--color-surface-quote-operations` | `#EAF8F5` | Kartu Operations |
| `--color-border-quote-operations` | `#ACFCE7` | Border kartu Operations |
| `--color-text-quote-operations` | `#1A6E58` | Teks kartu Operations |
| `--color-surface-quote-reviewer` | `#F9ECF7` | Kartu Reviewer |
| `--color-border-quote-reviewer` | `#FFBFF2` | Border kartu Reviewer |
| `--color-text-quote-reviewer` | `#AA298F` | Teks kartu Reviewer |

Ketiga kartu **lebar 488 px dan tanpa penurunan opacity** — Figma `Group 146`
(`1080:3475`) menyusunnya fan ke samping (depan center; Reviewer +3° geser kiri;
Operations −2° geser kanan), bukan tumpukan yang naik tegak. Isi kutipan dipecah
jadi paragraf dengan berat **Light (300)** (`--font-weight-light`), sesuai
`card-testi 1-3`.

Ritme kartu memakai token deck sendiri, bukan literal Figma 20/32. Figma
memberi leading 32px, gap 36px dan bottom pad 56px, tetapi kartu terpanjang
(Reviewer/Operations, 4 paragraf) lalu mencapai ~807px dan deck menjulang ke
~950px sehingga progress bar jatuh di luar viewport laptop. Deck memakai
`--cs-deck-line` 26px, `--cs-deck-quote-gap` 22px, `--cs-deck-card-pad`
22/22/36 dan `--cs-deck-stage` 656px (stage mengikuti kartu, bukan kanvas Figma
814px), jadi kartu depan 490px dan seluruh carousel masuk satu layar. Di mobile
token itu dirapatkan lagi (24 / 16 / 16-16-24).

Carousel di bawah kartu (Figma `1365:538`) adalah **progress bar**, bukan dot
yang membesar: track 98×8 (`neutral-04`) dengan fill `neutral-10` yang mengisi
selama 25 detik, plus dua dot 8×8 dan tombol jeda 56×56 ber-ikon Phosphor
(`Play`/`Pause`).

Di mobile kartu tidak membentang tepi ke tepi: depan `min(92%, 440px)`, dua
kartu belakang `min(96%, 452px)`, sehingga fan tetap terbaca dari beda lebar
(depan tersempit) dan tiap kartu menyisakan ruang tepi. Sudut miring mobile
diturunkan ke ±2/−1.5° agar tidak menyentuh tepi di layar 320px.

### Gradient

Figma punya tiga paint style gradient: `Thumbnail Hover`, `Gradient LIght`, `Radial Light`. **Belum ada yang punya konsumen di web.** Panel galeri Solution studi kasus Cazbox semula memakai radial `Rectangle 48` lewat token `--case-study-showcase-surface`, tetapi gradient itu membuat warna container tidak konsisten dengan panel solid di galeri yang sama, jadi seluruh panel showcase kini memakai `neutral-01` (surface media bersama) dan token dihapus.

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| — | — | Tidak ada gradient di web saat ini |

---

## 3. Tipografi

**Plus Jakarta Sans** adalah font di Figma — keluarga tunggal untuk heading dan body, weight 400/500/600/700. **Anton** hanya bertahan di wordmark logo dan eyebrow hero.

| Peran | Stack |
| --- | --- |
| Sans | `"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` |
| Display | `"Anton", "Archivo Narrow", "Oswald", sans-serif` |

Font di-load lewat `next/font/google` di `app/layout.tsx` sebagai `--font-plus-jakarta` dan `--font-anton`, lalu dipetakan ke `--font-family-sans` / `--font-family-display`.

### Skala — semua 32 text style Figma

| Token | Size / Line-height | Figma style |
| --- | --- | --- |
| `--font-size-display` / `--line-height-display` | 62 / 93 | `Display/62` |
| `--font-size-heading-1` / `--line-height-heading-1` | 44 / 66 | `H1/44` |
| `--font-size-heading-2` / `--line-height-heading-2` | 36 / 54 | `H2/36` |
| `--font-size-heading-3` / `--line-height-heading-3` | 32 / 48 | `H3/32` |
| `--font-size-title` / `--line-height-title` | 24 / 36 | `Title/24` |
| `--font-size-body-large` / `--line-height-body-large` | 20 / 32 | `Body 1/20` |
| `--font-size-body` / `--line-height-body` | 16 / 24 | `Body 2/16` |
| `--font-size-label` / `--line-height-label` | 12 / 18 | `Label/12` |

Setiap ukuran tersedia dalam weight Regular/Medium/SemiBold/Bold di Figma. Kelas type role di `tokens.css` memilih weight yang terukur di `Interface`:

Skala weight: `--font-weight-light` 300 (kutipan kartu deck, Figma Light) · `--font-weight-regular` 400 · `--font-weight-medium` 500 · `--font-weight-semibold` 600 · `--font-weight-bold` 700.

| Kelas | Size | Weight | Dipakai di |
| --- | --- | --- | --- |
| `.text-display` | 62/93 | — | belum dipakai web |
| `.text-heading-1` | 44/66 | Bold | link nav footer |
| `.text-heading-2` | 36/54 | Bold | "Selected Works", "All Wooorks", "About Me" |
| `.text-heading-3` | 32/48 | SemiBold | judul kartu karya, lead About |
| `.text-title` | 24/36 | SemiBold | "Experience", social footer |
| `.text-body-large` | 20/32 | Regular | body footer, isi studi kasus |
| `.text-body` | 16/24 | Regular | body umum, caption karya |
| `.text-label` | 12/18 | Medium | label klien, heading kolom footer |
| `.text-eyebrow` | 16/24 Anton | Regular | eyebrow hero (uppercase) |
| `.text-wordmark` | 24 Anton | Regular | badge logo |

**Peran khusus terukur:**

| Elemen | Spesifikasi Figma |
| --- | --- |
| Headline hero | **H2 36/54 Regular**, center |
| Judul section | **H2 36/54 Bold** |
| Judul kartu karya | **H3 32/48 SemiBold** |
| Angka statistik | **H3 32/48 SemiBold** |
| Label klien | **Label 12/18 Medium** |
| Tombol | **Body 2 16/24 SemiBold** |
| Heading footer `( NAVIGATION )` | **Body 2 16/24 Regular** |

---

## 4. Spacing & Grid

### Primitive (basis 4 px)

`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 45 · `-8` 64 · `-9` 96 · `-10` 124 · `-11` 152 · `-12` 248

Skala bernomor mempertahankan nilai yang sudah dipakai menu dan studi kasus, sehingga rename token tidak menggeser layout yang sudah berjalan.

### Semantic

| Token | Nilai | Peran |
| --- | --- | --- |
| `--space-stack-label` | 16 px | label → judul kartu |
| `--space-stack-caption` | 13 px | chip statistik → caption |
| `--space-stack-snug` | 24 px | eyebrow → headline; antar baris detail footer |
| `--space-stack-default` | 32 px | lead → body |
| `--space-gap-inline-lg` | 44 px | kolom media ↔ kolom teks |
| `--space-gap-block` | 72 px | blok judul → blok statistik dalam satu baris |
| `--space-gap-column` | 62 px | heading footer → isi kolom |
| `--space-gap-section` | 124 px | antar baris karya / antar section |

### Grid

Grid style Figma `Default`: **12 kolom, gutter 20 px, margin 120 px, kanvas 1440 px.**

| Token | Nilai |
| --- | --- |
| `--layout-canvas-max` | 1440 px |
| `--layout-content-max` | 1200 px (1440 − 2×120) |
| `--layout-margin-inline` | 120 px |
| `--layout-grid-columns` | 12 |
| `--layout-grid-gutter` | 20 px |
| `--layout-header-height` | 80 px |

---

## 5. Radius, Border, Effect

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--radius-none` | 0 px | kartu media, badge logo, chip statistik, surface |
| `--radius-sm` | 4 px | — |
| `--radius-md` | 6 px | — |
| `--radius-lg` | 12 px | kartu media studi kasus |
| `--radius-xl` | **20 px** | **semua tombol** |
| `--radius-2xl` | 24 px | kartu naratif (kartu Challenge, panel HMW) |
| `--radius-tooltip` | 14 px | tooltip tim (Figma `tooltip-role`) |
| `--radius-full` | 999 px | — |
| `--border-width-thin` | 1 px | hairline |

**Koreksi penting dari versi sebelumnya:** tombol di Figma adalah **radius 20 px, bukan pill penuh (999 px)**. Elemen statis tetap sudut tajam.

**Effect:** Figma tidak punya satu pun effect style. UI sepenuhnya flat — tidak ada token shadow, dan jangan menambahkan elevasi. Pemisahan lapisan hanya lewat warna background.

---

## 6. Komponen

### 6.1 Button

Semua varian tombol di Figma: **tinggi 48 px, radius 20 px, padding 12/16, gap 10 px, label Body 2 16/24 SemiBold.**

| Token | Nilai |
| --- | --- |
| `--button-height` | 48 px |
| `--button-min-width` | 100 px |
| `--button-padding-block` | 12 px |
| `--button-padding-inline` | 16 px |
| `--button-gap` | 10 px |
| `--button-font-weight` | 600 |
| `--button-radius` | 20 px |

Varian yang terukur:

| Varian | Fill | Stroke | Teks | Contoh |
| --- | --- | --- | --- | --- |
| Navbar di atas gelap | transparan | `neutral-10` | `neutral-00` | Menu (Beranda, Study Case) |
| Navbar di atas terang | transparan | `neutral-04` | `neutral-11` | Menu (Works, About) |
| Outline | transparan | `neutral-04` | `neutral-11` | More About Me |
| Filled | `neutral-01` | `neutral-11` | `neutral-11` | View selected works |

Kelas: `.menu-btn` (navbar) dan `.btn-pill` (CTA halaman). Varian navbar gelap dipicu lewat `data-surface="dark"` pada `.site-header`.

### 6.2 Stat chip

Kotak `neutral-01`, **padding 6 px vertikal / 8 px horizontal**, radius 0, berisi angka H3 32/48 SemiBold. Caption berada **di luar** chip, `--space-stack-caption` (13 px) di bawahnya, Body 2 16/24 SemiBold, warna `--color-text-secondary`.

| Token | Nilai |
| --- | --- |
| `--chip-background` | `neutral-01` |
| `--chip-padding-block` | 6 px |
| `--chip-padding-inline` | 8 px |
| `--chip-radius` | 0 px |

### 6.3 Badge logo

95 × 40 px, fill `neutral-02`, radius 0, teks Anton 24 px `neutral-11`. Di section gelap badge tetap terang — jangan di-invert.

| Token | Nilai |
| --- | --- |
| `--logo-badge-width` | 95 px |
| `--logo-badge-height` | 40 px |
| `--logo-badge-padding` | 8 px |
| `--logo-badge-background` | `neutral-02` |

### 6.4 Work row

`[media 1.545:1] → 44 px → [label / judul / blok statistik]`, blok statistik `72 px` di bawah judul.

| Token | Nilai |
| --- | --- |
| `--work-media-ratio` | 1.545 |
| `--work-media-background` | `neutral-11` |

### 6.5 Menu large / small

| Komponen | Ukuran | Padding | Gap | Font |
| --- | --- | --- | --- | --- |
| `Menu Large` | 387 × 130 | 32/10/32/0 | 10 | H1 44/66 Bold |
| `Menu Small` | ±149 × 68 | 16/16/16/0 | 8 | Title 24/36 SemiBold |

### 6.6 Card Article Large

Component set `1200 × 448`, varian `State=Default|Hover × Type=Dashboard|Mobile|AI`. Belum dipakai di web.

### 6.7 Footer

- Background `neutral-01`, padding-x `--layout-margin-inline`.
- Heading kolom `( NAVIGATION )` / `( DETAIL )` / `( SOCIAL )`: **Body 2 16/24 Regular**, `--color-text-tertiary`.
- Nav link `(1) Home`: **H1 44/66 Bold**; angka `(1)` Regular.
- Detail: Body 1 20/32, jarak antar baris 24 px.
- Social: Title 24/36 SemiBold.
- Jarak heading → isi kolom: `--space-gap-column` 62 px.

### 6.8 Fullscreen menu

Overlay tidak punya layar Figma — animasi dan token menu dipertahankan dari implementasi yang sudah berjalan:
tiga panel (`neutral-12` / `neutral-11` / `neutral-12`), link `--font-size-menu` dengan weight Medium, hover opacity 0.35.

### 6.9 Next Work

Figma `Frame 210`/`Frame 118`: band `neutral-12` (`#141414`) berisi panel `neutral-11` 488 × 316 yang menjadi bingkai pratinjau karya berikutnya. Panel itu sendiri yang menjadi bingkai — hanya terbaca karena band-nya lebih gelap. Pratinjau di dalamnya memakai aturan `.media-*` yang sama dengan kartu beranda/works, sehingga dashboard duduk flush ke dasar panel seperti di kartu proyek (bukan ter-center).

| Token | Nilai |
| --- | --- |
| `--next-work-panel-ratio` | 1.544 |
| `--next-work-panel-background` | `neutral-11` |

### 6.10 Galeri showcase Solution (studi kasus Cazbox)

Figma `Frame 183` (`1082:3490`) menyusun empat step. Tiap step = satu panel penuh (`Frame 99/101/104/107`) di atas satu baris pair (`Frame 100/114/105+106/108+109`). Ekspor `dashboard-terbaru` **bukan** panel utuh melainkan **crop dalam** panel (mis. `Dashboard1 1` 736×564 = 3× aset `solution-overview` 2208×1692), jadi panel dibangun di CSS dan crop ditempatkan di dalamnya.

| Peran | Ukuran Figma | Rasio |
| --- | --- | --- |
| Panel penuh step 1–2 | 997 × 644 (`Group 119`/`125`) | `panel: [997, 644]` |
| Panel penuh step 3–4 | 997 × 500 (`Group 126`/`128`) | `panel: [997, 500]` |
| Panel pair (semua step) | 488.5 × 500.5 | `panel: [488.5, 500.5]` |

Letak crop di dalam panel disimpan sebagai persen pada `CaseStudyMedia.box` (`left`/`top`/`width`/`height`) dan diterapkan `.cs-shot__media--boxed`. Permukaan panel memakai `neutral-01` (surface media bersama) untuk **semua** panel — gradient `Rectangle 48` dulu dipakai tujuh panel tetapi membuat container tidak konsisten dengan lima panel solid lain di galeri yang sama, jadi dihapus.

Di mobile (`≤767px`) panel tetap memakai rasio panel Figma + penempatan `box` yang sama seperti desktop, sehingga surface `neutral-01` **membungkus** tiap crop dengan margin yang terlihat (terukur 27–56px di 390px). Pair menumpuk jadi satu kolom pada rasio panel `488.5×500.5` (bukan dipaksa persegi), dan keempat panel penuh mempertahankan rasio lanskapnya (1.305–2.012). Percobaan sebelumnya yang membuat tiap panel "memeluk rasio asetnya" dan crop mengisi tepi (`--cs-media-ratio` + `inset: 0`) dihapus: crop jadi bleed ke tepi sehingga container hilang — kebalikan dari yang diinginkan.

### 6.11 Ritme antar-section studi kasus

Figma `Frame 204` (node `1111:1783`) menempatkan section sebagai anak auto-layout dengan `itemSpacing 352`, sementara blok **di dalam** satu section berjarak 40/80/152 px (`Frame 30/94/115/96/183`). Jadi batas antar-section ≈ 2.3× jarak blok terbesar di dalamnya, dan itulah yang membuat tiap section terbaca sebagai satu babak.

Web mempertahankan 352 px di desktop, tetapi sebelumnya menurunkannya menjadi 152 px (tablet) dan 88 px (mobile) — **persis sama** dengan jarak blok terbesar di dalam section, sehingga batas section tenggelam jadi sub-blok. Token `--cs-section-rhythm` sekarang menjaga jarak itu di setiap lebar:

| Breakpoint | Jarak dalam section (maks) | `--cs-section-rhythm` | Rasio |
| --- | --- | --- | --- |
| Desktop (Figma) | 152 px | 352 px | 2.3× |
| `≤1199px` | 152 px | 320 px | 2.1× |
| `≤767px` | 88 px | 248 px | 2.8× |

Figma hanya mendefinisikan kanvas 1440 px (tak ada frame mobile), jadi nilai tablet/mobile adalah turunan yang menjaga **rasio pemisahan** Figma, bukan angka absolutnya. Tes `case-study.spec.ts` ("case-study sections keep a gap wider than any gap inside them") mengunci agar jarak antar-section ≥ 2× jarak terbesar di dalam section di 390 dan 768 px.

---

## 7. Yang Berubah dari Versi Sebelumnya

Hasil audit Figma terhadap implementasi web (slicing dari foto):

| Area | Sebelum | Sesudah (Figma) |
| --- | --- | --- |
| Font body/heading | Inter | **Plus Jakarta Sans** |
| Headline hero | 38/44, Medium, tracking −0.02em | **36/54, Regular, tracking 0** |
| Judul section | 38/44, Medium | **36/54, Bold** |
| Judul kartu karya | 32/40, Medium | **32/48, SemiBold** |
| Lead About | 32/44, Medium | **32/48, SemiBold** |
| Body About | 16/24, Regular | **20/32, Regular** |
| Body caption karya | 15/24 | **16/24, SemiBold** |
| Label | 13/16, tracking +0.08em | **12/18, Medium, tracking 0** |
| Link nav footer | 44, SemiBold | **44/66, Bold** |
| Radius tombol | 999 px (pill) | **20 px** |
| Fill tombol navbar | solid `neutral-12` | **transparan + outline 1 px** |
| Stroke CTA | `neutral-11` | **`neutral-04`** |
| Chip statistik padding | 8/8 | **6/8** |
| Palet abu | 12 abu custom | **13 netral Figma (00–12)** |
| Tokens | 1 tingkat + beberapa semantic | **3 tingkat (primitive → semantic → component)** |

**Tidak diubah:** seluruh animasi (menu fullscreen, scroll reveal, accordion, hover) dan seluruh aset gambar.

---

## 8. Responsif

Figma hanya mendefinisikan kanvas 1440 px; nilai di bawah adalah turunan yang sudah berjalan di web.

| Breakpoint | Perubahan |
| --- | --- |
| `< 1200px` | `--layout-margin-inline: 48px` |
| `≥ 1024px` | hero beranda menggambar kolase Figma 1:1 — copy di tengah display, enam pelat diposisikan absolut dari tepi copy (lihat §Kolase), diskalakan seragam oleh `--hero-k` |
| `< 1024px` | hero beranda menjadi grid tiga kolom; keenam pelat disebar di sel bernama dengan offset vertikal berbeda (bukan dua band), copy mengambil pita penuh di tengah |
| `< 768px` | margin 24 px; display 44/60, H1 36/50, H2 32/46, H3 26/38, title 22/32; `--space-block-section: 64px` |
| `< 768px` (layout) | work row menumpuk; About menumpuk; footer satu kolom; menu satu kolom |
| `< 768px` (hero) | grid tiga kolom yang sama; copy tetap pita penuh, pelat bergantian kiri/kanan di atas dan bawahnya |
| `≤ 767px` & `≤ 700px` tinggi | hero **tidak** di-pin: panggung mengalir (`min-height: 100svh`), headline turun ke H3, pelat mengecil — seperti perilaku referensi di ponsel |

### Hero beranda — komposisi kolase

`.hero-canvas` adalah grid di bawah 1024 px; di desktop ia bukan grid lagi, melainkan **transkripsi langsung Figma "Beranda" (node 208:60)**. Di file, hero adalah kanvas 1440 dengan margin 120 dan blok copy 582×228; keenam pelat menggantung padanya dengan jarak tetap. Jarak itulah yang dipakai, diukur dari tepi blok copy, bukan dari tepi kanvas:

| Pelat | Dari copy | Ukuran | Posisi |
| --- | --- | --- | --- |
| `a` (01) | −3px kiri, 233px atas | 183×144 | atas copy, kolom dalam |
| `c` (03) | 607px kanan, 150px atas | 80×115 | atas, menempel tepi kanan copy |
| `b` (02) | −308px kiri, 99px turun | 146×168 | samping kiri copy |
| `e` (05) | 302px kanan, 332px turun | 185×145 | bawah, di dalam kolom kiri copy |
| `d` (04) | 707px kanan, 350px turun | 185×269 | bawah, menempel margin kanan |
| `note` | −105px kiri, 534px turun | 139×139 | paling bawah, kolom kiri |

Hasilnya zigzag yang memakai keempat kolom, bukan dua rail: 01 dan 03 di atas, 02 di samping, 05 dan 04 di bawah, note terakhir — persis seperti file.

**Penyimpangan yang disengaja:** di Figma copy berada di 42,8% tinggi kanvas, dan di web yang **ditengahkan adalah blok kolase**, bukan copy-nya. Blok itu berjalan dari tepi atas `01` sampai tepi bawah `note`; di file ia menyisakan 168 px di atas `01` dan 129 px di bawah `note`, jadi mendekati tengah. Menengahkan copy-nya sendiri (perilaku lama) memaksa seluruh kolase menyusut jauh lebih dari yang layar butuhkan — hanya 72% Figma di 1440×900 — karena copy berada di atas pusat blok.

Yang ditengahkan adalah blok di dalam **pita di bawah navbar** — dari tepi bawah header ke tepi bawah viewport, inset 8 px di tiap ujung — bukan seluruh viewport. Menengahkan di seluruh viewport pernah mendorong `01` ke `y=8` di jendela pendek, yaitu 72 px di belakang navbar 80 px; file menglem `01` di `y=168` (88 px di bawah bar).

`--hero-k` `min(1, (100svh − header − 16px − 228px) / 678px, lebar)` menyekalakan **setiap lebar pelat dan setiap jarak** dengan satu faktor. Blok setinggi 906 px pada `k` = 1 terdiri dari 233 (01 di atas copy) + 228 (copy, yang tidak pernah diskalakan) + 445 (note di bawahnya); `678` adalah bagian yang ikut berskala, `228` adalah copy yang tetap. Jadi di layar 900 px `k` ≈ 0,85 — pelat 155 px untuk `01` — dan pada 1512×982 angkanya 1:1. Copy duduk di `(100svh + header)/2 − 106px·k`, kompensasi untuk asimetri 01-di-atas / note-di-bawah. `--hero-k` dibatasi 1, jadi pelat tidak pernah digambar lebih besar dari Figma.

Konsekuensinya mengikuti secara konstruksi: jarak ke copy ikut menyusut bersama pelat, jadi pelat tidak bisa menimpa copy; `top`/`left` pelat turunan dari pusat copy, jadi pelat tidak bisa bertumpuk; blok selalu muat satu layar karena `k` dihitung dari sisa tinggi setelah copy dan navbar diambil; dan `01` selalu ≥8 px di bawah navbar karena pita dimulai di tepi bawah header. Mobile dan tablet **tidak berubah** — di sana `.hero-canvas` tetap grid tiga kolom dengan sel bernama seperti sebelumnya.

**Ukuran pelat tidak dikarang per breakpoint.** Di bawah 1024 px setiap lebar adalah lebar frame Figma dikali satu unit bersama `--hero-u`:

| Pelat | `a` | `b` | `c` | `d` | `e` | `note` |
| --- | --- | --- | --- | --- | --- | --- |
| Figma px | 183 | 146 | 80 | 185 | 185 | 139 |

`--hero-u` adalah nilai terkecil dari tiga batas: `1` (pelat tidak pernah lebih besar dari file), lebar sel (pelat terlebar 185 boleh mengisi 94% satu sel), dan anggaran tinggi (kolom terpanjang pada grid tiga kolom = 144 + 269 + 139 = 552 px Figma di sekitar copy 228 px, padding 128, gap 64). Batas tinggi itu yang mencegah `04` melampaui barisnya lalu bertabrakan dengan `note` di 1023 px, dan membuat ukuran pelat menyambung di batas 1024: atas batas itu desktop memakai anggaran tinggi yang sama.

Sebelumnya setiap breakpoint punya tabel lebar sendiri (`84%`, `52%`, `68%`, `72%`, lalu 140/64/112/140/140/104 px) sehingga hierarki file hilang — `02` bisa sebesar `01` dan `04` lebih kecil dari `01` — dan pelat melompat 2,4× di batas 1024 (250 px → 102 px).

Panggungnya (`.hero-stage`) **di-pin** (`position: sticky; top: 0; height: 100svh`) di dalam runway `.hero` setinggi 180svh — mekanisme yang sama dengan referensi (`.home-hero_bottom` sticky 100svh di dalam section 140svh). Copy diam selama layar pertama; hanya warna yang berubah di akhir. `overflow: hidden` ada di `.hero-stage`, bukan `.hero`: leluhur dengan overflow non-visible menjadi scroll container dan `sticky` berhenti bekerja. Warna latar dipasang di `.hero` (di belakang panggung) supaya transisi warna dan probe navbar membaca satu sumber yang sama.

### Skala tipe responsif studi kasus

Desktop memakai step Figma apa adanya. Di bawah 768 px tipe diturunkan **satu step** — tidak pernah ke nilai di luar ramp Figma. Nilai lama `16/26`, `22/32`, `30/40`, `32/44`, `38/56` memakai leading yang tidak ada di file Figma mana pun (Body 2 = 16/**24**, Title = 24/36, H2 = 36/**54**), jadi semuanya di-snap:

| Peran | Desktop | Mobile (≤767px) | Figma |
| --- | --- | --- | --- |
| `.cs-body`, `.cs-summary`, `.cs-note`, `.cs-question-lede` | 20/32 | **16/24** | Body 1/20 → Body 2/16 |
| `.cs-heading`, `.cs-question` | 24/36 · 32/48 | **24/36** | Title/24 |
| `.cs-title` | 44/66 | **32/48** (≤1199: 36/54) | H3/32 · H2/36 |
| `.cs-stat__value` | 36/54 | **32/48** | H3/32 |

Satu deviasi disengaja tetap ada: `--cs-deck-line` (26 desktop, 24 mobile) pada kartu testimoni Cazbox — dirapatkan dari Figma 32 agar carousel muat satu viewport, tercatat di §6. Tes `dsai-case-study.spec.ts` ("DSAI type stays on the Figma ramp") mengunci agar setiap pasangan ukuran/leading ada di ramp, di 1440 dan 390 px.

---

## 9. Cara Pakai

```html
<section class="theme-dark">
  <p class="text-eyebrow">Fairuz Fadhil</p>
  <h1 class="hero-headline">Designing products with curiosity.</h1>
</section>
```

```css
.card-title {
  color: var(--color-text-primary);
  font-size: var(--font-size-heading-3);
  line-height: var(--line-height-heading-3);
  font-weight: var(--font-weight-semibold);
  margin-top: var(--space-stack-label);
}
```

Aturan:

1. Komponen hanya membaca **semantic** atau **component** token.
2. Butuh nilai baru? Tambahkan primitive kalau memang nilai mentah baru; tambahkan semantic kalau hanya peran baru.
3. Jangan hardcode `px` di komponen kecuali geometri yang belum punya token.
4. Warna: selalu `--color-*`. Ukuran huruf: selalu `--font-size-*` + `--line-height-*` berpasangan.

---

## 10. Motion

Animasi **tidak diubah** dalam migrasi token. Token motion lama dipertahankan dengan nama baru:

| Token lama | Token baru |
| --- | --- |
| `--ease-main` | `--motion-ease-standard` |
| `--duration-fast` | `--motion-duration-fast` |
| `--duration-base` | `--motion-duration-base` |
| `--duration-menu` | `--motion-duration-menu` |

Nilai: `cubic-bezier(0.65, 0.01, 0.05, 0.99)` untuk ease; durasi 160 ms / 320 ms / 900 ms.

**Transisi antar-halaman** (`components/page-transition.tsx`): kurtain `neutral-12` (`.page-curtain`) menutupi viewport saat rute internal berubah — cover 280 ms lalu reveal 450 ms, keduanya memakai ease yang sama. Warna dari `--color-background-inverse`, bukan nilai literal. Tanpa layar Figma; nilai mengikuti bahasa motion yang ada. `prefers-reduced-motion` melewati kurtain (navigasi langsung).

**Reveal kolase hero** (`components/scroll-motion.tsx`): satu timeline `scrub: true` yang berjalan sepanjang **jarak pin** (`hero height − 100svh`), hanya di `prefers-reduced-motion: no-preference`. Pelat **terlihat sejak load** — tidak ada state tersembunyi sebelum JS, jadi tidak ada kilatan maupun penantian scroll. Copy **di-pin** dan tidak bergerak selama layar pertama; di akhir ia berganti warna bersama permukaannya.

| Progress | Yang terjadi |
| --- | --- |
| load | keenam pelat sudah tampil (`opacity` 1); copy diam di tengah layar pertama dan tetap di sana sepanjang pin |
| 0.04 → ~0.75 | pelat naik keluar panggung **satu per satu** (`stagger` 0.1, `ease: none`), urut 01→03→02→04→05→catatan |
| 0.95 → 1 | **baru** permukaan memutih, `.hero-fade` menguat, dan copy ikut berbalik: headline/eyebrow → `neutral-11`, CTA → isi `neutral-12` dengan label `neutral-00` |
| setelah pin | panggung lepas dan About menyusul di aliran normal, jadi tidak ada panel yang memotong copy |

Copy **tidak** memudar: ia tetap di tempat dan berganti warna, persis transisi yang dimainkan referensi. Pelat boleh hilang lebih dulu karena posisi dan opacity-nya sudah 0 saat warna mulai. `.hero-fade` sengaja di `z-index: 2` (di bawah copy `z-index: 3`) supaya sheen tidak memutihkan teks. Semua warna di timeline dibaca dari token lewat `getComputedStyle`, bukan hex literal. Di ponsel pendek (≤700 px) hero tidak di-pin; timeline tetap punya jarak scrub minimum setengah viewport supaya exit-nya tidak melompat. Di `prefers-reduced-motion: reduce` runway juga ditiadakan (`.hero { height: 100svh }`, panggung `relative`): tanpa exit, tinggi ekstra hanya membuat pembaca menggulir satu viewport kosong sebelum About.

**Label "Now" di About** memakai titik status dekoratif (`.exp-item__now::before`) yang berdenyut, bukan opacity teksnya. Teksnya sendiri tetap `opacity: 1` karena memudarkan teks ke 0,45 menjatuhkan kontras `--color-status-live` ke 2,07:1 di atas putih — di bawah AA.

---

## 11. Catatan & Limitasi

- **Gradient** paint style `Thumbnail Hover` dan `Gradient LIght` belum punya konsumen di web; radial `Rectangle 48` dulu dipakai panel Solution Cazbox, kini diganti `neutral-01` agar konsisten dengan panel solid di galeri yang sama, jadi tidak ada gradient yang dipakai.
- **Beberapa layar Figma tidak ada di web** (About tanpa judul halaman, halaman `contoh` eksplorasi); token mengikuti yang terukur, layout tidak diubah.
- **Fullscreen menu tidak punya layar Figma.** Token `--font-size-menu` dipertahankan dari implementasi yang sudah berjalan karena animasinya tidak boleh diubah.
- **Aset belum disentuh.** Penggantian gambar/ilustrasi adalah langkah terpisah setelah token ini disetujui.
- Figma tidak punya **effect style**; jangan menambahkan shadow saat menambah komponen.
- State interaktif (hover/focus/active) tidak didefinisikan di Figma; yang ada di web tetap memakai prinsip lama: hanya opacity/underline/warna, tanpa shadow.
