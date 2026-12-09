import Image from "next/image";
import { CaseStudyNext } from "@/components/case-study-next";
import { TeamMember } from "@/components/case-study-team";
import {
  CaseStudyMobileToc,
  CaseStudyToc,
} from "@/components/case-study-toc";
import { CaseStudyVideo as CaseStudyVideoPlayer } from "@/components/case-study-video";
import type {
  CaseStudyBlock,
  CaseStudyMedia,
  CaseStudyVideo,
} from "@/components/case-study-model";
import { ScrollMotion } from "@/components/scroll-motion";
import { SiteFooter } from "@/components/site-footer";
import { TestimonialDeck } from "@/components/testimonial-deck";
import { getNextCaseStudy, getProject } from "@/components/works-data";

function Shot({
  media,
  sizes,
  className = "",
}: {
  media: CaseStudyMedia;
  sizes: string;
  className?: string;
}) {
  const [w, h] = media.panel ?? [media.width, media.height];
  const box = media.box;

  return (
    <figure className={`cs-shot ${className}`.trim()}>
      <div
        className={`cs-shot__media${media.panel ? " cs-shot__media--panel" : ""}${
          box ? " cs-shot__media--boxed" : ""
        }${media.surface ? ` cs-shot__media--${media.surface}` : ""}`}
        style={
          {
            "--cs-shot-ratio": `${w} / ${h}`,
            // The Figma inset is handed to CSS as custom properties; the panel
            // holds the Figma ratio at every width and the crop sits at its box,
            // so the neutral-01 container frames the screenshot.
            ...(box
              ? {
                  "--cs-box-left": `${box.left}%`,
                  "--cs-box-top": `${box.top}%`,
                  "--cs-box-width": `${box.width}%`,
                  "--cs-box-height": `${box.height}%`,
                }
              : {}),
          } as React.CSSProperties
        }
      >
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          quality={90}
        />
      </div>
      {media.caption ? (
        <figcaption className="cs-caption">{media.caption}</figcaption>
      ) : null}
    </figure>
  );
}

function VideoShot({ video }: { video: CaseStudyVideo }) {
  return (
    <figure className="cs-shot">
      <div className="cs-shot__media">
        <CaseStudyVideoPlayer
          src={video.src}
          poster={video.poster}
          alt={video.alt}
          width={video.width}
          height={video.height}
        />
      </div>
      {video.caption ? (
        <figcaption className="cs-caption">{video.caption}</figcaption>
      ) : null}
    </figure>
  );
}

function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.kind) {
    case "copy":
      return (
        <>
          {block.items.map((item) => {
            const text = typeof item === "string" ? item : item.text;
            const variant =
              typeof item === "string" ? block.variant : item.variant ?? block.variant;
            return (
              <p
                className={`cs-body${variant ? ` cs-body--${variant}` : ""}`}
                key={text}
              >
                {text}
              </p>
            );
          })}
        </>
      );

    case "roles":
      return (
        <p className="cs-body cs-body--roles">
          {block.items.map((role) => (
            <span key={role.label}>
              <strong>{role.label}</strong> {role.text}{" "}
            </span>
          ))}
        </p>
      );

    case "subheading":
      return <h3 className="cs-body cs-body--strong cs-subheading">{block.text}</h3>;

    case "shot":
      return (
        <div className="cs-shot-wrap">
          <Shot media={block.media} sizes={block.media.sizes ?? "100vw"} />
        </div>
      );

    case "video":
      return (
        <div className="cs-shot-wrap">
          <VideoShot video={block.video} />
        </div>
      );

    case "note":
      return (
        <div className="cs-note">
          <p>{block.text}</p>
        </div>
      );

    case "cards":
      return (
        <ul className={block.variant === "evidence" ? "cs-evidence" : "cs-cards"}>
          {block.items.map((card) => (
            <li
              className={
                block.variant === "evidence" ? "cs-evidence__card" : "cs-cards__item"
              }
              key={card.title}
            >
              <h3
                className={
                  block.variant === "evidence"
                    ? "cs-evidence__title"
                    : "cs-cards__title"
                }
              >
                {card.title}
              </h3>
              <p
                className={
                  block.variant === "evidence"
                    ? "cs-evidence__body"
                    : "cs-cards__body"
                }
              >
                {card.body}
              </p>
            </li>
          ))}
        </ul>
      );

    case "pullquote":
      return (
        <blockquote
          className={`cs-pullquote${block.wide ? " cs-pullquote--wide" : ""}`}
        >
          <p>{block.text}</p>
        </blockquote>
      );

    case "question": {
      const quote = (
        <blockquote
          className={`cs-question${block.variant === "hmw" ? " cs-question--hmw" : ""}`}
        >
          <p>
            {block.variant === "hmw" ? block.text : <>&ldquo;{block.text}&rdquo;</>}
          </p>
        </blockquote>
      );

      if (!block.lede) {
        return quote;
      }

      return (
        <div className="cs-challenge__question">
          <p className="cs-question-lede">{block.lede}</p>
          {quote}
        </div>
      );
    }

    case "testimonials":
      return <TestimonialDeck items={block.items} />;

    case "flow":
      return (
        <figure className="cs-flow">
          <CaseStudyVideoPlayer
            src={block.video.src}
            poster={block.video.poster}
            alt={block.video.alt}
            width={block.video.width}
            height={block.video.height}
          />
        </figure>
      );

    case "overview":
      return (
        <div className="cs-overview">
          <div className="cs-overview__pair">
            {block.pair.map((panel) => (
              <Shot key={panel.src} media={panel} sizes={panel.sizes ?? "100vw"} />
            ))}
          </div>
          <figure className="cs-chart">
            <div
              className="cs-chart__panel"
              style={
                {
                  "--cs-shot-ratio": `${block.chart.panel?.[0] ?? block.chart.width} / ${block.chart.panel?.[1] ?? block.chart.height}`,
                } as React.CSSProperties
              }
            >
              <Image
                src={block.chart.src}
                alt={block.chart.alt}
                width={block.chart.width}
                height={block.chart.height}
                sizes={block.chart.sizes ?? "100vw"}
                quality={90}
                style={
                  block.chart.box
                    ? {
                        position: "absolute",
                        left: `${block.chart.box.left}%`,
                        top: `${block.chart.box.top}%`,
                        width: `${block.chart.box.width}%`,
                        height: `${block.chart.box.height}%`,
                        objectFit: "cover",
                      }
                    : undefined
                }
              />
            </div>
          </figure>
        </div>
      );

    case "landscape":
      return (
        <figure className="cs-landscape">
          <div className="cs-landscape__panel">
            <Image
              src={block.media.src}
              alt={block.media.alt}
              width={block.media.width}
              height={block.media.height}
              sizes={block.media.sizes ?? "100vw"}
              quality={90}
            />
          </div>
        </figure>
      );

    case "goals":
      return (
        <div className="cs-goals">
          {block.items.map((goal, index) => (
            <article
              className={`cs-goal cs-goal--${["one", "two", "three", "four"][index]}`}
              key={goal.media.src}
            >
              <h3 className="cs-goal__title">{goal.title}</h3>
              <p className="cs-goal__role">{goal.role}</p>
              <p className="cs-goal__name">{goal.name}</p>
              <Image
                className="cs-goal__art"
                src={goal.media.src}
                alt={goal.media.alt}
                width={goal.media.width}
                height={goal.media.height}
                sizes={goal.media.sizes ?? "100vw"}
                quality={90}
              />
            </article>
          ))}
        </div>
      );

    case "gallery":
      return (
        <div className="cs-gallery">
          {block.steps.map((step) => (
            <div className="cs-step" key={step.full.src}>
              <Shot media={step.full} sizes={step.full.sizes ?? "100vw"} />
              <div className="cs-step__pair">
                {step.pair.map((image) => (
                  <Shot
                    key={image.src}
                    media={image}
                    sizes={image.sizes ?? "100vw"}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "stills":
      return (
        <div className="cs-stills">
          {block.items.map((item) => (
            <figure className="cs-stills__item" key={item.src}>
              <div
                className={`cs-stills__frame${item.surface ? ` cs-stills__frame--${item.surface}` : ""}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={item.sizes ?? "100vw"}
                  quality={90}
                />
              </div>
            </figure>
          ))}
        </div>
      );

    case "panels":
      return (
        <div className="cs-panels">
          {block.items.map((panel) => (
            <figure className="cs-panel" key={panel.label}>
              <div
                className={`cs-panel__media${panel.variant === "overhang" ? " cs-panel__media--overhang" : ""}`}
              >
                {panel.video ? (
                  <CaseStudyVideoPlayer
                    src={panel.video.src}
                    poster={panel.video.poster}
                    alt={panel.video.alt}
                    width={panel.video.width}
                    height={panel.video.height}
                  />
                ) : null}
                {panel.image ? (
                  <Image
                    src={panel.image.src}
                    alt={panel.image.alt}
                    width={panel.image.width}
                    height={panel.image.height}
                    sizes={panel.image.sizes ?? "100vw"}
                    quality={90}
                  />
                ) : null}
              </div>
              <figcaption className="cs-panel__caption">
                <p className="cs-panel__label">{panel.label}</p>
                <p className="cs-panel__description">{panel.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      );

    case "points":
      return (
        <>
          {block.heading ? (
            <h3 className="cs-body cs-body--strong cs-subheading">
              {block.heading}
            </h3>
          ) : null}
          <ul className="cs-points">
            {block.items.map((point) => (
              <li className="cs-points__item" key={point}>
                {point}
              </li>
            ))}
          </ul>
        </>
      );
  }
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  const study = project.caseStudy;

  if (!study) {
    throw new Error(`Project ${slug} has no case study content`);
  }

  const nextProject = getNextCaseStudy(slug);

  const toc = study.sections.map((section) => ({
    id: section.id,
    label: section.label,
  }));

  const hero = study.hero;

  return (
    <>
      <ScrollMotion />
      <main className={`case-study case-study--${slug}`}>
        <section className="cs-hero" aria-label={project.client}>
          <div className="site-container cs-hero__frame">
            {"parts" in hero ? (
              <div
                className="cs-hero__media cs-hero__media--dsai"
                role="img"
                aria-label={hero.alt}
              >
                <div className="cs-hero__collage" aria-hidden="true">
                  {hero.parts.map((part) => (
                    <span
                      className={`cs-hero__part cs-hero__part--${part.slot}`}
                      key={part.slot}
                    >
                      <Image
                        src={part.src}
                        alt=""
                        width={part.width}
                        height={part.height}
                        sizes={part.sizes}
                        quality={90}
                        priority
                      />
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="cs-hero__media">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.width}
                  height={hero.height}
                  sizes={hero.sizes ?? "100vw"}
                  quality={90}
                  priority
                />
              </div>
            )}
          </div>
        </section>

        <article className="cs-article">
          <CaseStudyMobileToc items={toc} />
          <div className="site-container cs-layout">
            <CaseStudyToc items={toc} />

            <div className="cs-content">
              <header className="cs-intro">
                <p className="cs-eyebrow">{study.eyebrow}</p>
                <h1 className="cs-title">{study.title}</h1>
                <p className="cs-summary">{study.summary}</p>

                <dl className="cs-meta">
                  {study.meta.map((item) => (
                    <div className="cs-meta__item" key={item.label}>
                      <dt className="cs-meta__label">{item.label}</dt>
                      <dd>
                        {item.values.map((value) => {
                          const entry =
                            typeof value === "string"
                              ? { text: value }
                              : value;

                          if (item.label === "Team") {
                            return (
                              <TeamMember
                                key={entry.text}
                                name={entry.text}
                                role={"role" in entry ? entry.role : undefined}
                              />
                            );
                          }

                          return <span key={entry.text}>{entry.text}</span>;
                        })}
                      </dd>
                    </div>
                  ))}
                </dl>

                {study.stat ? (
                  <div className="cs-stat">
                    <p className="cs-stat__label">{study.stat.label}</p>
                    <p className="cs-stat__value">{study.stat.value}</p>
                    <p className="cs-stat__caption">{study.stat.caption}</p>
                  </div>
                ) : null}
              </header>

              {study.intro?.map((block, index) => (
                <Block block={block} key={index} />
              ))}

              {study.sections.map((section) => (
                <section
                  className={`cs-section${section.variant ? ` cs-${section.variant}` : ""}`}
                  id={section.id}
                  key={section.id}
                  aria-labelledby={`${section.id}-title`}
                >
                  {section.labelHidden ? null : (
                    <p className="cs-section__label">{section.label}</p>
                  )}
                  <h2
                    className={
                      section.headingVariant === "sr"
                        ? "cs-heading cs-sr-only"
                        : `cs-heading${section.headingVariant ? ` cs-heading--${section.headingVariant}` : ""}`
                    }
                    id={`${section.id}-title`}
                  >
                    {section.heading}
                  </h2>

                  {section.blocks.map((block, index) => (
                    <Block block={block} key={index} />
                  ))}
                </section>
              ))}
            </div>
          </div>
        </article>

        <CaseStudyNext next={nextProject} />
      </main>
      <SiteFooter />
    </>
  );
}