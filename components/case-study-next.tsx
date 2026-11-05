import Link from "next/link";

export function CaseStudyNext() {
  return (
    <section className="cs-next" aria-labelledby="next-work-title">
      <div className="site-container">
        <Link className="cs-next__link" href="/works">
          <span className="cs-next__label">Next Work:</span>

          <span className="cs-next__media" aria-hidden="true">
            <span className="cs-next__frame" />
            <span className="cs-next__pill cs-next__pill--label">Label</span>
            <span className="cs-next__pill cs-next__pill--yellow">Button</span>
            <span className="cs-next__pill cs-next__pill--blue">Button</span>
            <span className="cs-next__pill cs-next__pill--chip">Chip</span>
            <span className="cs-next__pill cs-next__pill--tooltip">
              This is tooltip.
            </span>
            <span className="cs-next__search">
              <span className="cs-next__search-icon" />
              Placeholder
              <span className="cs-next__chevron" />
            </span>
          </span>

          <h2 className="cs-next__title" id="next-work-title">
            Turning a Design System into Something AI Could Understand
          </h2>
        </Link>
      </div>
    </section>
  );
}
