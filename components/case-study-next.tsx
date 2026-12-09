import Image from "next/image";
import Link from "next/link";
import { caseStudyContent } from "@/components/case-study-content";
import type { Project } from "@/components/case-study-model";

type NextProject = Pick<
  Project,
  "slug" | "cardTitle" | "media" | "hasCaseStudy"
>;

export function CaseStudyNext({ next }: { next: NextProject }) {
  const href = next.hasCaseStudy ? `/works/${next.slug}` : "/works";

  return (
    <section className="cs-next" aria-labelledby="next-work-title">
      <div className="site-container">
        <Link className="cs-next__link" href={href}>
          <span className="cs-next__label">
            {caseStudyContent.next.label}
          </span>

          <span className="cs-next__media">
            {/* Same media treatment as the beranda/works project cards, so the
                preview keeps their anchoring (dashboard flush to the bottom). */}
            <span className={`media-${next.media.kind}`}>
              <Image
                src={next.media.src}
                alt={next.media.alt}
                width={next.media.width}
                height={next.media.height}
                sizes={next.media.sizes}
                quality={90}
              />
            </span>
          </span>

          <h2 className="cs-next__title" id="next-work-title">
            {next.cardTitle}
          </h2>
        </Link>
      </div>
    </section>
  );
}
