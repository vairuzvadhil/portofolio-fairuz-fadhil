# Map — QA Fungsional (Smoke Test)

Status: active
Last updated: 09-12-26

## Notes

Effort QA fungsional manual memakai ego-browser terhadap build produksi. Tujuan:
memastikan setiap route + komponen sesuai PRD, konstitusi, standar, dan praktik
keamanan; menemukan bug fungsional; memperbaiki bug terkonfirmasi dengan regression test.

## Decisions so far

- 09-12-26 — Metode = manual-first smoke via ego-browser terhadap build produksi di
  port 3100; Playwright tetap jadi gate otomatis; spec baru hanya untuk bug fungsional
  yang ditemukan manual.
- 09-12-26 — Temuan dicatat di `.scratch/qa-functional/` (issues/ per bug), bukan
  di chat saja.
- 09-12-26 — Bug terkonfirmasi diperbaiki + regression test (tes merah dulu).

- 09-12-26 — Hasil lengkap: **0 bug fungsional** di build produksi (semua cek matriks
  lulus). Satu GAP dikonfirmasi: halaman aktif belum ditandai di navigasi (E7 AC2
  Partial) → `issues/01-active-nav-marking.md`. Baseline gate hijau (239 passed / 17
  skipped). Tidak ada kode yang diubah, jadi tidak ada regression test baru.

## Fog

- Belum ada keputusan soal menambahkan smoke test pasca-deploy otomatis (E9, nota: dikerjakan terakhir).
