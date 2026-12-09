<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Aturan Kerja Agen

Batas kerja agen di repo ini. Bagian di bawah blok auto-generated Next.js adalah
milik manusia: jangan hapus, jangan regen.

## Hierarki aturan

Bila dua aturan bertabrakan, yang lebih atas menang:

```text
1. docs/prd.md                          cakupan produk, IA, epic
2. .specify/memory/constitution.md      prinsip binding (v1.0.0)
3. docs/code-and-testing-standards.md   turunan operasional
4. AGENTS.md                            dokumen ini — cara kerja
5. design system/design.md              nilai token
```

Dokumen ini **tidak mengulang** isi konstitusi. Ia mengatur *cara bekerja*:
skill mana dipakai, tool mana dipercaya, verifikasi seperti apa yang dianggap
sah.

---

## 0. Baca sebelum menyentuh kode

| Urutan | File | Untuk apa |
| --- | --- | --- |
| 1 | `docs/prd.md` | Apakah ini in-scope? Epic mana? |
| 2 | `.specify/memory/constitution.md` | Prinsip yang mengikat |
| 3 | `docs/code-and-testing-standards.md` | Aturan per area + utang teknis |
| 4 | `.scratch/<effort>/progress.md` | Apa yang sudah dikerjakan |
| 5 | `node_modules/next/dist/docs/` | API Next.js 16 yang sebenarnya |

**JANGAN** mulai dari `grep` acak di `node_modules`. Mulai dari dokumen.

---

## 1. Skill

### 1.1 Peta skill

| Skill | Pakai untuk | Jangan pakai untuk |
| --- | --- | --- |
| `modern-web-guidance` | Sebelum menulis CSS/JS platform: animasi, dialog, layout, a11y, form | Mencari nama file atau komponen di repo |
| `better-typography` / `better-layout` / `better-colors` / `better-motion` / `better-ui` / `better-accessibility` / `better-writing` | Review dan perbaiki satu dimensi UI dengan nilai eksak | Refactor arsitektur atau logika data |
| `better-interface` / `interface-review` | Audit menyeluruh satu layar/alur | Perbaikan satu baris CSS |
| `build-design` | Implementasi dari file Figma atau gambar desain | Membaca token yang sudah ada di repo |
| `extract-design-system` | Menarik primitif dari situs publik | Mengubah design system proyek ini |
| `figma-use` | **Wajib** sebelum memakai tool `use_figma` / `figma_execute` | Tugas yang tidak menyentuh Figma |
| `speckit-*` | Alur fitur: specify → clarify → plan → tasks → analyze → implement | Perbaikan satu baris atau typo |
| `find-skills` | Mencari skill yang belum terpasang | Mengaktifkan skill yang sudah ada |
| `caveman`, `ponytail`, `afk`, `break` | Mode kerja singkat / hemat token | Pekerjaan yang butuh presisi tinggi |

### 1.2 Do

- **DO** aktifkan skill **sebelum** menjawab bila deskripsinya cocok. Skill yang
  cocok bersifat blocking.
- **DO** pakai `modern-web-guidance` untuk keputusan platform: `search` dulu
  dengan query 2–5 kata berbahasa Inggris (`"reduced motion preference"`,
  `"light dismiss dialog"`), tanpa nama framework, lalu `retrieve` id yang
  cocok.
- **DO** adaptasi panduan ke Next.js 16 / React 19: guard `window` di SSR,
  muat library browser lewat `import()` di dalam effect.
- **DO** sebutkan id panduan yang benar-benar mengubah kode, dengan kutipan
  aturannya.
- **DO** pakai `figma-use` sebelum operasi Figma apa pun.
- **DO** periksa `.scratch/<effort>/` dulu sebelum memulai effort baru — mungkin
  sudah ada spec dan keputusan.

### 1.3 Don't

- **DON'T** mengarang nama skill. Hanya yang ada di daftar skill aktif.
- **DON'T** menyalin kode panduan apa adanya. Panduan itu vanilla HTML/CSS/JS;
  konversikan ke pola repo ini (token, server component, CSS per route).
- **DON'T** memakai skill sebagai alasan melewati konstitusi. Skill memberi
  saran; konstitusi mengikat.
- **DON'T** menjalankan `legacy-scan` untuk tugas "perbaiki komponen X" — itu
  hanya untuk modernisasi codebase menyeluruh.
- **DON'T** membiarkan skill menulis nilai desain baru langsung ke CSS. Nilai
  hasil review harus masuk sebagai token (Prinsip II).
- **DON'T** mengaktifkan `speckit-*` untuk perubahan sepele; alur itu untuk
  fitur yang butuh spec.

---

## 2. Figma

### 2.1 Acuan yang sah

| Hal | Nilai |
| --- | --- |
| File | `PORTOOO` — `6HxjGliGwwJa4Juiwobg3z` |
| Halaman token | `foundation` (`57:105`), `Interface` (`57:106`) |
| Studi kasus DSAI | node `674:857` |
| Studi kasus Cazbox | node `436:1339` |
| Kanvas | 1440 px |

### 2.2 Do

- **DO** panggil `figma_get_status` lebih dulu dan **sebutkan file yang
  terhubung** sebelum operasi apa pun.
- **DO** verifikasi `fileKey` + nama file bila ada lebih dari satu file dengan
  plugin terbuka. Bridge bisa berpindah file.
- **DO** baca token lewat `figma_get_variables` / `figma_get_text_styles`, bukan
  mengetik ulang hex dari ingatan.
- **DO** ukur geometri node (`x`, `y`, `width`, `height`, padding, gap) sebelum
  menulis CSS. Selisih 2px masih dianggap sesuai; lebih dari itu selidiki.
- **DO** ambil screenshot node sebagai bukti visual sebelum melapor.
- **DO** catat node id di komentar CSS saat sebuah nilai berasal dari frame
  tertentu.

### 2.3 Don't

- **DON'T** membuat, mengubah, atau menghapus node Figma tanpa permintaan
  eksplisit. Figma adalah sumber kebenaran, bukan tempat eksperimen.
- **DON'T** memakai `figma_execute` untuk hal yang sudah punya tool khusus.
- **DON'T** menerapkan nilai desktop Figma ke viewport mobile. Figma 1440 adalah
  kanvas, bukan layout responsif — inset 104px di 390px memampatkan gambar jadi
  129×58.
- **DON'T** menganggap semua frame ada. Beberapa epic masih `Blocked` karena
  mockup belum tersedia (BKKBN, Contact).
- **DON'T** menyimpulkan "sudah sesuai Figma" dari ingatan atau dari screenshot
  berskala kecil. Ukur atau lihat.

---

## 3. Kode

### 3.1 Konten

- **DO** taruh copy, media, dan metadata di modul konten (`*-content.ts`,
  `*-data.ts`, `site-config.ts`).
- **DO** turunkan identitas dari `site` — `mailto:${site.email}`, bukan email
  literal.
- **DON'T** menulis string yang terlihat pengguna di dalam `.tsx`.
- **DON'T** menaruh array media inline di komponen (`heroPhotos` adalah utang
  teknis yang tercatat, bukan contoh).
- **DON'T** memakai `dangerouslySetInnerHTML`. Rich text = run
  (`{ text, strong? }[]`).

### 3.2 Token

- **DO** tambahkan token di `design system/tokens.css` lebih dulu, lalu pakai.
- **DO** ikuti arah komponen → semantik → primitif.
- **DO** re-declare token komponen yang membungkus semantik bertema di dalam
  `.theme-dark`.
- **DON'T** menulis `#hex`, `rgb()`, `font-size: 13px`, atau
  `line-height: 1.6` di `app/**` atau `components/**`.
- **DON'T** melompati lapisan semantik untuk background/text/border. Pengecualian
  hanya artwork/inverted, dan wajib berkomentar.

### 3.3 CSS

Ingat urutan cascade — ini penyebab bug paling sering di repo ini:

```text
tokens.css → site.css → app/works/case-study.css → app/works/<slug>/case-study.css
```

Sheet route **selalu menang** pada spesifisitas setara.

- **DO** taruh style block `.cs-*` di `app/works/case-study.css` (pemilik
  renderer).
- **DO** batasi sheet route pada override geometri ber-scope `#<section-id>`.
- **DO** reset margin UA saat memakai elemen semantik: `<figure>` punya
  `margin: 1em 40px`, `<p>` punya margin blok.
- **DO** pakai `transform: translateY()` untuk offset visual yang di Figma berupa
  transform — `margin-top` akan menumbuhkan baris grid.
- **DO** pakai track proporsional (`fr`) untuk grid yang harus mengecil.
- **DON'T** menaruh rule warna/tipografi baru di sheet route.
- **DON'T** mendeklarasikan selector yang sama di sheet route dan sheet bersama;
  rule mobile bersama akan mati diam-diam.
- **DON'T** meninggalkan class yang dihasilkan renderer tanpa rule, atau rule
  tanpa pemakai.

### 3.4 Komponen

- **DO** server component sebagai default.
- **DO** tulis alasan satu baris di header file saat menambahkan `"use client"`.
- **DO** bersihkan diri di client component: listener, `requestAnimationFrame`,
  `gsap.context`, `matchMedia`, flag `disposed` untuk race import async.
- **DO** impor ikon dari `@phosphor-icons/react/dist/ssr` di server component.
- **DON'T** menambah `"use client"` untuk sesuatu yang bisa dirender di server.
- **DON'T** membuat barrel `index.ts` atau default export. Named export, satu
  komponen per file, nama file kebab-case.

### 3.5 Motion

- **DO** deklarasikan motion spasial di dalam
  `@media (prefers-reduced-motion: no-preference)`.
- **DO** animasikan `opacity` dan properti keluarga `transform`.
- **DO** pastikan konten mencapai state akhirnya saat JS gagal, observer tidak
  terpanggil, atau reduced motion aktif.
- **DON'T** memakai `animation-duration: 0.01ms !important` global. Panduan
  modern menyebutnya membuat animasi tertentu **lebih** menyentak, dan ia tidak
  bisa menyatakan "tanpa animasi".
- **DON'T** memakai `autoAlpha` untuk reveal heading — ia menyetel
  `visibility: hidden` sehingga heading keluar dari accessibility tree dan axe
  melaporkan `heading-order`. Pakai `opacity`.
- **DON'T** menganimasikan `width`, `height`, `top`, `left`, `margin`.

---

## 4. Testing

- **DO** turunkan ekspektasi dari modul konten (`aboutContent.paragraphs.length`),
  bukan dari angka atau string literal.
- **DO** beri nama tes sebagai kalimat perilaku huruf kecil:
  `"locked projects stay unlinked and announce why"`.
- **DO** tulis tes yang **gagal sebelum** perbaikan, untuk setiap cacat visual
  atau interaktif.
- **DO** sebutkan toleransi geometri secara eksplisit (`±2px`,
  `toBeLessThanOrEqual(72)`).
- **DO** masukkan setiap route baru ke axe scan dan cek overflow.
- **DO** verifikasi di dua project: `desktop-chromium` dan `mobile-chromium`.
- **DON'T** menonaktifkan rule axe secara global. Satu rule boleh dimatikan
  dengan komentar alasan.
- **DON'T** menyalin assertion overflow ke spec baru — pindahkan ke
  `tests/e2e/support/`.
- **DON'T** menghapus tes untuk "memperbaiki" kegagalan.
- **DON'T** memakai `@/` di tes; tes memakai path relatif ke `components/`.

---

## 5. Verifikasi — kapan klaim dianggap sah

### 5.1 Do

- **DO** lihat di browser nyata pada lebar perangkat nyata: 320, 375, 390, 768,
  1440.
- **DO** screenshot **sebelum dan sesudah**, dan lihat gambarnya.
- **DO** ukur `getBoundingClientRect()`, `getComputedStyle()`, dan
  `scrollWidth` setelah halaman stabil.
- **DO** tunggu animasi selesai sebelum mengukur. Transform yang sedang berjalan
  menghasilkan false positive overflow.
- **DO** cek `data-surface` dan warna terhitung saat menguji header.
- **DO** jalankan suite penuh setelah menambah tes; tes yang lulus sendiri bisa
  gagal di run paralel.

### 5.2 Don't

- **DON'T** menyimpulkan layout dari membaca CSS. Baca hasil render.
- **DON'T** mempercayai screenshot clip elemen — pernah menghasilkan gambar
  kosong, dan sempat memicu laporan bug palsu.
- **DON'T** mempercayai full-page screenshot yang diperkecil; proporsi tidak
  terbaca. Ambil per viewport.
- **DON'T** mempercayai probe posisi saat elemen `position: sticky` — rect-nya
  tidak pernah keluar viewport. Hero beranda sticky membuat tombol Menu tetap
  putih di atas latar putih sampai y≈4000.
- **DON'T** mempercayai probe "warna di belakang header" tanpa cek elemen mana
  yang dilukis. Panel video gelap pernah membuat tombol jadi putih di atas
  putih.
- **DON'T** melaporkan "sudah diperbaiki" tanpa melihat hasilnya.
- **DON'T** menganggap tes yang lulus melawan server lama sebagai verifikasi —
  `reuseExistingServer` sudah pernah menghasilkan false pass.

### 5.3 Jebakan yang sudah terbukti

| Gejala | Penyebab sebenarnya |
| --- | --- |
| Rule mobile tidak berlaku | Sheet route menang pada spesifisitas setara |
| Tombol header tak terlihat di atas putih | Probe membaca posisi hero sticky, bukan permukaan terlukis |
| Tombol jadi putih di atas putih di studi kasus | Probe membaca panel video gelap |
| Overflow terdeteksi padahal tidak ada | Transform animasi belum selesai |
| Screenshot kosong | Screenshot clip elemen |
| Heading hilang dari axe | `autoAlpha` → `visibility: hidden` |
| Elemen bergeser 20px | `margin-top` menumbuhkan baris grid; Figma memakai transform |
| Gambar termampat di mobile | Inset desktop Figma diterapkan apa adanya |
| Kartu meluap ke section berikutnya | `position: absolute` dengan tinggi desktop |

---

## 6. Git dan dokumentasi

- **DO** perbarui `docs/prd.md` (versi + changelog) dan `project-brief.md`
  (versi + changelog) **di langkah yang sama** agar tidak melenceng.
- **DO** tulis satu baris changelog per perubahan; jangan gabungkan.
- **DO** pakai `date "+%d-%m-%y, %H:%M"` untuk timestamp brief.
- **DO** pertahankan ID epic (`E1`–`E9`) dan story; tandai `Deprecated`, jangan
  hapus.
- **DON'T** commit tanpa diminta.
- **DON'T** menimpa `.specify/memory/constitution.md` dari template. Itu milik
  proyek.
- **DON'T** mengedit file di `.commandcode/taste/`. Preferensi dicatat lewat
  tool `taste`.
- **DON'T** menghapus aset tanpa audit checksum dan pemakaian.
- **DON'T** membiarkan `project-brief.md` menyatakan fakta yang sudah usang
  (versi PRD, font, status route). Brief merujuk, bukan menyalin.

---

## 7. Alur kerja

### Perbaikan kecil (satu file, jelas)

```text
baca file → ubah → lint → typecheck → build → e2e → screenshot → lapor
```

### Perbaikan bug visual

```text
reproduksi di browser → ukur → tulis tes yang gagal
→ perbaiki → tes lulus → screenshot sebelum/sesudah → gate
```

### Fitur

```text
$speckit-specify → $speckit-clarify → $speckit-plan
→ $speckit-tasks → $speckit-analyze → $speckit-implement
```

Konstitusi dibaca otomatis oleh command tersebut. Jangan menyalin isinya ke spec.

### Effort dengan banyak keputusan

Simpan di `.scratch/<effort>/` sesuai `docs/agents/issue-tracker.md`:
`spec.md`, `map.md`, `issues/NN-<slug>.md` dengan baris `Status:`.

---

## 8. Larangan keras

Berhenti dan tanya bila salah satu muncul:

1. Mengubah atau menghapus node Figma tanpa permintaan eksplisit.
2. `git commit`, `push`, atau operasi git yang mengubah riwayat tanpa diminta.
3. Menghapus aset, direktori, atau branch.
4. Menonaktifkan gate, melewati tes, atau memakai `--no-verify`.
5. Menimpa konstitusi, `docs/prd.md`, atau `project-brief.md` secara menyeluruh
   saat hanya butuh satu baris.
6. Menambah dependency runtime baru tanpa alasan tertulis.
7. Menjalankan server dev dan meninggalkannya hidup setelah selesai.

---

## 9. Checklist sebelum melapor selesai

- [ ] `npm run lint` bersih
- [ ] `npm run typecheck` bersih
- [ ] `npm run build` sukses
- [ ] `npm run test:e2e` hijau (sebutkan jumlah lulus/skip)
- [ ] Perilaku baru punya tes yang gagal tanpa perubahan
- [ ] Tidak ada nilai desain literal baru
- [ ] Tidak ada style komponen di sheet route
- [ ] Tidak ada copy baru di JSX
- [ ] Sudah dilihat di browser pada lebar terdampak
- [ ] Changelog PRD dan brief diperbarui bila scope/arsitektur berubah

---

## Referensi

| File | Isi |
| --- | --- |
| `docs/prd.md` | PRD v1.0.9 — IA, epic, user story, changelog |
| `.specify/memory/constitution.md` | Konstitusi v1.0.0 — 7 prinsip, gate, governance |
| `docs/code-and-testing-standards.md` | Standar operasional + 12 utang teknis |
| `docs/agents/issue-tracker.md` | Konvensi `.scratch/` |
| `docs/agents/domain.md` | `GLOSSARY.md` + `docs/adr/` |
| `design system/design.md` | Token dan pemakaiannya |
| `project-brief.md` | Snapshot status (PRD menang bila berbeda) |
