# Spec — QA Fungsional (Smoke Test) via ego-browser

Status: in progress
Owner: Fairuz Fadhil
Last updated: 09-12-26

## Lingkup

QA fungsional manual (smoke test) untuk seluruh route dan komponen interaktif situs
portofolio. Situs statis: tidak ada database, server, auth, atau fetch runtime — jadi
smoke test = menjelajahi tiap route di browser nyata lalu membandingkan dengan dokumen
yang mengikat (PRD, konstitusi, standar).

Route yang dicakup:
- `/`
- `/works`
- `/works/cazbox-supply-management`
- `/works/hukomonline-dsai`
- `/about`
- 404 (`/works/<slug-tak-ada>`)
- Contact = `mailto:` tanpa route (dicek via menu + footer)

Komponen: button, link, menu dialog (focus trap/`Esc`/`inert`), menu mobile TOC,
carousel testimonial, video, tooltip tim, CTA form-less.

## Metode

- Target build **produksi** di `http://127.0.0.1:3100`
  (`npm run build && npm run start -p 3100`). Alasan: bug urutan chunk CSS hanya muncul
  di produksi (standar §2.3).
- Alat: **ego-browser** (eg-browser skill v2.2.1). Lebar: 1440, 768, 390, 320. Reduced
  motion via CDP `Emulation.setEmulatedMedia`.
- Klaim lulus hanya bila dilihat + diukur di browser (konstitusi VII, AGENTS §5).
  Screenshot per-viewport disimpan di `screens/`.
- Matriks cek lengkap ada di plan `~/.commandcode/plans/qa-functional-smoke.md`
  (Fase 1). Hasil diisi di `results.md`.

## Baseline gate (sebelum QA)

| Gate | Perintah | Hasil |
| --- | --- | --- |
| Lint | `npm run lint` | hijau |
| Types | `npm run typecheck` | hijau |
| Build | `npm run build` | hijau |
| E2E | `npm run test:e2e` | hijau (239 passed, 17 skipped) |

## Batasan

- Tidak commit tanpa diminta.
- Jangan mengubah node Figma.
- Temuan yang sudah diketahui (sitemap/robots/canonical/OG ditunda; "Back to Work"
  belum ada; BKKBN blocked; halaman aktif belum ditandai) = gap dokumen, bukan bug.
- Bug terkonfirmasi → diperbaiki + regression test (tes gagal dulu).
