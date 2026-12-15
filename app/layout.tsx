import type { Metadata } from "next";
import Script from "next/script";
import { Anton, Averia_Serif_Libre, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/components/site-config";
import { PageTransition } from "@/components/page-transition";
import { SiteHeader } from "@/components/site-header";
import "../design system/tokens.css";
import "./site.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const averia = Averia_Serif_Libre({
  subsets: ["latin"],
  weight: ["300", "700"],
  variable: "--font-averia",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.role}`,
  description: site.description,
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${anton.variable} ${averia.variable}`}
    >
      <body>
        <PageTransition />
        <SiteHeader />
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${site.analytics.googleTagId}`}
          strategy="beforeInteractive"
        />
        <Script id="google-tag" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
