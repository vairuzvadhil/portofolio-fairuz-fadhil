import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyNext } from "@/components/case-study-next";
import {
  CaseStudyMobileToc,
  CaseStudyToc,
} from "@/components/case-study-toc";
import { ScrollMotion } from "@/components/scroll-motion";
import { site } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import { TestimonialDeck } from "@/components/testimonial-deck";
import "./case-study.css";

export const metadata: Metadata = {
  title: `Solving Operational Friction Across Three Different Teams — ${site.name}`,
  description:
    "Cazbox Supply Management case study — designing a connected operational workflow for merchants, operations teams, and reviewers.",
};

type CaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  frame?: string;
  position?: string;
  caption?: string;
};

const PAIR_SIZES =
  "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 44vw, 488px";
const FULL_SIZES =
  "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 92vw, 996px";

const tocItems = [
  { id: "business-landscape", label: "Business Landscape" },
  { id: "the-problem", label: "The Problem" },
  { id: "understanding-the-users", label: "Understanding the User" },
  { id: "setting-design-goals", label: "Setting Design Goals" },
  { id: "solution", label: "Solution" },
];

const testimonials = [
  {
    role: "As Merchant",
    quote:
      "Setiap kali saya mengajukan disbursement, ada sedikit rasa cemas — apakah file saya sudah diterima dengan benar? Kadang saya kirim lewat WhatsApp, lalu menunggu balasan yang mungkin baru datang beberapa jam kemudian. Sebenarnya saya cuma ingin tahu, sudah sampai tahap mana pengajuan saya. Tapi tanpa sistem yang memberi kabar otomatis, saya harus terus mengecek sendiri. Kadang saya kirim pesan ke tim operasional hanya untuk memastikan, 'sudah masuk ya, Kak?' Setiap kali itu terjadi, saya merasa waktu banyak terbuang hanya untuk mencari kepastian. Padahal kalau prosesnya jelas dan cepat, saya bisa fokus jualan dan melayani pelanggan saya. Saya ingin sistem yang bisa memberi rasa tenang — bukan cuma cepat, tapi juga transparan.",
  },
  {
    role: "As Ops",
    quote:
      "Kalau ada pengajuan disbursement masuk, saya harus membuka satu per satu file dari merchant, mengecek kelengkapan datanya, lalu memasukkannya ulang ke spreadsheet supaya bisa dilaporkan. Kalau ada yang kurang, saya harus menghubungi merchant satu per satu, padahal pengajuan lain sudah menumpuk. Di akhir bulan, rekapnya harus dicocokkan manual lagi. Rasanya seperti mengerjakan satu transaksi dua kali. Yang saya butuhkan sebenarnya sederhana: daftar pengajuan yang rapi, statusnya jelas, dan bisa diproses berurutan tanpa kehilangan jejak.",
  },
  {
    role: "As Reviewer",
    quote:
      "Sebelum menyetujui pengajuan, saya harus memastikan riwayat transaksi merchant memang benar. Tapi datanya tersebar — ada di email, ada di grup chat, ada di file yang dikirim ulang dengan nama berbeda. Saya jadi sering meminta konfirmasi ulang ke tim ops hanya untuk memastikan satu angka. Prosesnya lama bukan karena keputusannya sulit, tapi karena saya harus mencari buktinya dulu. Kalau seluruh riwayat dan dokumen ada di satu tempat, keputusan bisa jauh lebih cepat dan saya lebih percaya diri.",
  },
];

const overviewPair: CaseStudyImage[] = [
  {
    src: "/asset/studycase/dashboard/overview-disbursement.png",
    alt: "Panel detail disbursement dengan status approved dan progres pengajuan 100%.",
    width: 1467,
    height: 1344,
    frame: "1467 / 1344",
  },
  {
    src: "/asset/studycase/dashboard/overview-dashboard.png",
    alt: "Dashboard Cazbox menampilkan saldo dan ringkasan transaksi merchant.",
    width: 2991,
    height: 1446,
    frame: "1467 / 1344",
    position: "left center",
  },
];

const overviewChart: CaseStudyImage = {
  src: "/asset/studycase/dashboard/overview-chart.png",
  alt: "Grafik batang jumlah transaksi bulanan dari Januari sampai Desember.",
  width: 997,
  height: 448,
};

const businessLandscape: CaseStudyImage = {
  src: "/asset/studycase/dashboard/business-landscape.png",
  alt: "Diagram ekosistem Cazbox Supply Management dengan produk pulsa, internet, PDAM, e-wallet, dan listrik.",
  width: 2991,
  height: 1446,
};

const flow: CaseStudyImage = {
  src: "/asset/studycase/dashboard/flow.png",
  alt: "Diagram alur distribusi produk dari Merchant ke Reviewer lalu ke Ops, dengan panah umpan balik.",
  width: 2991,
  height: 1656,
};

const goals: CaseStudyImage[] = [
  {
    src: "/asset/studycase/dashboard/goal-merchant.png",
    alt: "Tujuan desain untuk Merchant: memudahkan pengajuan produk digital melalui unggah file.",
    width: 1466,
    height: 996,
  },
  {
    src: "/asset/studycase/dashboard/goal-operations.png",
    alt: "Tujuan desain untuk Operations: mendukung eksekusi distribusi produk.",
    width: 1466,
    height: 996,
  },
  {
    src: "/asset/studycase/dashboard/goal-reviewer.png",
    alt: "Tujuan desain untuk Reviewer: mengambil keputusan approval dengan informasi yang jelas.",
    width: 1466,
    height: 996,
  },
  {
    src: "/asset/studycase/dashboard/goal-workflow.png",
    alt: "Tujuan desain untuk Workflow: menjaga setiap tahap alur operasional tetap terhubung.",
    width: 1466,
    height: 996,
  },
];

const gallerySteps: { full: CaseStudyImage; pair: CaseStudyImage[] }[] = [
  {
    full: {
      src: "/asset/studycase/dashboard/solution-overview.png",
      alt: "Dashboard overview merchant dengan metrik transaksi dan grafik tren.",
      width: 2991,
      height: 1932,
      caption: "Menampilkan informasi yang dibutuhkan bagi Merchant",
    },
    pair: [
      {
        src: "/asset/studycase/dashboard/solution-balance-detail.png",
        alt: "Halaman detail saldo dengan riwayat top up merchant.",
        width: 1467,
        height: 1500,
        frame: "1467 / 1500",
        caption:
          "Transparansi penggunaan saldo untuk pembelian produk digital bagi Merchant",
      },
      {
        src: "/asset/studycase/dashboard/solution-balance-topup.png",
        alt: "Modal tambah saldo dengan instruksi transfer ke rekening BCA dan Mandiri.",
        width: 1464,
        height: 2076,
        frame: "1467 / 1500",
      },
    ],
  },
  {
    full: {
      src: "/asset/studycase/dashboard/solution-merchant.png",
      alt: "Halaman disbursement merchant dengan daftar pengajuan dan status distribusi.",
      width: 2991,
      height: 1500,
      caption: "Pemantauan status distribusi produk digital yang telah diajukan",
    },
    pair: [
      {
        src: "/asset/studycase/dashboard/solution-upload.png",
        alt: "Modal unggah file untuk mengajukan disbursement.",
        width: 1467,
        height: 1500,
        frame: "1467 / 1500",
        caption: "Mempermudah dalam proses pengajuan",
      },
      {
        src: "/asset/studycase/dashboard/solution-transactions.png",
        alt: "Tabel transaksi merchant dengan status dan detail pesanan.",
        width: 1467,
        height: 1500,
        frame: "1467 / 1500",
        caption: "Pantau transaksi saat proses distribusi berlangsung",
      },
    ],
  },
  {
    full: {
      src: "/asset/studycase/dashboard/solution-reviewer.png",
      alt: "Halaman disbursement reviewer dengan pengajuan yang menunggu persetujuan.",
      width: 2991,
      height: 1500,
      caption: "Memberi tahu pengajuan yang perlu diulas",
    },
    pair: [
      {
        src: "/asset/studycase/dashboard/solution-decision-detail.png",
        alt: "Detail disbursement dengan ringkasan tugas dan riwayat aktivitas.",
        width: 1043,
        height: 1067,
        frame: "1467 / 1500",
        caption:
          "Mempercepat pengambilan keputusan dengan informasi yang dibutuhkan",
      },
      {
        src: "/asset/studycase/dashboard/solution-decision-confirm.png",
        alt: "Dialog konfirmasi approve dan reject disbursement.",
        width: 1043,
        height: 1067,
        frame: "1467 / 1500",
        caption: "Memberi kejelasan informasi antar pihak",
      },
    ],
  },
  {
    full: {
      src: "/asset/studycase/dashboard/solution-ops.png",
      alt: "Halaman disbursement tim operasional dengan aksi eksekusi distribusi.",
      width: 2128,
      height: 1067,
      caption: "Proses distribusi menjadi mudah",
    },
    pair: [
      {
        src: "/asset/studycase/dashboard/solution-product-assign.png",
        alt: "Formulir penambahan product assign untuk merchant dan partner.",
        width: 1467,
        height: 1500,
        frame: "1467 / 1500",
        caption: "Mengelola product digital",
      },
      {
        src: "/asset/studycase/dashboard/solution-activity.png",
        alt: "Modal riwayat aktivitas untuk audit perubahan data.",
        width: 1467,
        height: 1500,
        frame: "1467 / 1500",
        caption: "Menjamin integritas untuk audit",
      },
    ],
  },
];

function Shot({
  image,
  sizes,
  className = "",
}: {
  image: CaseStudyImage;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`cs-shot ${className}`.trim()}>
      <div
        className="cs-shot__media cs-media"
        style={{
          aspectRatio: image.frame ?? `${image.width} / ${image.height}`,
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          quality={90}
          style={
            image.position ? { objectPosition: image.position } : undefined
          }
        />
      </div>
      {image.caption ? (
        <figcaption className="cs-caption">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}

export default function CazboxCaseStudyPage() {
  return (
    <>
      <ScrollMotion />
      <main className="case-study">
        <section className="cs-hero theme-dark">
          <div className="site-container cs-hero__frame">
            <div className="cs-hero__media">
              <Image
                src="/asset/studycase/dashboard/hero-dashboard.png"
                alt="Dashboard Cazbox Supply Management menampilkan saldo, total transaksi, dan grafik transaksi bulanan."
                width={2685}
                height={1326}
                sizes="(max-width: 1099px) calc(100vw - 96px), 896px"
                quality={90}
                priority
              />
            </div>
          </div>
        </section>

        <article className="cs-article">
          <CaseStudyMobileToc items={tocItems} />
          <div className="site-container cs-layout">
            <CaseStudyToc items={tocItems} />

            <div className="cs-content">
              <header className="cs-intro">
                <p className="cs-eyebrow t-label">
                  Cazbox Supply Management
                </p>
                <h1 className="cs-title">
                  Solving Operational Friction Across Three Different Teams
                </h1>
                <p className="cs-summary">
                  Di balik ribuan transaksi harian, masalah utama terletak pada
                  alur kerja manual dan penumpukan data. Pendekatan kami
                  berfokus pada transparansi informasi dengan menyajikan data
                  yang hanya relevan bagi tiap peran untuk menghasilkan alur
                  operasional yang terintegrasi dan efisien.
                </p>

                <dl className="cs-meta">
                  <div className="cs-meta__item">
                    <dt className="cs-meta__label">Role</dt>
                    <dd>
                      <span>Product Designer</span>
                      <span>UX Designer</span>
                    </dd>
                  </div>
                  <div className="cs-meta__item">
                    <dt className="cs-meta__label">Year</dt>
                    <dd>
                      <span>Sepanjang 2024</span>
                    </dd>
                  </div>
                  <div className="cs-meta__item">
                    <dt className="cs-meta__label">Team</dt>
                    <dd>
                      <span>Intan Ratna Wulan</span>
                      <span>Stephan Immanuel</span>
                    </dd>
                  </div>
                  <div className="cs-meta__item">
                    <dt className="cs-meta__label">Tools</dt>
                    <dd>
                      <span>Figma</span>
                      <span>Notion</span>
                    </dd>
                  </div>
                </dl>

                <div className="cs-stat">
                  <p className="cs-stat__label">Estimated</p>
                  <p className="cs-stat__value">+45%</p>
                  <p className="cs-stat__caption">Saving time</p>
                </div>
              </header>

              <div className="cs-overview">
                <div className="cs-overview__pair">
                  {overviewPair.map((image) => (
                    <Shot
                      key={image.src}
                      image={image}
                      sizes={PAIR_SIZES}
                    />
                  ))}
                </div>
                <Shot
                  image={overviewChart}
                  sizes={FULL_SIZES}
                  className="cs-overview__chart"
                />
              </div>

              <section
                className="cs-section"
                id="business-landscape"
                aria-labelledby="business-landscape-title"
              >
                <p className="cs-section__label">Business Landscape</p>
                <h2 className="cs-heading" id="business-landscape-title">
                  Understanding Cazbox Supply Management
                </h2>
                <Shot
                  image={businessLandscape}
                  sizes={FULL_SIZES}
                  className="cs-figure"
                />
                <p className="cs-body">
                  Cazbox Supply Management merupakan platform distribusi produk
                  digital yang menangani ribuan transaksi setiap hari secara H2H
                  ke platform client maupun non-H2H langsung dengan produk
                  White-Label Apps Cazbox. Melalui sistem yang dikelola secara
                  mandiri, Cazbox mendistribusikan berbagai produk digital
                  seperti pulsa, paket data, voucher listrik, dan tagihan
                  pembayaran untuk segmen perusahaan dan korporasi.
                </p>
              </section>

              <section
                className="cs-section"
                id="the-problem"
                aria-labelledby="the-problem-title"
              >
                <p className="cs-section__label">The Problem</p>
                <h2 className="cs-heading" id="the-problem-title">
                  More requests. More chaos.
                </h2>
                <p className="cs-body">
                  Di balik ribuan transaksi yang dikelola setiap hari, sebagian
                  besar tim operasional masih bergantung pada proses
                  manual—Mulai dari menerima pengajuan transaksi lewat WhatsApp,
                  hingga mencatat berbagai data operasional di Excel.
                  Ketidakadaan sistem yang terintegrasi membuat koordinasi
                  menjadi lambat, informasi sering tertinggal di tengah proses,
                  dan distribusi produk digital tidak selalu tepat waktu.
                </p>

                <ul className="cs-cards">
                  <li className="cs-card">
                    <h3 className="cs-card__title">
                      Proses Manual yang Melelahkan
                    </h3>
                    <p className="cs-card__body">
                      Beberapa pengguna menceritakan bahwa mereka harus
                      mengajukan transaksi, pemantauan, atau memverifikasi data
                      transaksi secara manual.
                    </p>
                  </li>
                  <li className="cs-card">
                    <h3 className="cs-card__title">
                      Transaksi yang Sulit Dilacak
                    </h3>
                    <p className="cs-card__body">
                      Pengguna merasa kesulitan mengetahui status transaksi atau
                      pengajuan terkini, terutama saat data berasal dari
                      berbagai sumber. Hal ini menimbulkan kebingungan dengan
                      status transaksi terkini.
                    </p>
                  </li>
                  <li className="cs-card">
                    <h3 className="cs-card__title">
                      Transparansi Informasi yang Terbatas
                    </h3>
                    <p className="cs-card__body">
                      Informasi sering datang terlambat ke pihak yang
                      membutuhkannya. Kondisi ini menimbulkan ketidakpastian di
                      kalangan pengguna dalam memahami status terkini proses
                      yang sedang berjalan.
                    </p>
                  </li>
                </ul>

                <blockquote className="cs-pullquote">
                  <p>
                    Ini adalah kasus penting untuk dipecahkan karena akan
                    menguntungkan semua pihak yang terlibat.
                  </p>
                </blockquote>

                <p className="cs-body">
                  <strong>Untuk Merchant:</strong> Sulit memantau status
                  transaksi dan sering kali harus menunggu konfirmasi manual
                  dari tim operasional. <strong>Untuk Ops:</strong> Proses
                  validasi dan pelaporan transaksi diproses manual, yang
                  meningkatkan risiko kesalahan input serta memperpanjang waktu
                  penyelesaian. <strong>Approver:</strong> Kesulitan menelusuri
                  riwayat transaksi menyebabkan proses verifikasi pengajuan
                  berjalan lambat dan tidak sejalan dengan kebutuhan merchant.
                </p>
              </section>

              <section
                className="cs-section"
                id="understanding-the-users"
                aria-labelledby="understanding-the-users-title"
              >
                <p className="cs-section__label">Understanding the Users</p>
                <h2 className="cs-heading" id="understanding-the-users-title">
                  Connecting the Dots
                </h2>
                <p className="cs-body">
                  Menyatukan Merchant, Tim Operasional, dan Reviewer dalam satu
                  sistem membutuhkan pemahaman mendalam atas alur kerja mereka.
                  Saya menggali bagaimana setiap peran saling memicu tindakan,
                  sehingga interaksi di dalam platform dapat berjalan intuitif
                  dan minim hambatan.
                </p>

                <TestimonialDeck items={testimonials} />

                <blockquote className="cs-pullquote">
                  <p>
                    Semua pihak memiliki satu kebutuhan utama yang sama —
                    kejelasan dan kecepatan informasi.
                  </p>
                </blockquote>

                <Shot image={flow} sizes={FULL_SIZES} className="cs-flow" />

                <p className="cs-body">
                  Dari hasil observasi dan analisis flow, saya menyadari bahwa
                  inti permasalahan bukan hanya pada banyaknya proses, tetapi
                  pada bagaimana informasi berpindah antarperan — setiap peran
                  sebenarnya hanya butuh informasi apa yang relevan bagi
                  mereka.
                </p>
              </section>

              <section
                className="cs-section"
                id="setting-design-goals"
                aria-labelledby="setting-design-goals-title"
              >
                <p className="cs-section__label">Setting Design Goals</p>
                <h2
                  className="cs-heading cs-heading--lead"
                  id="setting-design-goals-title"
                >
                  Berdasarkan temuan riset, saya menentukan tujuan utama desain:
                  menyelaraskan alur kerja Merchant, Tim Operasional, dan
                  Reviewer ke dalam satu ekosistem yang saling terhubung tanpa
                  membebani pengguna dengan informasi yang tidak relevan.
                </h2>

                <div className="cs-goals">
                  {goals.map((image) => (
                    <Shot
                      key={image.src}
                      image={image}
                      sizes={PAIR_SIZES}
                    />
                  ))}
                </div>
              </section>

              <section
                className="cs-section cs-solution"
                id="solution"
                aria-labelledby="solution-title"
              >
                <h2 className="cs-sr-only" id="solution-title">
                  Solution
                </h2>

                <div className="cs-gallery">
                  {gallerySteps.map((step) => (
                    <div className="cs-step" key={step.full.src}>
                      <Shot image={step.full} sizes={FULL_SIZES} />
                      <div className="cs-step__pair">
                        {step.pair.map((image) => (
                          <Shot
                            key={image.src}
                            image={image}
                            sizes={PAIR_SIZES}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>

        <CaseStudyNext />
      </main>
      <SiteFooter />
    </>
  );
}
