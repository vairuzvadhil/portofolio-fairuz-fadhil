# Map — Cazbox dashboard follow-up

Status: active
Last updated: 2026-12-02

## Notes

Effort ini menutup sisa pekerjaan integrasi `dashboard-terbaru`: validasi aset,
regresi a11y pada animasi reveal, dan pelacakan perubahan yang durable.

## Decisions so far

- 2026-11-25 — `hero-preview.png` menggantikan `hero-dashboard.png` sebagai
  sumber hero. Alasan: rasio 1.2588 cocok dengan crop Figma dan logo tidak
  terpotong. Bukti: screenshot hero desktop.
  Lihat `issues/01-asset-and-visual-validation.md`.
- 2026-11-25 — Reveal case study memakai `opacity`, bukan `autoAlpha`. Alasan:
  `autoAlpha` menyetel `visibility: hidden`, sehingga heading keluar dari
  accessibility tree dan axe melaporkan `heading-order`.
  Lihat `issues/02-accessibility-animation-regression.md`.
- 2026-11-25 — 20 aset lama dihapus setelah audit pemulihan (8 tracked git,
  12 duplikat checksum di `asset/.../dashboard-terbaru`). Folder dashboard
  turun 8.4M → 5.6M, 23 file tersisa semuanya dipakai.
  Lihat `issues/03-follow-up-cleanup.md`.
- 2026-11-25 — `.cs-evidence` dan `.cs-meta` memakai track proporsional (`fr`),
  bukan piksel tetap. Alasan: track piksel meluber 26–105px pada viewport
  1100–1280. Rasio Figma tetap terjaga di canvas 1440.
- 2026-11-25 — Kartu evidence memakai gap 60px dan rotasi ±4° sesuai Figma
  `Group 112`. Alasan: render sebelumnya tidak dirotasi dan gap 42px membuat
  kartu ketiga meleset 20px.
- 2026-11-25 — Regression E2E diperluas ke 36 test dan seluruh quality gate
  lulus. Ringkasan lengkap di `CHANGELOG.md`.

- 2026-12-02 — Tujuh revisi Cazbox: hero naik dari bawah (gaya DSAI), tooltip tim,
  overview `preview-01..03`, warna copy Business Landscape via `--color-text-strong`,
  kartu problem dipertahankan, deck "Understanding the Users" ditulis ulang memakai
  **motion.dev** (swipe + caret + keyboard, warna solid per role, autoplay IO-gated
  + Pause, kini 25s), dan showcase Solution diseragamkan (single 997×644, pair
  488.5×500.5; mobile sama seperti desktop, surface neutral-01 membungkus tiap
  crop). Dependency baru `motion`. Lihat
  `issues/04-cazbox-revision-motion-showcase.md`.
- 2026-12-02 — Kartu `card-testi` di Figma murni teks; node `1365:538` adalah bar
  kontrol (progress + tombol Pause), bukan gambar. Karena itu carousel = deck
  kartu, bukan slideshow gambar (dikonfirmasi user).
- 2026-12-02 — `.cs-body--strong` global tidak diubah (DSAI memakainya untuk
  subheading `#8a8a8a`); warna neutral-11 di-scope ke Cazbox.

## Fog

- Belum diputuskan apakah aset lama (`hero-dashboard`, `preview-*`, ekspor
  ilustrasi mentah) akan dihapus permanen atau disimpan sebagai arsip.
- Belum ada keputusan soal visual regression berbasis pixel di CI.
