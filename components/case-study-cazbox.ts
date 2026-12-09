/**
 * Cazbox Supply Management case study content.
 *
 * Read from the Figma frame "Study Case - Dashboard" (node 436:1339). The
 * shipped dashboard exports are nested per solution step, so each panel keeps
 * its own Figma box beside the asset it frames.
 */
import {
  CS_FULL_SIZES,
  CS_PAIR_SIZES,
  type CaseStudy,
} from "./case-study-model";

const cazboxMedia = "/asset/studycase/dashboard";

export const cazboxCaseStudy: CaseStudy = {
  hero: {
    src: `${cazboxMedia}/hero-preview.png`,
    alt: "Dashboard Cazbox Supply Management menampilkan saldo, total transaksi, dan grafik transaksi bulanan.",
    width: 2685,
    height: 2133,
    sizes: "(max-width: 1099px) calc(100vw - 40px), 895px",
  },
  eyebrow: "Cazbox Supply Management",
  title: "Solving Operational Friction Across Three Different Teams",
  summary:
    "Behind every daily transaction is a complex process often slowed down by manual workflows and scattered information. We aim to bring greater transparency by giving each role access to the information that matters most, enabling a more connected and efficient operation.",
  meta: [
    { label: "Role", values: ["Product Designer", "UX Designer"] },
    { label: "Year", values: ["Throughout 2024"] },
    {
      label: "Team",
      values: [
        { text: "Intan Ratna Wulan", role: "Product Manager" },
        { text: "Stephan Immanuel", role: "Product Owner" },
      ],
    },
    { label: "Tools", values: ["Figma", "Notion"] },
  ],
  stat: { label: "Estimated", value: "+45%", caption: "Saving time" },
  intro: [
    {
      kind: "overview",
      pair: [
        {
          src: `${cazboxMedia}/preview-01.png`,
          alt: "Detail disbursement dengan ID transaksi, status approved, dan progres pengajuan 100 persen.",
          width: 800,
          height: 454,
          panel: [489, 448],
          box: { left: 9.202, top: 26.339, width: 81.8, height: 50.67 },
          sizes: CS_PAIR_SIZES,
        },
        {
          src: `${cazboxMedia}/preview-02.png`,
          alt: "Dashboard Cazbox menampilkan saldo dan ringkasan transaksi merchant.",
          width: 772,
          height: 748,
          panel: [489, 448],
          box: { left: 20.859, top: 16.518, width: 78.937, height: 83.482 },
          sizes: CS_PAIR_SIZES,
        },
      ],
      chart: {
        src: `${cazboxMedia}/preview-03.png`,
        alt: "Grafik batang jumlah transaksi bulanan sepanjang tahun 2024.",
        width: 1580,
        height: 924,
        panel: [997, 542],
        box: { left: 10.431, top: 0, width: 79.238, height: 85.24 },
        sizes: CS_FULL_SIZES,
      },
    },
  ],
  sections: [
    {
      id: "business-landscape",
      label: "Business Landscape",
      heading: "Understanding Cazbox Supply Management",
      blocks: [
        {
          kind: "landscape",
          media: {
            src: `${cazboxMedia}/business-landscape.png`,
            alt: "Ekosistem produk digital Cazbox: phone credit, internet, PDAM, e-wallet, dan electricity.",
            width: 1965,
            height: 909,
            sizes: CS_FULL_SIZES,
          },
        },
        {
          kind: "copy",
          variant: "strong",
          items: [
            "Cazbox Supply Management is a digital distribution platform designed to handle thousands of transactions daily through H2H integrations with client platforms and non-H2H distribution via Cazbox White-Label Apps. Powered by an independently managed system, the platform delivers a variety of digital products, including mobile credit, data packages, electricity tokens, and bill payments to business and corporate customers.",
          ],
        },
      ],
    },
    {
      id: "the-problem",
      label: "The Problem",
      heading: "More requests. More chaos.",
      blocks: [
        {
          kind: "copy",
          variant: "tight",
          items: [
            "Behind the thousands of daily transactions, the entire process still relies heavily on manual workflows, from submitting transaction requests through WhatsApp to recording operational data in Excel. The lack of an integrated system slows down coordination, creates information gaps across different stages, and makes timely digital product distribution more challenging.",
          ],
        },
        {
          kind: "cards",
          variant: "evidence",
          items: [
            {
              title: "Exhausting Manual Processes",
              body: "Users reported having to manually submit requests, monitor transactions, and verify transaction data, making everyday workflows time-consuming and repetitive.",
            },
            {
              title: "Difficult-to-Track Transactions",
              body: "Users struggled to identify the latest transaction and submission statuses, especially when information was scattered across multiple sources. This made tracking progress confusing and unreliable.",
            },
            {
              title: "Limited Information Transparency",
              body: "Information often reached the relevant stakeholders too late, creating uncertainty and making it difficult for users to understand the current status of ongoing processes.",
            },
          ],
        },
        {
          kind: "pullquote",
          text: "This is a critical problem to solve, as addressing it would benefit everyone involved.",
        },
        {
          kind: "roles",
          items: [
            {
              label: "Merchant:",
              text: "Struggles to track transaction statuses and often has to wait for manual confirmation from the operations team.",
            },
            {
              label: "Operations:",
              text: "Handles transaction validation and reporting manually, increasing the risk of data entry errors and extending processing times.",
            },
            {
              label: "Approver:",
              text: "Faces difficulties tracing transaction histories, slowing down the request verification process and making it harder to meet merchant expectations.",
            },
          ],
        },
      ],
    },
    {
      id: "understanding-the-users",
      label: "Understanding the Users",
      heading: "Connecting the Dots",
      blocks: [
        {
          kind: "copy",
          variant: "tight",
          items: [
            "Bringing Merchants, Operations, and Reviewers together in one system requires a deep understanding of their individual workflows. I explored how each role triggers and depends on one another's actions to create intuitive interactions and minimize friction across the platform.",
          ],
        },
        {
          kind: "testimonials",
          items: [
            {
              role: "As Merchant",
              tone: "merchant",
              paragraphs: [
                "Every time I submit a disbursement request, I find myself wondering whether my documents have been received correctly. I usually send them through WhatsApp and wait for confirmation from the operations team.",
                "I also have no visibility into whether my request has been processed or is still waiting for review. As a result, I often have to reach out just to ask for an update.",
                "I wish there were a system that could provide clear, automated updates, so I wouldn't have to keep chasing information and could focus more on running my business.",
              ],
            },
            {
              role: "As Reviewer Team",
              tone: "reviewer",
              paragraphs: [
                "Once a merchant submits a disbursement request, my responsibility is to ensure that all documents and information are complete and accurate before approving it.",
                "However, the information I receive is often scattered across multiple files and WhatsApp conversations. I have to manually review each document and double-check that nothing has been overlooked.",
                "When information is missing or needs correction, I have to coordinate with the operations team again, which makes the review process take longer.",
                "I need structured and easily accessible submission records to make the validation process faster and more accurate.",
              ],
            },
            {
              role: "As Operational Team",
              tone: "operations",
              paragraphs: [
                "On the operational side, I need to make sure every merchant submission is received, forwarded for review, and monitored until completion.",
                "However, since much of the process still relies on WhatsApp and spreadsheets, I often have to gather information from different sources. I also need to respond to merchants asking for updates while following up on requests from reviewers.",
                "Without a centralized record of submissions and their statuses, it becomes difficult to ensure everyone has the latest information.",
                "I need a system that brings the entire process into one place, making coordination easier and allowing everyone to track submission progress without constantly having to ask for updates.",
              ],
            },
          ],
        },
        {
          kind: "pullquote",
          wide: true,
          text: "Across all roles, one need remains consistent: access to clear, timely, and reliable information.",
        },
        {
          kind: "flow",
          video: {
            src: `${cazboxMedia}/flow.mp4`,
            poster: `${cazboxMedia}/flow.png`,
            alt: "Diagram alur distribusi produk dari Merchant ke Reviewer lalu ke Ops.",
            width: 1892,
            height: 1052,
          },
        },
        {
          kind: "copy",
          items: [
            "Through workflow observations and analysis, I realized that the core problem wasn't simply the number of processes, but how information flows between roles. Each role only needs access to the information relevant to their responsibilities.",
          ],
        },
      ],
    },
    {
      id: "setting-design-goals",
      label: "Setting Design Goals",
      heading:
        "Based on the research findings, I defined the primary design goal: to align the workflows of Merchants, Operations, and Reviewers within a connected ecosystem, while ensuring each role only receives information relevant to their responsibilities.",
      headingVariant: "lead",
      blocks: [
        {
          kind: "goals",
          items: [
            {
              title: "Ensure merchants can focus on submitting product requests.",
              role: "Merchant",
              name: "Focus on Submission",
              media: {
                src: `${cazboxMedia}/designgoal-01.png`,
                alt: "Popup unggah file untuk mengajukan permintaan produk.",
                width: 448,
                height: 408,
                sizes: CS_PAIR_SIZES,
              },
            },
            {
              title: "Support operational teams in executing product distribution.",
              role: "Operations",
              name: "Enable Product Distribution",
              media: {
                src: `${cazboxMedia}/designgoal-02.png`,
                alt: "Tombol eksekusi distribusi produk dengan status approved.",
                width: 546,
                height: 202,
                sizes: CS_PAIR_SIZES,
              },
            },
            {
              title: "Enable reviewers to make informed approval decisions.",
              role: "Reviewer",
              name: "Support Decision Making",
              media: {
                src: `${cazboxMedia}/designgoal-03.png`,
                alt: "Detail disbursement dengan tombol approve untuk reviewer.",
                width: 484,
                height: 319,
                sizes: CS_PAIR_SIZES,
              },
            },
            {
              title: "Keep every stage of the operational workflow connected.",
              role: "Workflow",
              name: "Connect Every Workflow",
              media: {
                src: `${cazboxMedia}/designgoal-04.png`,
                alt: "Kumpulan status pengajuan dari completed sampai waiting approval.",
                width: 465,
                height: 290,
                sizes: CS_PAIR_SIZES,
              },
            },
          ],
        },
      ],
    },
    {
      id: "solution",
      label: "Solution",
      heading: "Solution",
      headingVariant: "sr",
      labelHidden: true,
      variant: "solution",
      blocks: [
        {
          kind: "gallery",
          steps: [
            {
              // Figma Frame 113: a 997x644 panel (Frame 99) over a 997x500 pair
              // row (Frame 100). The dashboard-terbaru exports are the panel's
              // inner images, so each sits at its Figma box inside the panel.
              full: {
                src: `${cazboxMedia}/solution-overview.png`,
                alt: "Dashboard overview merchant dengan saldo dan grafik transaksi.",
                width: 2208,
                height: 1692,
                panel: [997, 644],
                box: { left: 13.14, top: 12.42, width: 73.82, height: 87.58 },
                sizes: CS_FULL_SIZES,
                caption: "Displaying essential information for Merchants.",
              },
              pair: [
                {
                  src: `${cazboxMedia}/solution-balance-detail.png`,
                  alt: "Riwayat penggunaan saldo untuk pembelian produk digital.",
                  width: 814,
                  height: 840,
                  panel: [488.5, 500.5],
                  box: { left: 16.77, top: 16, width: 83.23, height: 84 },
                  sizes: CS_PAIR_SIZES,
                  caption:
                    "Providing transparency into balance usage for digital product purchases.",
                },
                {
                  src: `${cazboxMedia}/solution-balance-topup.png`,
                  alt: "Modal tambah saldo dengan instruksi transfer bank BCA dan Mandiri.",
                  width: 1008,
                  height: 1140,
                  panel: [488.5, 500.5],
                  box: { left: 15.57, top: 16, width: 68.85, height: 76 },
                  sizes: CS_PAIR_SIZES,
                },
              ],
            },
            {
              // Figma Frame 112: a 997x644 panel (Frame 101) over a 997x500 pair
              // row (Frame 114).
              full: {
                src: `${cazboxMedia}/solution-merchant.png`,
                alt: "Halaman disbursement merchant dengan pengajuan dan status distribusi.",
                width: 2376,
                height: 1620,
                panel: [997, 644],
                box: { left: 10.23, top: 16.15, width: 79.44, height: 83.85 },
                sizes: CS_FULL_SIZES,
                caption:
                  "Tracking the distribution status of submitted digital product requests.",
              },
              pair: [
                {
                  src: `${cazboxMedia}/solution-upload.png`,
                  alt: "Modal unggah file untuk mengajukan disbursement.",
                  width: 650,
                  height: 802,
                  panel: [488.5, 500.5],
                  box: { left: 16.77, top: 9.8, width: 66.46, height: 80.2 },
                  sizes: CS_PAIR_SIZES,
                  caption: "Simplifying the submission process.",
                },
                {
                  src: `${cazboxMedia}/solution-transactions.png`,
                  alt: "Tabel transaksi merchant beserta status dan detail pesanan.",
                  width: 816,
                  height: 890,
                  panel: [488.5, 500.5],
                  box: { left: 16.39, top: 11, width: 83.61, height: 89 },
                  sizes: CS_PAIR_SIZES,
                  caption: "Monitoring transactions throughout the distribution process.",
                },
              ],
            },
            {
              // Figma Frame 111: a 997x500 panel (Frame 104) over a 997x500 pair
              // row (Frames 105/106) — the last two steps use a shallower full
              // panel than steps 1-2.
              full: {
                src: `${cazboxMedia}/solution-reviewer.png`,
                alt: "Halaman disbursement reviewer dengan pengajuan menunggu persetujuan.",
                width: 2517,
                height: 1251,
                panel: [997, 500],
                box: { left: 7.92, top: 16.6, width: 84.15, height: 83.4 },
                sizes: CS_FULL_SIZES,
                caption: "Highlighting submissions that require review.",
              },
              pair: [
                {
                  src: `${cazboxMedia}/solution-decision-detail.png`,
                  alt: "Detail disbursement dengan riwayat aktivitas pengajuan.",
                  width: 650,
                  height: 800,
                  panel: [488.5, 500.5],
                  box: { left: 16.77, top: 10, width: 66.46, height: 80 },
                  sizes: CS_PAIR_SIZES,
                  caption:
                    "Enabling faster decision-making through relevant information.",
                },
                {
                  src: `${cazboxMedia}/solution-decision-confirm.png`,
                  alt: "Dialog konfirmasi approve dan reject disbursement.",
                  width: 830,
                  height: 824,
                  panel: [488.5, 500.5],
                  box: { left: 16.6, top: 10, width: 83.4, height: 80 },
                  sizes: CS_PAIR_SIZES,
                  caption: "Improving information transparency across stakeholders.",
                },
              ],
            },
            {
              // Figma Frame 110: a 997x500 panel (Frame 107) over a 997x500 pair
              // row (Frames 108/109).
              full: {
                src: `${cazboxMedia}/solution-ops.png`,
                alt: "Halaman disbursement tim operasional dengan aksi eksekusi distribusi.",
                width: 2520,
                height: 1254,
                panel: [997, 500],
                box: { left: 7.92, top: 16.4, width: 84.25, height: 83.6 },
                sizes: CS_FULL_SIZES,
                caption: "Simplifying the product distribution process.",
              },
              pair: [
                {
                  src: `${cazboxMedia}/solution-product-assign.png`,
                  alt: "Formulir penambahan product assign untuk merchant dan partner.",
                  width: 814,
                  height: 890,
                  panel: [488.5, 500.5],
                  box: { left: 16.77, top: 11, width: 83.23, height: 89 },
                  sizes: CS_PAIR_SIZES,
                  caption: "Streamlining digital product management.",
                },
                {
                  src: `${cazboxMedia}/solution-activity.png`,
                  alt: "Modal riwayat aktivitas untuk audit perubahan data.",
                  width: 728,
                  height: 730,
                  panel: [488.5, 500.5],
                  box: { left: 12.88, top: 13.6, width: 74.44, height: 73 },
                  sizes: CS_PAIR_SIZES,
                  caption: "Ensuring data integrity and audit readiness.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
