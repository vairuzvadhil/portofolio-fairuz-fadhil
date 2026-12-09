import { homeContent } from "./home-content";
import { WorkRow } from "./work-row";
import { projects } from "./works-data";

const featured = projects.filter((project) => project.featured).slice(0, 3);

export function WorksSection() {
  return (
    <section className="works theme-dark">
      <div className="site-container">
        <h2 className="works-title">{homeContent.worksTitle}</h2>
        {featured.map((work) => (
          <WorkRow key={work.slug} work={work} />
        ))}
      </div>
    </section>
  );
}
