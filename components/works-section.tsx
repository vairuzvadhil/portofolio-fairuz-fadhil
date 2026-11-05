import { WorkRow } from "./work-row";
import { projects } from "./works-data";

export function WorksSection() {
  return (
    <section className="works theme-dark">
      <div className="site-container">
        <h2 className="works-title">Selected Works</h2>
        {projects.map((work) => (
          <WorkRow key={work.slug} work={work} />
        ))}
      </div>
    </section>
  );
}
