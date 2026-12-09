import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { homeContent } from "./home-content";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="hero theme-dark" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-canvas">
          <div className="hero-text">
            <p className="hero-eyebrow text-eyebrow">{hero.eyebrow}</p>
            <h1 className="hero-headline" id="hero-title">
              {hero.headlineLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </h1>
            <Link className="hero-cta" href={hero.cta.href}>
              {hero.cta.label}
            </Link>
          </div>
          <div className="hero-collage" aria-hidden="true">
            {hero.photos.map((photo) => (
              <div
                key={photo.id}
                className={`hero-photo hero-photo--${photo.id}`}
                data-hero-plate={photo.id}
              >
                {photo.index ? (
                  <span className="hero-photo__index">{photo.index}</span>
                ) : null}
                <div className="hero-photo__media">
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes={photo.sizes}
                    quality={90}
                    priority
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-fade" aria-hidden="true" />
      </div>
    </section>
  );
}