# Changelog — Cazbox dashboard follow-up

Append-only. Entri terbaru di bawah.

> Ringkasan tingkat proyek (status, harapan modernisasi, dan changelog resmi)
> dicatat di `project-brief.md`, bukan di sini. File ini menyimpan detail
> teknis per effort; setiap perubahan di sini wajib diringkas ke
> `project-brief.md`.

## 2026-11-25 — Riwayat & validasi aset

Menambahkan jejak perubahan untuk effort `dashboard-terbaru`:

- `.scratch/cazbox-dashboard-followup/spec.md`
- `.scratch/cazbox-dashboard-followup/map.md`
- `.scratch/cazbox-dashboard-followup/issues/01-asset-and-visual-validation.md`
- `.scratch/cazbox-dashboard-followup/issues/02-accessibility-animation-regression.md`
- `.scratch/cazbox-dashboard-followup/issues/03-follow-up-cleanup.md`

Validasi aset lewat HTTP pada server lokal:

| Aset | Status | Tipe |
| --- | --- | --- |
| `hero-preview.png` | 200 | image/png |
| `flow.mp4` | 200 | video/mp4 (131148 B) |
| `flow.png` | 200 | image/png |
| `designgoal-01..04.png` | 200 | image/png |
| `overview-dashboard.png`, `overview-chart.png` | 200 | image/png |
| `solution-overview.png` | 200 | image/png |

## 2026-11-25 — Regresi E2E ditambahkan

`tests/e2e/case-study.spec.ts` sekarang mencakup:

- hero memakai `hero-preview.png` dan bukan `hero-dashboard.png`, dengan rasio
  media mendekati `895 / 480`;
- empat kartu `.cs-goal` dengan ilustrasi `designgoal-01..04.png`;
- empat step galeri, 12 shot, dan 11 caption (satu pair memang tanpa caption);
- video flow punya `poster`, `src`, dan HEAD request `video/mp4` / `image/png`
  berhasil;
- tidak ada overflow horizontal pada viewport proyek.

## 2026-11-25 — Bug layout ditemukan dan diperbaiki

Dua penyebab overflow horizontal nyata, ditemukan lewat sweep lebar viewport:

1. `.cs-evidence` memakai track fixed `301px 285px 302px`, total 972px, pada
   kolom konten yang lebih sempit (837px di viewport 1280). Diganti ke track
   proporsional `284fr 285fr 284fr`.
2. `.cs-meta` memakai `246px 248px 254px` (748px) sehingga meluber di rentang
   1100–1199px. Diganti ke `246fr 248fr 254fr 45fr`.

Sweep setelah perbaikan: 1920, 1440, 1366, 1280, 1200, 1100, 1024, 834, 768,
430, 412, 390, 360 — semuanya `ok`.

## 2026-11-25 — Kartu evidence disamakan dengan Figma Group 112

Figma `Group 112` (node `478:510`) menunjukkan:

- lebar grup 972; kartu di `x=13`, `x=356`, `x=702`; lebar 284 / 285 / 284;
- `column-gap` 60px;
- kartu 1 `rotation: 4°`, kartu 2 `0°`, kartu 3 `-4°`.

Perubahan pada `app/works/cazbox-supply-management/case-study.css`:

- `grid-template-columns: 284fr 285fr 284fr`;
- `column-gap: 60px`;
- `transform: rotate(4deg)` pada kartu 1, `rotate(-4deg)` pada kartu 3.

Hasil ukur di canvas 1440: kartu di `x=5 / 356 / 692` (kotak rotasi), lebar
300 / 284 / 302, offset meta tetap `0 / 246 / 494 / 747`.

## 2026-11-25 — Aset lama dihapus

Menghapus 20 aset yang tidak lagi dirujuk `app/`, `components/`, maupun
`tests/`, setelah memastikan tidak ada yang hilang permanen.

| Aset | Status pemulihan |
| --- | --- |
| `hero-dashboard.png`, `goal-merchant/-operations/-reviewer/-workflow.png`, `problem-manual/-tracking/-transparency.png` | tracked git, bisa dipulihkan via `git checkout` |
| `displaying-essential-information.png`, `enabling-faster-decision.png`, `ensuring-data-integrity.png`, `highlighting-submissions.png`, `improving-information-transparency.png`, `providing-transparency-01/-02.png`, `simplifying-product-distribution.png`, `streamlining-product-management.png` | checksum identik dengan `asset/studycase/dashboard/dashboard-terbaru/*.png` |
| `preview-01/-02/-03.png` | masih ada di `asset/studycase/dashboard/dashboard-terbaru/` |

Ukuran folder turun dari 8.4M menjadi 5.6M (23 file tersisa, semuanya dipakai).
Verifikasi ulang: lint, typecheck, build bersih; 36 E2E lulus.

## 2026-11-25 — Verifikasi akhir

- `npm run lint` — bersih.
- `npm run typecheck` — bersih.
- `npm run build` — sukses; `/works/cazbox-supply-management` prerender statis.
- `npx playwright test` — **36 lulus** (sebelumnya 26).
- MCP Figma terhubung: file `PORTOOO` (`6HxjGliGwwJa4Juiwobg3z`), bridge
  WebSocket port 9223.
- Tidak ada staging/commit otomatis; working tree pre-existing dibiarkan utuh.

## 2026-11-25 — Audit fidelity lanjutan (brief v1.2.0)

Ringkasan resmi ada di `project-brief.md`. Di bawah ini detail teknisnya.

| Jam | Temuan | Perbaikan |
| --- | --- | --- |
| 12:44 | Tes overflow mobile gagal (494px vs 413px) — server port 3100 dipakai ulang Playwright | Matikan server, verifikasi ulang terhadap build segar |
| 12:46 | Kartu deck 488/527/514px tetap dipakai di mobile | Ganti custom property inline ke `data-depth` agar media query menang |
| 12:48 | Galeri: inline `aspectRatio` menimpa CSS; panel step 1–2 di Figma `644`, step 3–4 `500` | Tambah field `panel` pada `ShotImage` |
| 12:50 | Evidence: gutter 60px salah, padding 26/24/37 tidak simetris, jarak judul→isi 16px | Gutter **42px**, padding 24px, jarak 32px, track `301/285/302` |
| 12:52 | Spacing section meleset dari Figma | `cs-body` 40, `--tight` 32, pullquote 80, `--roles` 32, goals 80, deck 80 |
| 12:54 | Kartu testimoni memakai Plus Jakarta Sans; Figma `Averia Serif Libre` 20/32 | Tambah font + token `--font-family-serif` |
| 12:56 | Deck bukan model Figma (panah di bawah, kartu sama besar, teks kiri) | Stage `913×814`, panah samping 58px, kartu 488/527/514 rotasi 0/+3/−2, teks center, progress 56px |
| 12:58 | Chart overview hanya gambar 448px; `margin-top` kalah oleh `.cs-shot` | Panel `997×542` + padding inset, `margin: 20px 0 0` |
| 13:00 | Deviasi section −194px | Semua section dalam **2px** dari Figma |

Hasil ukur akhir (canvas 1440, `offsetTop` murni — `getBoundingClientRect`
tercemar transform GSAP):

| Section | Figma | Render | Δ top | Δ tinggi |
| --- | --- | --- | --- | --- |
| business-landscape | 2878 | 2879 | +1 | 0 |
| the-problem | 4151 | 4152 | +1 | 0 |
| understanding-the-users | 5544 | 5546 | +2 | −1 |
| setting-design-goals | 8102 | 8103 | +1 | −1 |
| solution | 9382 | 9382 | 0 | −1 |

Gate: lint bersih, typecheck bersih, build sukses, `playwright test` 36/36 hijau.

## 2026-12-02 — Tujuh revisi Cazbox (aset, motion deck, geometri showcase)

Revisi atas permintaan user, seluruhnya dari Figma `PORTOOO`:

- Hero memakai gerak "naik dari bawah" ala DSAI (`scroll-motion.tsx`),
  `.cs-hero__media` route `overflow: visible`.
- Meta tim: Intan Ratna Wulan (Product Manager) & Stephan Immanuel
  (Product Owner) dengan tooltip role.
- Overview pakai `preview-01/02` (pair) + `preview-03` (chart) dari
  `dashboard-terbaru`; panel Figma 489×448 dan 997×542.
- Copy Business Landscape jadi neutral-11 via token `--color-text-strong`
  (di-scope ke Cazbox; DSAI memakai `.cs-body--strong` untuk warna lain).
- Deck "Understanding the Users" ditulis ulang memakai **motion.dev**: swipe
  (drag), caret, keyboard; warna solid per role dari token baru; autoplay 15s
  yang hanya aktif saat deck terlihat (`IntersectionObserver`) + tombol Pause
  (Figma `1365:538`). Dependency runtime baru `motion` (v14.14.0).
- Showcase Solution: panel single 997×644, pair 488.5×500.5 (asset `contain`),
  mobile semua 1:1.

Detail di `issues/04-cazbox-revision-motion-showcase.md`. Gate: lint/typecheck/
build bersih, `playwright test` **161 lulus** (15 skip).

Test baru/berubah:

- `tests/e2e/case-study-deck.spec.ts` (baru) — caret/keyboard, swipe, autoplay
  IO-gated + pause, warna/font per role.
- `case-study.spec.ts` — hero rise, dimensi showcase Figma, overview preview.
- `case-study-model.spec.ts` — tim Cazbox kini punya tooltip.
- `mobile-layout.spec.ts` — showcase 1:1 di mobile; deck spill via `.cs-deck`.

## 2026-12-03 — Koreksi penempatan overview dari Figma

Panel overview benar sejak awal, tetapi tiga aset di dalamnya sebelumnya
`contain` center; Figma `Frame 117` (`616:277`) menempatkannya persis:

| Aset | Kotak Figma | Posisi |
| --- | --- | --- |
| `preview-01` | 400×227 | inset (45, 118) |
| `preview-02` | 386×374 | flush pojok kanan-bawah (102, 74) |
| `preview-03` | 790×462 | flush atas (104, 0) |

Perubahan: field `CaseStudyMedia.box` (persen panel) + renderer `Shot` dan
`.cs-chart__panel` menempatkan gambar absolut; `.cs-chart__panel` memakai
`--cs-shot-ratio` dan melepas padding inset 103/104. Aturan mobile 1:1
di-scope ke `.cs-gallery` agar panel overview tidak ikut jadi bujur sangkar.

Gate: lint/typecheck bersih; e2e relevan **40 lulus** (14 skip) di desktop +
mobile; ukuran render 1440 = Figma (preview-01 400×227, preview-02 mentok
kanan-bawah, preview-03 790×462 @ top 0); tanpa overflow horizontal. Tes baru
"overview previews sit where Figma draws them".

## 2026-12-03 — Deck "Understanding the Users" disamakan Figma

Empat koreksi pada card stack (Figma `Frame 215` / `Group 146`, `1080:3475`):

- **Fan, bukan tumpukan tegak.** Tiga kartu fan ke samping dari pusat — depan
  center, Reviewer (pink) +3° geser kiri, Operations (green) −2° geser kanan.
  Sebelumnya kartu belakang naik lurus (`y: -60/-110`) sehingga terasa tidak
  natural. `DESKTOP_SHAPES` kini `{x, y, rotate}`; mobile hanya tilt (tanpa x,
  agar sudut tidak keluar layar).
- **Opacity penuh.** Figma menggambar ketiga kartu `opacity: 1`; CSS lama
  memberi kartu belakang `0.55` sehingga terlihat pudar. Aturan `[data-depth]`
  dengan opacity dihapus; semua kartu kini lebar 488 dan tinggi ikut isi.
- **Tipografi Light + paragraf.** Kutipan dipecah jadi paragraf (pemisah baris
  kosong) dengan berat **Light (300)** — token baru `--font-weight-light`.
  Model `Testimonial.quote: string` → `paragraphs: string[]`. Tinggi kartu
  render 630px (Figma 628px); sebelumnya 534px.
- **Progress bar 15 detik.** Carousel bukan dot yang membesar melainkan track
  98×8 (`neutral-04`) + fill `neutral-10` yang mengisi penuh selama 15s
  (`animation-play-state` dibekukan saat jeda, bukan direset), plus 2 dot 8×8.
  Tombol jeda memakai ikon **Phosphor** (`Play`/`Pause`). Kunci
  `--cs-deck-duration` dari konstanta `AUTOPLAY_MS`; `animationend` memajukan
  kartu, jadi bar dan kartu tidak mungkin tidak sinkron (dua penggerak
  sebelumnya dobel-advance).

Gate: lint/typecheck/build bersih; `playwright test` **166 lulus** (16 skip).
Tes baru: "deck fans the cards sideways and keeps them fully opaque" (desktop)
dan "the active slide is a 15s progress bar with a Phosphor pause icon".

## 2026-12-03 — Deck mobile tidak lagi memenuhi layar

Kartu testimoni di HP dulu `min(100%, 488px)` sehingga membentang tepi ke tepi
dan kartu belakang menonjol ke luar deck. Perubahan:

- Lebar dibatasi dengan ruang tepi: depan `min(92%, 440px)`, dua kartu belakang
  `min(96%, 452px)`.
- Fan muncul dari **beda lebar** (depan tersempit, belakang lebih lebar, seperti
  kartu Figma yang dirotasi terbaca lebih lebar) — bukan offset `x`, yang akan
  memotong sudut di layar 320px.
- Sudut miring mobile diturunkan `±3/−2°` → `±2/−1.5°` (`MOBILE_SHAPES`) agar
  sudut miring tidak menyentuh tepi.

Terukur: 390px kartu depan 309×598 margin ~21px (dulu ~0), 360px ~19px,
320px ~17px; `scrollWidth === innerWidth` di semua lebar (tanpa overflow).

Tes baru "phone cards keep breathing room and fan by width instead of
edge-to-edge". Tes fan desktop yang flaky juga diperbaiki: kartu mount dengan
bentuk mobile (x:0) lalu spring ke fan desktop, jadi poll lama
(`transform !== none`) lulus di tengah animasi dan membaca x ≈ 0; poll kini
menunggu fan benar-benar settle.

Gate: lint/typecheck/build bersih; `playwright test` **167 lulus** (17 skip).

## 2026-12-03 — Deck compact: carousel terlihat di desktop dan mobile

Kartu setinggi Figma membuat deck menjulang sehingga progress bar jatuh di bawah
layar. Kartu depan 630px, tetapi dua kartu belakang (Reviewer/Operations, 4
paragraf) 773–807px, dan stage dikunci 814px (kanvas Figma) sehingga deck total
**950px** — kontrol di top 954 pada viewport 900.

Perubahan:

- Deck pakai token ritme sendiri: `--cs-deck-line` 26px, `--cs-deck-quote-gap`
  22px, `--cs-deck-card-pad` 22/22/36 (dari Figma 20/32, gap 36, pad 24/24/56).
- `--cs-deck-stage` 656px menggantikan kanvas 814px; stage/stack mengikuti kartu
  sehingga tidak ada sudut yang terpotong (union kartu terotasi 646px).
- Jarak stage → kontrol 80px → 40px.
- Blok ≤1099px tidak lagi mengunci stack ke 560px (mewarisi token).
- Mobile dirapatkan lagi: `--cs-deck-line` 24px, `--cs-deck-quote-gap` 16px,
  `--cs-deck-card-pad` 16/16/24.

Terukur: desktop kartu depan 490px, deck **752px** — seluruh carousel masuk
viewport 768px (kontrol bottom 796). Mobile 390px deck 808→714px, kontrol
terlihat (bottom 778 / 844). Tidak ada overflow horizontal di 320–1440px.

Tes baru "the deck and its controls stay within one laptop viewport" (1366×768).
Fixture offset di `case-study-model.spec.ts` disesuaikan: dua section setelah deck
naik 198px (7909 / 9188).

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Autoplay deck 15s → 25s

Satu kutipan penuh butuh waktu baca lebih lega, jadi `AUTOPLAY_MS` dinaikkan dari
15000 ke **25000**. Fallback CSS `--cs-deck-duration` ikut jadi `25000ms`;
komentar komponen/CSS tidak lagi menyebut angka mati. Progress bar tetap satu
penggerak dengan kartu (`animationend`), jadi durasi bar dan kartu tak mungkin
melenceng. Tes "the active slide is a 25s progress bar with a Phosphor pause
icon" memperbarui nama + asersi durasi (`"25s"`).

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Galeri Solution: surface seragam + pair tidak kepotong

Dua cacat setelah rebuild sebelumnya:

1. **Warna container tidak konsisten.** Tujuh panel memakai radial `Rectangle 48`
   (`--case-study-showcase-surface`), lima panel solid `neutral-01` — di galeri
   yang sama terlihat belang. Semua panel kini `neutral-01`; field
   `CaseStudyMedia.surface` untuk galeri ini dihapus dan token
   `--case-study-showcase-surface` dicabut (tidak ada konsumen lagi).
2. **Crop pair kepotong di mobile.** Panel pair persegi (`365×365`) tapi `img`
   tumbuh `365×377`–`365×450` sehingga `overflow: hidden` memotongnya dan surface
   tidak pernah terlihat. Penyebab: `place-items: center` membuat `height: 100%`
   pada item grid statik resolve ke `auto` → gambar melebihi kotak. Kini
   `position: absolute; inset: 0` + `object-fit: contain` mengunci crop di dalam
   kotak, duduk di atas surface.

Tes `showcase pairs square up but full panels keep their landscape ratio`
diperluas: tiap `img` harus tidak melebihi panelnya (≤1px). Terbukti gagal
sebelum perbaikan `inset: 0` (terukur +12 s/d +85px).

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Mobile: panel penuh tetap proporsional

Aturan mobile lama menjadikan **semua** panel galeri persegi 1:1. Empat panel
**penuh** (step 1–4) ternyata crop lanskap lebar (rasio 1.305–2.012), jadi
dipaksa persegi mereka mengecil jadi kotak ber-letterbox — screenshot terlihat
kepotong/kecil. Kini hanya **pair** yang persegi (`336×336`); empat panel penuh
mempertahankan rasio Figma (`997×644` → `336×217`, `997×500` → `336×168`) dan
penempatan `box`-nya, proporsional seperti chart di section overview.

Tes `every showcase panel is a square on a phone` diganti
`showcase pairs square up but full panels keep their landscape ratio`: pair
tetap ±1:1, empat panel penuh harus > 1.2.

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Galeri Solution: crop dalam panel

Verifikasi ulang set `dashboard-terbaru` terhadap `public/asset/studycase/dashboard/`:
ke-12 ekspor Solution **byte-identik** dengan sumbernya (md5), begitu pula
`hero-preview`, `preview-01/02/03`, `business-landscape`, `designgoal-01..04`,
dan `flow.png`. `flow.mp4` memang berbeda karena pita hitam 7px dipotong
(1892×1052, tercatat di v2.0.3), bukan drift.

Temuan: ekspor Solution adalah **crop dalam** panel, bukan panel utuh — mis.
`Dashboard1 1` 736×564 (Figma) = 3× `solution-overview` 2208×1692. Renderer
sebelumnya menaruh crop sebagai panel penuh, sehingga gradient `Rectangle 48`
tidak pernah muncul dan tes "overview previews sit where Figma draws them" gagal
(field `box` tidak punya rule CSS).

Perbaikan mengikuti Figma `Frame 183` (`1082:3490`):

- Panel dibangun di CSS pada rasio Figma — `997×644` (step 1–2, `Group 119`/`125`),
  `997×500` (step 3–4, `Group 126`/`128`), pair `488.5×500.5`.
- Crop ditempatkan lewat `CaseStudyMedia.box` (persen) + `.cs-shot__media--boxed`.
- Token baru `--case-study-showcase-surface` (radial `neutral-02`→`03`→`01`);
  tujuh panel yang di Figma memakai `Rectangle 48` diberi `surface: "gradient"`,
  lima panel solid (`Rectangle 1317/1318/1319`) tetap `neutral-01`.
- Mobile tetap persegi 1:1 dengan `box` dinetralkan (crop contain di tengah).

Terdokumentasi di `design.md` §6.10 + §2 Gradient, dan `tokens.json`
(`component.showcase-solution`). Cleanup: tiga berkas publik sisa pra-perbaikan
(`overview-chart/-dashboard/-disbursement.png`) dan satu duplikat sumber lama
(`Highlighting submissions that require review.png`, 1678×834 — digantikan
`..review..png` yang identik dengan `solution-reviewer.png`) sudah dihapus.
Publik dashboard kini 23 berkas, seluruhnya terpakai; `dashboard-terbaru/` 22.

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Mobile: semua panel showcase memenuhi container

Cacat ketiga setelah surface seragam: di HP, desktop dipakai apa adanya sehingga
crop yang ditempatkan `box` hanya mengisi ~74–85% lebar panel. Dashboard terlihat
mengambang kecil di dalam bingkai `neutral-01` lebar — panel penuh ber-letterbox
horizontal, pair di dalam kotak persegi — sehingga tidak konsisten dengan section
overview/preview yang memanjang proporsional.

Perbaikan: tiap panel **memeluk rasio asetnya sendiri**. Renderer mengirim
`--cs-media-ratio` (rasio bitmap asli) berdampingan dengan `--cs-shot-ratio`
(rasio panel Figma). Aturan mobile kini:

- `.cs-gallery .cs-shot__media--panel { aspect-ratio: var(--cs-media-ratio, var(--cs-shot-ratio)); }`
- `.cs-gallery .cs-shot__media--boxed img { inset: 0; width/height: 100%; object-fit: cover; }`

Keempat panel penuh tetap lebar dan proporsional (rasio 1.305–2.012), tidak
dipaksa persegi. Desktop tidak berubah (tetap `--cs-shot-ratio` + penempatan
`box`).

Terukur 12 panel di 390px: `panelR ≈ natR` (mis. `336×257` untuk aset rasio
1.310), fill `100×100`, overflow `0`.

Tes `showcase pairs square up but full panels keep their landscape ratio` diganti
`showcase panels hug their screenshot and fill edge to edge`: tiap panel rasionya
≈ rasio aset (±2%), crop mengisi > 0.99 di kedua sumbu, tanpa spill; empat panel
penuh tetap > 1.2. Rasio aset dibaca dari atribut `width`/`height` (bukan
`naturalWidth`) karena gambar di bawah fold mungkin belum termuat.

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).

## 2026-12-03 — Koreksi: container panel dikembalikan

Perubahan "Mobile: semua panel showcase memenuhi container" salah arah: membuat
tiap panel **memeluk rasio asetnya** dan crop mengisi tepi (`--cs-media-ratio` +
`inset: 0` + `object-fit: cover`) justru membuat crop **bleed ke tepi panel**,
sehingga surface `neutral-01` tidak lagi terlihat — user melaporkan "tidak ada
pembungkus container pada tiap img showcase".

Keputusan akhir: mobile **sama seperti desktop**. Panel memakai rasio panel Figma
(`--cs-shot-ratio`) + penempatan `box` (`--cs-box-*`), sehingga surface
`neutral-01` membungkus tiap crop dengan margin yang terlihat. Pair menumpuk jadi
satu kolom pada rasio panel `488.5×500.5` (bukan persegi), empat panel penuh tetap
lanskap (1.305–2.012). Terukur 12 panel di 390px: margin 27–56px, overflow 0.

`--cs-media-ratio` yang kini tak terpakai dicabut dari renderer (`Shot`).

Tes `showcase panels hug their screenshot and fill edge to edge` diganti
`each showcase panel frames its screenshot in a visible container`: tiap panel
margin > 6px di kedua sumbu, tanpa spill; empat panel penuh tetap > 1.2.
Terbukti gagal (`marginX`/`marginY` ≈ 0) saat crop bleed ke tepi.

Gate: lint/typecheck/build bersih; `playwright test` **169 lulus** (17 skip).
