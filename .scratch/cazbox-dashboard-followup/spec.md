# Spec — Cazbox dashboard follow-up

Status: active
Owner: Fairuz Fadhil
Last updated: 2026-11-25

## Scope

Finalisasi study case `/works/cazbox-supply-management` memakai aset dari
`asset/studycase/dashboard/dashboard-terbaru`, dengan Figma file `PORTOOO`
(`6HxjGliGwwJa4Juiwobg3z`) sebagai sumber kebenaran layout.

## Keputusan aset

`dashboard-terbaru` tidak berisi panel utuh. Isinya adalah ilustrasi dan
tangkapan layar yang diposisikan di dalam panel. Konsekuensinya:

- Panel dibangun dengan HTML/CSS, lalu aset ditempatkan di dalamnya.
- `hero-preview.png` adalah sumber hero yang benar. Rasionya 1.2588 dan cocok
  dengan crop Figma (`895 × 480` pada skala 0.6755). Aset lama
  `hero-dashboard.png` (rasio 2.025) memotong logo Cazbox dan tidak dipakai.
- `designgoal-01..04.png` adalah lapisan ilustrasi, bukan kartu lengkap. Kartu
  dibangun sendiri dengan posisi dan ukuran mengikuti node Figma.
- `preview-01..03.png` adalah isi panel overview.

## Geometri acuan (canvas 1440)

- Hero tinggi `653px`; media `x=323`, `y=173`, `895 × 480px`.
- Kolom TOC `126px`; kolom konten mulai `323px` dengan lebar `998px`.
- Jarak antar section `352px`.
- Aset media tidak boleh diberi panel ganda bila ekspornya sudah berupa panel
  utuh.

## Batasan

- Jangan menghapus aset lama atau melakukan reset/clean. Working tree memuat
  perubahan dan aset untracked yang belum di-commit.
- Jangan memakai snapshot piksel penuh sebagai gate CI. Halaman sangat tinggi
  dan beranimasi sehingga snapshot mudah flaky.
- Semua riwayat perubahan untuk effort ini disimpan di folder ini.
