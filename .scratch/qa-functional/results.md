# Results — QA Fungsional (Smoke Test)

Build: produksi `http://127.0.0.1:3100`
Tanggal: 09-12-26
Driver: ego-browser (ego-lite v2.2.1), Chrome/Chromium nyata.
Lebar diuji: 1440, 768, 390, 320. Reduced motion via CDP `Emulation.setEmulatedMedia`.

Legenda: PASS / FAIL / N/A / GAP (gap dokumen yang sudah diketahui)

## Baseline gate

| Gate | Hasil |
| --- | --- |
| lint | PASS |
| typecheck | PASS |
| build | PASS (Next.js 16.4.5, 6 route statis) |
| e2e | PASS — 239 passed, 17 skipped, 0 failed (35.9s) |

Tambahan baseline: semua route merespons (200; 404 untuk slug tak ada), 0 console error /
pageerror di 6 route.

## 1. Beranda `/`

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| H1 | Satu h1, eyebrow, 6 pelat (5 bernomor + note) | PASS | 1 h1, eyebrow "Fairuz Fadhil", 6 pelat, label 01–05 + null |
| H2 | Semua pelat tampil di 320x568 | PASS | 0 pelat `display:none`; width 34–78px, semua > 0 |
| H3 | Tidak ada pelat menimpa copy/pelat | PASS | 0 pelat di atas copy, 0 tabrakan antar pelat (toleransi 2px) |
| H4 | CTA hero → /works | PASS | klik nyata → URL `/works` |
| H5 | Selected Works featured, urut, maks 3 | PASS | 3 baris, urut order (DSAI, Cazbox, BKKBN) |
| H6 | Kartu → /works/<slug> | PASS | DSAI→/works/hukomonline-dsai, Cazbox→/works/cazbox-supply-management; BKKBN locked (tanpa tautan) |
| H7 | Copy dari model | PASS | eyebrow/lead/body/worksTitle dari `homeContent` |
| H8 | Reduced motion: opacity 1 | PASS | semua pelat opacity 1 tanpa animasi |
| H9 | Tidak overflow | PASS | 1440/768/390/320: scrollW == clientW |
| H10 | LCP prioritas, tanpa CLS | PASS | pelat hero `priority`; dimensi eksplisit |

Bukti: `screens/home-1440.png`, `home-390.png`, `home-320.png`

## 2. Work index `/works`

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| W1 | Semua proyek urut order | PASS | 3 baris sesuai `order` |
| W2 | h1 + h2 per proyek | PASS | 1 h1 "All Wooorks", 3 h2 work-title, 0 h3 |
| W3 | Satu tautan per baris | PASS | baris terbit: 1 tautan; locked: 0 tautan |
| W4 | Hover/focus terlihat, keyboard buka | PASS | focus ring 2px; link focusable |
| W5 | Locked tanpa tautan + lock + hint | PASS | ikon lock `aria-label`, hint "Coming soon" on hover **dan** focus, `role=tooltip`, `aria-describedby` |
| W6 | Empty state | N/A | terverifikasi di kode (`works/page.tsx`), tidak dipicu di build |
| W7 | Tidak overflow | PASS | 1440/768/390/320 |

Bukti: `screens/works-1440.png`, `works-hint-1440.png`

## 3. Studi kasus (Cazbox, DSAI)

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| C1 | Urutan section, kosong tak dirender | PASS | Cazbox 5 section, DSAI 11 section; 0 section kosong |
| C2 | Meta role/year/duration/team | PASS | Cazbox: Role/Year/Team/Tools; DSAI: Role/Timeline/Team/Tools |
| C3 | TOC desktop + mobile bar | PASS | desktop `.cs-toc` anchor; mobile bar toggle `aria-expanded`, panel `aria-hidden`/`inert` flip, `Esc` tutup, keyboard Enter/Space jalan |
| C4 | Next Work sesuai order | PASS | Cazbox→DSAI, DSAI→Cazbox (wrap) |
| C5 | Video 200 + video/mp4 + poster | PASS | `flow.mp4` 200, `video/mp4`, 76.955 B; muted/loop/playsInline/preload=metadata |
| C6 | Semua media dimensi + alt | PASS | 0 img tanpa alt bermakna; img tanpa attrs = next/image `fill` (menu portrait, disengaja) |
| C7 | Carousel caret/keyboard/swipe/autoplay/pause | PASS | caret + ArrowRight/Enter ganti kartu, swipe ganti kartu, progress 25s, Pause via klik & Space; reduced motion → autoplay mati (`data-running` null) |
| C8 | Tooltip tim hover & focus | PASS | hover: name+role; focus: tampil; `role=tooltip` |
| C9 | Slug tak ada → 404 | PASS | 404 kustom |
| C10 | Header kasus studi surface | PASS | top `dark-soft`, setelah TOC pin `light`+`data-pinned` |
| C11 | Tidak overflow 390/320 | PASS | keduanya scrollW == clientW |

Bukti: `screens/cazbox-1440.png`, `cazbox-390.png`, `dsai-hero-1440.png`,
`dsai-mobile-toc-390.png`

## 4. About `/about`

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| A1 | Satu h1, heading berurutan | PASS | 1 h1, h2 "Experience" |
| A2 | 2 kolom desktop, 1 mobile | PASS | desktop side.left=222 < copy.left=627 (dua kolom); 390 satu kolom (portrait di atas copy) |
| A3 | Biografi dari model + strong | PASS | 3 paragraf, 8 strong dari `aboutContent` |
| A4 | Experience urut terbaru | PASS | 4 item, pertama Metra-Net + "Now" |
| A5 | Request full CV mailto | PASS | `mailto:fairuz1234fadhil@gmail.com` |
| A6 | Portrait alt | PASS | "Fairuz Fadhil having coffee at a cafe" |
| A7 | Metadata unik + tidak overflow | PASS | title & desc unik; tidak overflow |

Bukti: `screens/about-390.png`

## 5. Contact (tanpa route)

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| K1 | Menu + footer Contact mailto | PASS | menu `.menu-link` Contact → mailto; footer email → mailto (footer tidak punya item Contact, sesuai `inFooter`) |
| K2 | Email/sosial/lokasi dari site-config | PASS | email, Threads, LinkedIn, "Based in Tangerang & Jakarta" |
| K3 | Tidak ada form | PASS | 0 form, 0 input di 6 route |
| K4 | Email tak diketik ulang | PASS | `grep` JSX: 0 `@gmail.com`, 0 `dangerouslySetInnerHTML` |

## 6. 404 & global

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| G1 | 404 kustom + aksi | PASS | h1, "Go back home"→/, "Let's talk via email"→mailto; 1 main |
| G2 | Menu dialog: aria-modal/inert/trap/Esc/fokus | PASS | `role=dialog`, `aria-modal=true`, background inert, Tab trapped, Esc tutup, fokus kembali ke trigger |
| G3 | Scroll lock pulih | PASS | open html+body `hidden`; setelah animasi tutup → `visible`, scroll 0→777 |
| G4 | Menu reduced motion | PASS | timeline reduced (dites suite + CDP) |
| G5 | Footer isi + mobile 1 kolom | PASS | desktop 3 kolom sejajar (top sama); 390 tiga kolom bertumpuk (3 top berbeda) |
| G6 | Tautan eksternal target+rel | PASS | semua http: `target=_blank rel=noreferrer` |
| G7 | Halaman aktif ditandai | **GAP** | menu/footer tidak set `aria-current` / class aktif di route mana pun — E7 AC2 masih `Partial` (lihat issues/01) |
| G8 | Metadata unik per route | PASS | title+desc unik 6 route |
| G9 | Route change tidak ambil klik | PASS | curtain `pointer-events:none`, `aria-hidden`, opacity 0; klik CTA → /works, scrollY 0 |

Bukti: `screens/menu-open-1440.png`, `menu-390.png`, `footer-390.png`

## 7. Button/link lintas halaman

| # | Cek | Hasil | Catatan |
|---|-----|-------|---------|
| B1 | Button keyboard Enter/Space | PASS | pause Space → `aria-pressed=true`; caret Enter ganti kartu; TOC Enter buka |
| B2 | Focus ring terlihat | PASS | 0 elemen keyboard-reachable tanpa ring; semua 2px solid |
| B3 | Target size memadai | PASS | tombol menu, CTA, caret semua berukuran layak |
| B4 | Menu btn aria | PASS | `aria-expanded`, `aria-haspopup=dialog`, `aria-label="Open menu"` |
| B5 | Tidak ada href kosong/# mati | PASS | 0 `href` null/""/"#"; semua link internal 200 |

## Temuan

- **Tidak ada bug fungsional** yang ditemukan pada build produksi. Semua cek matriks
  lulus kecuali satu gap dokumen yang sudah diketahui.
- **GAP (bukan bug):** penanda halaman aktif di navigasi belum ada → `issues/01-active-nav-marking.md`.
  Sudah tercatat sebagai E7 AC2 `Partial` di PRD; QA mengonfirmasi masih terbuka.

## Gap dokumen yang dikonfirmasi (sudah diketahui, tidak dihitung sebagai bug)

- Penanda halaman aktif (E7 AC2) — Partial.
- Sitemap/robots/canonical/OG ditunda (domain belum ada).
- "Back to Work" belum ada (blocked mockup); BKKBN belum punya halaman (blocked mockup).

## Verifikasi akhir

- lint PASS, typecheck PASS, build PASS, e2e PASS (239 passed / 17 skipped).
- QA tidak mengubah kode; tidak ada regression test baru diperlukan karena tidak ada bug.
- Server produksi dimatikan setelah QA.
