import Image from "next/image";
import Link from "next/link";
import type { Project } from "./works-data";

type WorkRowProps = {
  work: Project;
  headingLevel?: 2 | 3;
};

export function WorkRow({ work, headingLevel = 3 }: WorkRowProps) {
  const stat = work.stats?.[0];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const href = work.hasCaseStudy ? `/works/${work.slug}` : undefined;

  return (
    <article className="work-row">
      <div className="work-media">
        <div className={`media-${work.media.kind}`}>
          <Image
            src={work.media.src}
            alt={work.media.alt}
            width={work.media.width}
            height={work.media.height}
            sizes={work.media.sizes}
          />
        </div>
      </div>
      <div className="work-text">
        <p className="work-label t-label">{work.client}</p>
        <Heading className="work-title">
          {href ? <Link href={href}>{work.cardTitle}</Link> : work.cardTitle}
        </Heading>
        {stat ? (
          <div className="work-stat">
            <span className="work-chip">{stat.value}</span>
            <p className="work-caption">{stat.caption}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
