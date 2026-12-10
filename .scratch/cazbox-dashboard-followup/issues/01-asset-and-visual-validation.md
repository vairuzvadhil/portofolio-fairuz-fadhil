# 01 — Asset and visual validation

Status: resolved
Type: task
Date: 2026-11-25

## Question / task

Pastikan seluruh aset study case Cazbox yang dipakai halaman berasal dari set
`dashboard-terbaru`, tersedia di `public/`, dan tidak ada geometri yang meleset
dari Figma.

## Answer

Aset yang dipetakan:

| Kebutuhan | Aset | Catatan |
| --- | --- | --- |
| Hero | `hero-preview.png` | Rasio 1.2588, cocok dengan crop Figma `895 × 480` |
| Overview | `overview-dashboard.png`, `overview-disbursement.png`, `overview-chart.png` | Isi panel overview |
| Ilustrasi design goals | `designgoal-01..04.png` | Lapisan ilustrasi, kartu dibangun HTML/CSS |
| Galeri solution | `solution-*.png` | Panel penuh + pasangan |
| Diagram alur | `flow.mp4` + poster `flow.png` | Video dengan `preload="metadata"` |

Koreksi yang dilakukan:

- Hero semula memakai `hero-dashboard.png` (rasio 2.025) yang memotong logo
  Cazbox. Diganti ke `hero-preview.png`.
- Offset kolom diperbaiki dari `317` ke `323`; lebar konten dari `1003` ke
  `998`; hero dari `615px` ke `653px`.

Verifikasi:

- Semua 23 referensi aset pada `page.tsx` resolve ke `public/`.
- Seluruh aset kritis merespons `200` dengan `content-type` benar, termasuk
  `flow.mp4` (`video/mp4`, 131148 byte).
- Screenshot desktop dan mobile sudah diperiksa secara manual.

## Comments

- 2026-11-25 — `ffprobe` tidak tersedia di environment, jadi validasi video
  dilakukan lewat HTTP response dan pemutaran di browser.
- 2026-12-03 — Baris **Overview** di tabel sudah usang: `overview-dashboard.png`,
  `overview-disbursement.png`, dan `overview-chart.png` dihapus. Panel overview
  kini memakai `preview-01/02/03`, dan galeri Solution memakai crop dalam
  `solution-*.png` (lihat `CHANGELOG.md` entri terbaru). Publik dashboard 23
  berkas, seluruhnya terpakai.
