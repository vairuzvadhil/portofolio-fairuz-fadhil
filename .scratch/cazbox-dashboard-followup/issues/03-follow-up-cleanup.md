# 03 — Follow-up cleanup and regression coverage

Status: resolved
Type: task
Date: 2026-11-25

## Question / task

Tutup sisa pekerjaan setelah integrasi aset: inventaris aset yatim, regresi
otomatis untuk aset kritis dan video, smoke check overflow, serta catatan
perubahan.

## Rencana

1. Inventaris aset di `public/asset/studycase/dashboard/` yang tidak lagi
   dirujuk halaman, lalu catat di sini tanpa menghapus.
2. Tambah assertion E2E di `tests/e2e/case-study.spec.ts`:
   - hero memakai `hero-preview.png`;
   - empat kartu design goals beserta ilustrasinya;
   - empat step galeri dengan caption;
   - video flow punya `poster`, `src`, dan merespons sukses;
   - tidak ada overflow horizontal pada viewport aktif.
3. Jalankan lint, typecheck, build, dan seluruh E2E.
4. Catat hasil di `CHANGELOG.md`.

## Answer

Selesai. Regression coverage ditambahkan dan dua bug layout nyata ditemukan
lewat sweep viewport, bukan sekadar menambah test.

Bug yang ditemukan dan diperbaiki:

1. `.cs-evidence` memakai track fixed `301px 285px 302px` (972px) sehingga
   meluber 26px di viewport 1280 dan 105px di 1200.
2. `.cs-meta` memakai `246px 248px 254px` (748px) sehingga meluber 23px di
   viewport 1100.

Keduanya diganti ke track proporsional (`fr`), dan `.cs-evidence` disamakan
dengan Figma `Group 112` (gap 60px, rotasi ±4° pada kartu 1 dan 3).

Test baru di `tests/e2e/case-study.spec.ts`:

- hero memakai `hero-preview.png` dengan rasio ~895/480;
- empat kartu design goals + ilustrasi `designgoal-01..04.png`;
- empat step galeri, 12 shot, 11 caption;
- video flow: `poster`, `src`, HEAD `video/mp4` dan `image/png` sukses;
- tidak ada overflow horizontal.

Hasil: `npx playwright test` → 36 lulus. Lint, typecheck, dan build bersih.
Sweep 13 lebar viewport (360–1920) semuanya tanpa overflow.

## Comments

- 2026-11-25 — Inventaris awal: 20 aset di folder dashboard tidak lagi
  dirujuk `page.tsx` (`hero-dashboard`, `preview-01..03`, `problem-*`,
  `goal-*`, ilustrasi mentah lain). Tidak ada yang dirujuk halaman lain.
- 2026-11-25 — Dihapus atas permintaan user setelah audit pemulihan: 8 aset
  tracked git, 12 untracked tetapi checksum-nya identik dengan
  `asset/studycase/dashboard/dashboard-terbaru/` atau masih ada di sana.
  Folder turun dari 8.4M ke 5.6M; 23 file tersisa semuanya dipakai.
  Verifikasi ulang: 36 E2E lulus, lint/typecheck/build bersih.
