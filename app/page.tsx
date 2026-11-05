import { AboutSection } from "@/components/about-section";
import { Hero } from "@/components/hero";
import { ScrollMotion } from "@/components/scroll-motion";
import { SiteFooter } from "@/components/site-footer";
import { WorksSection } from "@/components/works-section";

export default function Home() {
  return (
    <>
      <ScrollMotion />
      <div className="page-stack">
        <Hero />
        <main>
          <AboutSection />
          <WorksSection />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
