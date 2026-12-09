# 01 — Halaman aktif belum ditandai di navigasi

Status: open (gap dokumen)
Type: task
Prioritas: P2
Sumber: PRD E7 AC2 (`Partial`), US54 "halaman aktif ditandai di navigasi"

## Temuan

Menu fullscreen dan footer tidak menandai halaman aktif. Di `/`, `/works`, `/about`, dan
studi kasus, item navigasi tidak memiliki `aria-current` maupun class state aktif. Terverifikasi
di browser (ego-browser) pada 4 route; 0 elemen dengan `aria-current`.

## Expected

Item navigasi yang cocok dengan route aktif memiliki penanda, mis. `aria-current="page"`
(plus styling state). Untuk studi kasus, "Work" adalah induk yang wajar ditandai.

## Actual

Semua item identik di semua route; tidak ada penanda.

## Dampak

Pengguna (terutama pembaca layar) tidak tahu posisinya. Aksesibilitas WCAG 2.2 AA (3.2.3
consistent navigation tidak wajib, tetapi penanda aktif adalah ekspektasi AC E7).

## Catatan

Ini **bukan** regresi QA: PRD sudah mencatat E7 AC2 `Partial`. Issue ini mencatat konfirmasi
terbuka dan menjadi titik kerja bila E7 dilanjutkan. Karena ini gap dokumen yang diketahui
(dan QA pilihan "fix + regression test" berlaku untuk bug), tidak ada perubahan kode di effort
QA ini.

## Comments

- 09-12-26 — Dikonfirmasi lewat ego-browser; dicatat sebagai GAP di `results.md` §6 G7.
