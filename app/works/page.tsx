import { ScrollMotion } from "@/components/scroll-motion";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/components/site-config";
import { WorkRow } from "@/components/work-row";
import { projects } from "@/components/works-data";
import "./works.css";

export const metadata = {
  title: `Work — ${site.name}`,
};

export default function WorksPage() {
  return (
    <>
      <ScrollMotion />
      <main className="works-page">
        <div className="site-container">
          <h1 className="works-page__title t-display">All Wooorks</h1>
          <div className="works-page__list">
            {projects.map((work) => (
              <WorkRow key={work.slug} work={work} headingLevel={2} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
