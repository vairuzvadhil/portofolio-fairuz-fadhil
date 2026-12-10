# 04 — Cazbox revision: assets, motion deck, showcase geometry

Status: resolved
Type: task
Date: 2026-12-02

## Question / task

Tujuh revisi pada `/works/cazbox-supply-management`, disusun mengikuti Figma
`PORTOOO` (`6HxjGliGwwJa4Juiwobg3z`): hero, meta tim, overview, warna copy,
kartu problem, deck "Understanding the Users", dan geometri showcase.

## Answer

Semua tujuh item selesai. Sumber geometri = node Figma berikut.

| # | Item | Node / ukuran Figma | Hasil |
| --- | --- | --- | --- |
| 1 | Hero naik dari bawah + `hero-preview.png` | Hero `436:1348` (895×480) | `gsap.from` gaya DSAI di `scroll-motion.tsx`; media `overflow: visible` |
| 2 | Tooltip tim | `tooltip-role` `1341:394` | `Intan Ratna Wulan`/Product Manager, `Stephan Immanuel`/Product Owner |
| 3 | Overview preview | `616:273/274/275`; pair 489×448, chart 997×542 | `preview-01/02` pair + `preview-03` chart |
| 4 | Warna copy Business Landscape | `449:1613` `#323232` SemiBold | `.cs-body--strong` → `--color-text-strong` (neutral-11) |
| 5 | Kartu The Problem | `478:510` Group 112 (284/285/284, ±4°) | `.cs-evidence` dipertahankan, proporsional |
| 6 | Deck + carousel | Kartu `469:108/470:114/469:111`; kontrol `1365:538` | motion.dev drag/caret/keyboard, warna solid per role, autoplay 15s IO-gated |
| 7 | Showcase Solution | `605:150` dll; single 997×644, pair 488.5×500.5 | Panel ber-ratio, asset di-`contain`; mobile 1:1 |

## Keputusan

- **`motion` (motion.dev) ditambahkan** sebagai dependency runtime (revisi
  pertama `npm install motion`, v14.14.0). Alasan tertulis: swipe/physics card
  stack tidak ditangani GSAP dengan baik; motion.dev menyediakan `drag` +
  gesture yang dipakai di sini.
- **Carousel = deck kartu** (dikonfirmasi user): node `1365:538` ternyata bar
  kontrol (progress 98×8 + 2 dot + tombol Pause), dan `card-testi` murni teks
  role + quote. Jadi autoplay memindahkan kartu aktif, bukan slideshow gambar.
- **Warna kartu per role** dari token baru: Merchant `#fffcdd`, Operations
  `#eaf8f5`, Reviewer `#f9ecf7` (border + teks menyertai).
- **Motion vs CSS:** motion.dev hanya memiliki `rotate`/`x`/`y`; ukuran/opasitas
  per depth tetap milik CSS (`[data-depth]`) agar breakpoint bisa menimpanya.

## Verifikasi

- `npm run lint` — bersih.
- `npm run typecheck` — bersih.
- `npm run build` — sukses; `/works/cazbox-supply-management` statis.
- `npx playwright test` — **161 lulus** (15 skip), desktop + mobile.
- Screenshot browser nyata (1440 & 390) untuk hero, overview, landscape, deck,
  showcase; diukur ulang: showcase desktop 997×644 / 488.5×500.5 (±2),
  mobile 12 panel semuanya 1:1 (336×336 di 390, 358×358 di Pixel 7), tanpa
  overflow horizontal.

## Comments

- 2026-12-02 — GATE-FIGMA dibuka: bridge WebSocket port 9223, file `PORTOOO`.
  Screenshot tiap node (overview, deck, gallery, landscape, evidence) diambil
  sebagai bukti sebelum mengubah geometri.
- 2026-12-02 — `.cs-body--strong` global **tidak** diubah; DSAI memakai kelas
  yang sama untuk subheading `#8a8a8a`, jadi warna baru di-scope ke
  `.case-study--cazbox-supply-management`.
- 2026-12-03 — Koreksi geometri overview dari Figma `Frame 117` (`616:277`):
  panel pair 489×448 dan chart 997×542 tetap, tetapi tiga aset **bukan** di
  `contain` center:
  - `preview-01` — kotak 400×227 di (45, 118) → `box { left 9.202, top 26.339,
    width 81.8, height 50.67 }`;
  - `preview-02` — kotak 386×374 di (102, 74), flush pojok kanan-bawah →
    `box { left 20.859, top 16.518, width 78.937, height 83.482 }`;
  - `preview-03` — kotak 790×462 di (104, 0), flush atas (bukan center 40px) →
    `box { left 10.431, top 0, width 79.238, height 85.24 }`.
  Ketiga rasio aset = rasio kotak (tanpa crop), jadi `box` ditempatkan absolut
  dalam panel. Field baru `CaseStudyMedia.box` + renderer `.cs-chart__panel`
  memakai `--cs-shot-ratio`; padding inset desktop 103/104 dihapus. Hasil ukur
  di 1440: preview-01 400×227 @ 9.2%/26.3%, preview-02 386×374 (mentok kanan
  & bawah), preview-03 790×462 @ 10.4%/0%. Tes baru: "overview previews sit
  where Figma draws them".
- 2026-12-03 — Deck "Understanding the Users" dikoreksi ke Figma `Frame 215` /
  `Group 146` (`1080:3475`). Empat temuan: (1) kartu **fan ke samping**, bukan
  naik tegak — Reviewer +3° geser kiri, Operations −2° geser kanan; (2) ketiga
  kartu **opacity 1** di Figma (CSS lama `0.55` → terlihat pudar); (3) kutipan
  dipecah **paragraf** dengan berat **Light 300** (`card-testi 1-3`), sehingga
  tinggi kartu 630px ≈ 628px Figma (bukan 534px); (4) carousel `1365:538`
  adalah **progress bar** (track 98×8 + fill `#4f4f4f` mengisi 15s + 2 dot 8×8),
  bukan dot yang membesar. Perubahan: `DESKTOP_SHAPES` `{x, y, rotate}`; field
  `Testimonial.paragraphs: string[]`; token `--font-weight-light`; tombol jeda
  ber-ikon Phosphor; `animation-end` memajukan kartu (satu penggerak, tidak
  dobel dengan interval lama). Tes baru: "deck fans the cards sideways and keeps
  them fully opaque" (desktop), "the active slide is a 15s progress bar with a
  Phosphor pause icon". Gate: lint/typecheck/build bersih, e2e **166 lulus**
  (16 skip).
- 2026-12-03 — Deck dibuat **compact** karena carouselnya jatuh di bawah layar.
  Kartu setinggi Figma menaruh deck 950px (kartu depan 630, kartu belakang
  773–807, stage dikunci 814), jadi progress bar ada di top 954 pada viewport
  900. Deck kini punya token ritmenya sendiri (`--cs-deck-line` 26,
  `--cs-deck-quote-gap` 22, `--cs-deck-card-pad` 22/22/36) dan stage mengikuti
  kartu (`--cs-deck-stage` 656) alih-alih kanvas Figma; jarak kontrol 80→40;
  blok ≤1099px tidak lagi mengunci stack 560. Desktop: kartu depan 490px, deck
  752px, kontrol bottom 796 (viewport 768) — masuk satu layar. Mobile dirapatkan
  lagi (24/16/16-16-24), deck 390px 808→714. Tes baru: "the deck and its controls
  stay within one laptop viewport". Fixture offset `case-study-model.spec.ts`
  disesuaikan (dua section setelah deck naik 198px → 7909/9188). Gate:
  lint/typecheck/build bersih, e2e **169 lulus** (17 skip).
- 2026-12-03 — Durasi autoplay deck dinaikkan **15s → 25s** (`AUTOPLAY_MS`),
  karena satu kutipan penuh butuh waktu baca lebih lega. Fallback CSS ikut jadi
  `25000ms`; nama tes dan asersi durasi (`"25s"`) disesuaikan. Gate:
  lint/typecheck/build bersih, e2e **169 lulus** (17 skip).
- 2026-12-03 — **Koreksi keputusan mobile showcase.** Item #7 dulu "mobile 1:1":
  semua panel dipaksa persegi. Ternyata salah — memaksa persegi mengecilkan panel
  penuh lanskap. Percobaan lanjutan membuat tiap panel "memeluk rasio aset" dan
  crop mengisi tepi juga salah: crop bleed ke tepi sehingga surface `neutral-01`
  (container) hilang. Keputusan final: di `≤767px` mobile **sama seperti desktop** —
  panel memakai rasio panel Figma + penempatan `box`, jadi surface `neutral-01`
  membungkus tiap crop dengan margin terlihat (27–56px di 390px). Lihat CHANGELOG
  "Koreksi: container panel dikembalikan".
