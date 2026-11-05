# Design System — Portfolio Fairuz Fadhli

Sistem desain berbasis token yang diekstrak dari mockup **`Beranda.png`** dan **`Works.png`**.
Semua nilai diukur langsung dari pixel mockup (resolusi @4x — lebar gambar 5760 px = **1440 px CSS**, 1 CSS px = 4 px gambar) sehingga angka di dokumen ini adalah angka nyata dari desain, bukan perkiraan kasar.

| File | Isi |
| --- | --- |
| `tokens.json` | Token dalam format JSON (untuk tooling, Tailwind config, dll.) |
| `tokens.css` | Token sebagai CSS custom properties + tema gelap `.theme-dark` |
| `design.md` | Dokumen ini — panduan lengkap pemakaian |

---

## 1. Prinsip Desain

1. **Monokrom, warna dari karya.** UI situs hanya memakai hitam–putih–abu. Warna (biru `#00458A`, kuning `#FCD860`) hanya muncul di dalam artwork/gambar proyek, bukan di elemen UI.
2. **Section bergantian gelap–terang.** `#141414` (gelap) → `#FFFFFF` (putih) → `#141414` → `#F6F6F6` (soft). Lapisan dibedakan lewat perubahan warna background, bukan shadow.
3. **Sudut tajam vs. kapsul.** Elemen statis (kartu, badge, chip) semuanya **bersudut tajam (radius 0)**; hanya elemen interaktif (tombol) yang **full pill (radius 999px)**. Kontras bentuk ini yang jadi karakter utama desain.
4. **Flat sepenuhnya.** Tidak ada drop shadow di mana pun. Garis pemisah hanya hairline 1px.
5. **Ritme editorial.** Jarak antar baris karya sangat lebar dan konsisten (124 px), margin halaman lega (120 px), tipografi display besar dengan tracking negatif.
6. **Dua jenis huruf.** Neo-grotesque (kelas Inter) untuk semua teks; ultra-condensed heavy display (kelas Anton) hanya untuk wordmark logo & eyebrow nama — ini aksen identitas personal.

---

## 2. Warna

### Primitives

| Token | Hex | Pemakaian terukur |
| --- | --- | --- |
| `gray-950` | `#141414` | Background hero & section "Selected Works" (Beranda) |
| `gray-900` | `#323232` | Warna teks utama di atas putih; background kartu media di section gelap |
| `gray-600` | `#4C4C4C` | Border tombol/hairline di atas gelap |
| `gray-500` | `#8A8A8A` | Teks sekunder/caption di atas putih |
| `gray-400` | `#A4A4A4` | Label mikro di atas putih (kategori, heading footer) |
| `gray-400d` | `#909090` | Label mikro di atas gelap |
| `gray-350` | `#BABABA` | Caption/teks sekunder di atas gelap |
| `gray-300` | `#DEDEDE` | Border tombol/hairline di atas putih |
| `gray-100` | `#EEEEEE` | Background badge logo |
| `gray-50` | `#F6F6F6` | Background footer, thumbnail karya, chip statistik |
| `gray-25` | `#F8F8F8` | Fill placeholder foto di section About |
| `white` | `#FFFFFF` | Background terang; teks judul di atas gelap |

### Semantic (dipakai di kode)

| Token | Terang | Di atas gelap (`--text` → `#FFF`) |
| --- | --- | --- |
| `bg` | `#FFFFFF` | `#141414` |
| `bg-soft` | `#F6F6F6` | `#323232` |
| `text` / `text-inverse` | `#323232` | `#FFFFFF` |
| `text-secondary` | `#8A8A8A` | `#BABABA` |
| `text-faint` (label) | `#A4A4A4` | `#909090` |
| `border` | `#DEDEDE` | `#4C4C4C` |
| `border-strong` | `#323232` | `#FFFFFF` |

### Aksen (hanya di artwork proyek)

| Token | Hex | Catatan |
| --- | --- | --- |
| `accent-blue` | `#00458A` | Muncul di screenshot dashboard/ilustrasi — sengaja **tidak** dipakai di UI |
| `accent-yellow` | `#FCD860` | Sama, hanya di artwork |

### Permukaan konten studi kasus

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `cs-note-bg` | `#E1F0FF` | Kartu insight pada section masalah studi kasus |
| `cs-quote-bg` | `#FFFCDD` | Kartu testimoni pengguna |
| `cs-quote-ink` | `#735200` | Teks di kartu testimoni |

Token ini khusus untuk blok naratif studi kasus. Bukan warna UI umum — jangan dipakai untuk tombol, link, atau state.

---

## 3. Tipografi

### Font

| Peran | Stack | Catatan |
| --- | --- | --- |
| **Sans (utama)** | `"Inter", ui-sans-serif, system-ui, …` | Neo-grotesque: "a" dua lantai, "g" satu lantai, terminal rata. Dipakai untuk headline, judul, body, nav, tombol. |
| **Display** | `"Anton", "Archivo Narrow", "Oswald", …` | Ultra-condensed heavy (kelas Druk Condensed). **Hanya** untuk wordmark `FAIRUZZZ` dan eyebrow `FAIRUZ FADHLI`. Font asli tidak teridentifikasi pasti — Anton adalah padanan terdekat. |

### Skala (nilai terukur)

| Token | Size / Line-height | Tracking | Weight | Pemakaian |
| --- | --- | --- | --- | --- |
| `display` | 38 / 44 px | −0.02em | 500 | Hero headline, judul halaman & section ("All Wooorks", "Selected Works") |
| `title-lg` | 32 / 40 px | −0.01em | 500 | Judul kartu karya, lead About, **angka statistik (85%, +45%)** |
| `title-md` | 28 / 36 px | 0 | 500 | Link nav footer ("(1) Home") |
| `wordmark` | 28 px (display) | −0.01em | Anton 400 | Badge logo — cap-height terukur ≈ 21 px |
| `eyebrow` | 19 px (display) | +0.02em | Anton 400 | Nama di hero — cap-height terukur ≈ 14 px |
| `menu` | clamp(44–92 px) / 1.02 | −0.02em | 500 | Link navigasi fullscreen — **konteks khusus menu**, bukan heading halaman |
| `body` | 16 / 32 px | 0 | 400 | Paragraf About (line-height 2.0 memang longgar — terukur 32 px) |
| `body-sm` | 15 / 24 px | 0 | 400 | Caption statistik, teks footer |
| `label` | 13 / 16 px | +0.08em | 500 | Label kategori ("HUKUMONLINE.COM"), heading footer — **UPPERCASE** |
| `button` | 14 / 20 px | 0 | 500 | Label tombol pill |

**Aturan cepat:**

- Judul besar selalu weight **500 (medium)** dengan tracking negatif — bukan bold.
- Semua label mikro: UPPERCASE + letter-spacing +0.08em + warna muted.
- Body selalu regular 400; jangan pakai weight lebih berat untuk paragraf.
- Line-height body = 2.0 (sengaja longgar, kesan editorial).

---

## 4. Spacing & Layout

### Skala spacing (basis 4 px)

`4 · 8 · 12 · 16 · 24 · 32 · 45 · 64 · 96 · 124`

| Nilai kunci | Ukuran | Terukur dari |
| --- | --- | --- |
| `gap-row` | **124 px** | Jarak vertikal antar baris karya — identik di kedua halaman |
| `gap-media-text` | **45 px** | Jarak kolom media → kolom teks |
| `page-padding-x` | **120 px** | Margin kiri/kanan di kanvas 1440 |
| `content-width` | **1200 px** | 1440 − 2×120 |
| `section-padding-y` | ± **140–166 px** | Padding vertikal section besar |

### Grid baris karya (dua pola terukur)

| | Beranda ("Selected Works") | Works ("All Wooorks") |
| --- | --- | --- |
| Media | **692 × 448 px** (rasio 1.545) | **590 × 382 px** (rasio 1.545) |
| Posisi media | x = 120 (kiri margin) | x = 120 (kiri margin) |
| Kolom teks mulai | x = **857** | x = **755** |
| Jarak antar baris | 124 px | 124 px |

Struktur tiap baris: `[media] → 45px → [label / judul / blok statistik]`.
Blok statistik berada dekat dasar baris (sejajar bagian bawah media), bukan langsung di bawah judul.

### Layout About (Beranda)

| Elemen | Nilai terukur |
| --- | --- |
| Foto portrait | **180 × 220 px**, x = 235, fill `#F8F8F8` (placeholder), sudut tajam |
| Tombol "More About Me" | **140 × 50 px**, x = 235, tepat di bawah foto |
| Kolom teks | mulai x = 743, lebar ± 498 px |
| Lead paragraph | `title-lg` 32/40, `#323232`, 4 baris |
| Body paragraph | `body` 16/32, `#8A8A8A`, 5 baris |

### Header

| Elemen | Nilai terukur |
| --- | --- |
| Posisi | **fixed** di atas halaman (max-width 1440 px, `--page-padding-x`) |
| Tinggi area header | ± 80 px (konten berada di y 16–64) |
| Badge logo | **95 × 40 px** di x = 120 (margin kiri) |
| Tombol Menu | **100 × 48 px** rata kanan (x = 1220–1320) |
| Scroll behavior | Saat halaman discroll: header fade out (`opacity 0`, `translateY(-10px)`, pointer-events off). 260 ms setelah scroll berhenti: fade in 0.28 s |
| Tombol Menu (global) | Pill solid `#141414`, border `#4C4C4C`, label putih — supaya tetap terbaca di atas section gelap maupun terang |

---

## 5. Radius, Border, Shadow

| Properti | Nilai | Aturan |
| --- | --- | --- |
| Radius default | **0 px** | Kartu media, badge logo, chip statistik — semua tajam (terverifikasi dari profil piksel sudut) |
| Radius `xs` | 2 px | Opsional untuk elemen kecil bila terasa terlalu keras |
| Radius `pill` | **999 px** | Semua tombol (Menu, More About Me) |
| Border | 1 px solid | `#DEDEDE` di atas putih · `#4C4C4C` di atas gelap · `#323232` untuk tombol outline di atas putih |
| Shadow | **tidak ada** | Jangan tambahkan elevasi/shadow — desain flat total |

---

## 6. Komponen

### 6.1 Badge Logo (`FAIRUZZZ`)

- Kotak `#EEEEEE`, **sudut tajam**, ukuran 95 × 40 px, padding-x ± 9 px.
- Teks font **display (Anton) 28 px**, `#323232`, uppercase, tracking sedikit rapat.
- Tanpa border, tanpa shadow.
- Dipakai di header kedua halaman; di section gelap badge tetap `#EEEEEE` (kontras terang di atas gelap — jangan di-invert).

### 6.2 Tombol Pill (Menu / More About Me)

- Bentuk kapsul penuh (radius 999px), background transparan, **border hairline 1 px**, tanpa shadow.
- Varian gelap (hero): border `#4C4C4C`, teks `#FFFFFF`, ukuran 100 × 48 px.
- Varian terang (Works / About): border `#DEDEDE` (Menu) atau `#323232` (More About Me), teks `#323232`.
- **Header global (fixed)** memakai varian solid: background `#141414`, border `#4C4C4C`, label putih — supaya tetap terbaca saat header mengambang di atas section terang maupun gelap.
- Label 14 px medium.

### 6.3 Baris Karya (Work Row)

```
[ media 1.545:1 ]  45px  [ LABEL          ]
                           [ Judul karya    ]
                           [ 32/40, 2–3 baris]
                                 ↓ (dorong ke bawah)
                           [ chip statistik ]
                           [ caption        ]
```

- **Label kategori**: `label` 13 px uppercase — `#909090` di atas gelap, `#A4A4A4` di atas putih.
- **Judul**: `title-lg` 32/40, `#FFFFFF` (gelap) / `#323232` (putih), maksimal 3 baris.
- **Chip statistik**: kotak `#F6F6F6` sudut tajam ± 108 × 52 px, berisi angka `title-lg` 32 px `#323232`, padding ± 10 px. Angka dan chip berada di tengah geometris chip.
  - Di section gelap: **tanpa chip** — angka 32 px `#FFFFFF` langsung di atas background.
  - Caption di **luar** chip, di bawahnya: `body-sm` 15/24, `#8A8A8A` (terang) / `#BABABA` (gelap), maks. 2 baris.

### 6.4 Footer

- Background `#F6F6F6`, tinggi ± 682–685 px, padding-x 120 px.
- Tiga kolom grid dengan heading label mikro dalam tanda kurung: `(NAVIGATION)` · `(DETAIL)` · `(SOCIAL)` — 13 px uppercase `#A4A4A4`.
- **Navigation**: daftar bernomor `(1) Home`, `(2) Work`, `(3) About` — `title-md` 28 px `#323232`; angka `(1)` weight lebih ringan dari labelnya.
- **Detail**: paragraf ajakan (`body-sm`, `#8A8A8A`), email bergaris bawah (`#323232`), lokasi ("Based in Tangerang & Jakarta").
- **Social**: link `Threads` & `LinkedIn` dengan ikon panah ↗ (tanpa underline) — hover: underline/opacity.

### 6.5 Fullscreen Menu

Overlay navigasi yang diadaptasi dari pola creativegiants, diterjemahkan sepenuhnya ke token sistem ini.

- **Latar**: fullscreen `#141414`, terdiri dari **tiga panel** yang meluncur turun berurutan saat dibuka. Panel tengah memakai `#323232` agar gerakan berlapis terbaca; panel terakhir `#141414` menutup semuanya.
- **Frame**: max-width 1440 px, padding-x `--page-padding-x`, baris header 80 px, konten `1fr`, footer `auto`.
- **Top bar**: badge logo 95×40 dan tombol pill 100×48 yang sama dengan header biasa. Saat dibuka, label "Menu" bergulir ke "Close" di dalam slot 1 em. Border hairline `#4C4C4C`, tanpa shadow.
- **Navigasi**: grid 3 kolom `1fr 2fr 1fr`; daftar link berada di kolom 2. Teks memakai token `menu` (Inter 500, tracking −0.02em, line-height 1.02) berwarna putih. Setiap item link di-mask `overflow: hidden`.
- **Hover**: seluruh daftar turun ke opacity 0.35, link yang di-hover kembali ke 1 dan bergeser 0.06em ke kanan. Tanpa shadow/underline pada link raksasa.
- **Footer overlay**: 3 kolom — legal + social (kiri), email + lokasi (tengah), dan media foto portrait 9:16 selebar maks 140px (mengecil ke 120/110/90 pada viewport pendek), rata kanan bawah, caption "More about me ↗" di atasnya. Foto tampil utuh tanpa crop. Pada mobile, media dan caption rata kiri.
- **Konten menu**: Home · Work · About · Contact (`mailto:`). Menu adalah dialog modal: `Esc` menutup, fokus terkurung di dalam overlay, scroll halaman dikunci.
- **Aksesibilitas**: tombol pemicu `aria-haspopup="dialog"`; overlay memakai `aria-modal`, `inert` saat tertutup, dan mengembalikan fokus ke tombol Menu setelah ditutup.

---

## 7. Anatomi Halaman (blueprint terukur)

### Beranda — 1440 × 4625 px

| Section | Rentang y | Background | Isi |
| --- | --- | --- | --- |
| Hero | 0 – 1202 | `#141414` | Header; eyebrow nama (y 436); headline 2 baris (y 472–552); 4–5 thumbnail kecil tersebar asimetris di sekitar headline |
| About | 1202 – 1862 | `#FFFFFF` | Foto 180×220 (kiri, x 235) + tombol More About Me; lead 4 baris + body 5 baris (kolom teks x 743) |
| Selected Works | 1862 – 3940 | `#141414` | Judul section "Selected Works" (38 px, y 2028); 3 baris karya (media 692×448) di y 2188 / 2760 / 3333 |
| Footer | 3940 – 4625 | `#F6F6F6` | 3 kolom: (NAVIGATION) / (DETAIL) / (SOCIAL) |

### Works — 1440 × 2596 px

| Section | Rentang y | Background | Isi |
| --- | --- | --- | --- |
| Header + Judul | 0 – 300 | `#FFFFFF` | Badge logo & Menu; judul "All Wooorks" 38 px di y 174 |
| Daftar karya | 300 – 1914 | `#FFFFFF` | 3 baris (media 590×382) di y 364 / 870 / 1376. Baris 3 tanpa statistik (judul 3 baris) |
| Footer | 1914 – 2596 | `#F6F6F6` | Sama seperti Beranda |

**Catatan konten (ejaan sengaja dari desain):** "All Wooorks" (tiga "o"), wordmark "FAIRUZZZ" (tiga "Z"), dan eyebrow "FAIRUZ FADHLI" — pertahankan sebagai bagian dari gaya.

---

## 8. Responsif (panduan)

Mockup hanya mendefinisikan desktop 1440 px. Panduan turunan:

| Breakpoint | Perubahan |
| --- | --- |
| `< 1200px` | `page-padding-x` 48 px |
| `< 768px` | Padding 24 px; `display` 32 px, `title-lg` 26 px, `title-md` 22 px; `gap-row` 64 px; section padding 96 px |
| `< 768px` (menu) | Menu satu kolom: navigasi memenuhi kolom tunggal, media foto portrait di kiri bawah, footer menumpuk; link 44 px |
| Semua mobile | Baris karya menumpuk vertikal: media full-width (rasio 1.545 tetap) lalu kolom teks di bawahnya; About menumpuk (foto di atas teks); footer 1 kolom |

---

## 9. Cara Pakai Token

**CSS**

```html
<link rel="stylesheet" href="design system/tokens.css" />
```

```html
<!-- section gelap -->
<section class="theme-dark">
  <h1 class="t-display">Designing products with curiosity.</h1>
  <p class="t-label">Project Category</p>
</section>
```

Semua nilai bisa dipakai lewat var, contoh: `color: var(--text-secondary); padding: var(--space-6) var(--page-padding-x); border-radius: var(--radius-pill);`.

**JSON** — `tokens.json` bisa langsung dikonsumsi generator (Style Dictionary, Tailwind theme, dsb.).

**Font** — muat Inter (400/500/600) dan Anton dari Google Fonts, atau self-host.

---

## 10. Motion — Fullscreen Menu

Ease utama `--ease-main`: `cubic-bezier(0.65, 0.01, 0.05, 0.99)` — mulai tegas, berhenti lembut (pola yang sama dengan creativegiants). Default durasi menu 900 ms.

| Tahap | Target | Nilai |
| --- | --- | --- |
| Buka — curtain | 3 panel latar | y `−101% → 0`, 0.7 s, stagger 0.15 s |
| Buka — link | teks link di dalam mask | y `130% → 0`, 1 s, stagger 0.06 s |
| Buka — label tombol | 2 label bertumpuk | y `0 → −100%`, 0.6 s, stagger 0.12 s |
| Buka — meta | blok footer | opacity `0 → 1`, y `16 → 0`, 0.75 s, stagger 0.06 s |
| Buka — portrait | `clip-path` | inset bawah `100% → 0`, 1 s |
| Tutup | sheet konten + panel | sheet y `→ −110%` dan panel y `→ −101%`, 0.9 s, stagger 0.06 s; label kembali ke "Menu"; top bar memudar 0.78–1.0 s sebelum overlay tersembunyi |

`prefers-reduced-motion: reduce` → semua state akhir diterapkan langsung tanpa pergerakan.

Aturan: animasi hanya menyentuh `transform`, `opacity`, dan `clip-path`; tidak ada shadow, blur, atau perubahan warna background section. Scroll halaman dikunci selama menu terbuka dan Lenis dihentikan.

### Header Scroll

Header utama bersifat fixed. Selama halaman discroll, `data-scrolling="true"` diterapkan pada `.site-header` → `opacity: 0`, `translateY(-10px)`, `pointer-events: none` (transisi hide 0.16 s). Setelah 260 ms tanpa scroll, atribut dilepas dan header fade in kembali (0.28 s). Saat menu fullscreen dibuka, atribut dibersihkan agar tombol Menu tidak tertinggal dalam state hidden.

Aturan: hanya `transform` dan `opacity` yang dianimasikan; tidak ada shadow atau perubahan warna background section.

---

## 11. Catatan & Limitasi

- Ekstraksi dilakukan dari **gambar mockup 2 halaman** — bukan dari kode sumber. Nilai adalah hasil pengukuran pixel dan sudah dibulatkan; toleransi ±1–2 px.
- **Font asli tidak teridentifikasi pasti.** Inter & Anton adalah padanan terdekat berdasarkan analisis bentuk huruf. Jika punya akses ke file desain (Figma), verifikasi nama font di sana.
- Rasio kartu media terukur **1.545** (bukan rasio standar 3:2 = 1.5) — pakai nilai terukur.
- Warna aksen biru/kuning **bukan** bagian UI situs; jangan gunakan untuk tombol/link/state.
- State interaktif (hover, focus, active) tidak terdokumentasi di mockup statis — definisikan terpisah mengikuti prinsip: perubahan hanya lewat opacity/underline/warna, tanpa shadow.
- Menambahkan komponen baru? Ikuti aturan bentuk: statis = tajam, interaktif = pill, tanpa shadow.
