import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { site } from "@/components/site-config";
import { SiteHeader } from "@/components/site-header";
import "../design system/tokens.css";
import "./site.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`}>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
