import Image from "next/image";
import { ExperienceAccordion } from "@/components/experience-accordion";
import { experience } from "@/components/experience-data";
import { ScrollMotion } from "@/components/scroll-motion";
import { site } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import "./about.css";

export const metadata = {
  title: `About — ${site.name}`,
};

export default function AboutPage() {
  return (
    <>
      <ScrollMotion />
      <main className="about-page">
        <div className="site-container">
          <h1 className="about-page__title t-display">About Me</h1>

          <section className="about-intro">
            <div className="about-intro__portrait">
              <Image
                src="/asset/selfie.jpg"
                alt={`${site.name} having coffee at a cafe`}
                fill
                sizes="(max-width: 767px) calc(100vw - 48px), 386px"
                priority
              />
            </div>

            <div className="about-intro__copy">
              <h2 className="about-intro__heading">
                Curiosity has always been my starting point.
              </h2>
              <p className="about-intro__body">
                I often find myself wondering why someone behaves in a certain
                way, what influences their decisions, and how technology can
                better support those moments. That curiosity eventually led me
                to product design—a field where asking the right questions is
                just as important as designing the right interface.
              </p>
              <p className="about-intro__body">
                I try to understand the people, systems, process business and
                constraints behind the problem. Research, collaboration, and
                experimentation help me shape solutions that are useful for
                users while supporting business goals.
              </p>
              <p className="about-intro__body">
                Over the past two years, I&rsquo;ve designed products across B2B
                SaaS, eCommerce, and content-driven platforms. Today, I work as
                a Product Designer at Metra-Net (Telkom Group), designing
                enterprise and public service products that simplify complex
                operational workflows. Previously, I helped build AI-ready
                Design Systems at Hukomonline by creating Design Tokens that
                enabled a more scalable product development process.
              </p>
            </div>
          </section>

          <section className="about-experience" aria-labelledby="experience-title">
            <h2 className="about-experience__title" id="experience-title">
              Experience
            </h2>
            <ExperienceAccordion items={experience} />
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
