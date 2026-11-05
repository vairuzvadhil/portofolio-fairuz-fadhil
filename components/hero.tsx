import Image from "next/image";
import { site } from "./site-config";

type HeroPhoto = {
  className: string;
  src: string;
  width: number;
  height: number;
  sizes: string;
};

/* Scattered collage, measured from the mockup (small + large mix). */
const heroPhotos: HeroPhoto[] = [
  {
    className: "hero-photo--a",
    src: "/asset/rectangle-30.png",
    width: 728,
    height: 472,
    sizes: "(max-width: 767px) 34vw, 184px",
  },
  {
    className: "hero-photo--b",
    src: "/asset/rectangle-33.png",
    width: 320,
    height: 372,
    sizes: "(max-width: 767px) 16vw, 80px",
  },
  {
    className: "hero-photo--c",
    src: "/asset/rectangle-32.png",
    width: 320,
    height: 372,
    sizes: "(max-width: 767px) 16vw, 80px",
  },
  {
    className: "hero-photo--d",
    src: "/asset/rectangle-31.png",
    width: 728,
    height: 988,
    sizes: "(max-width: 767px) 30vw, 181px",
  },
];

export function Hero() {
  return (
    <section
      className="hero theme-dark"
      aria-labelledby="hero-title"
    >
      <div className="hero-canvas">
        <div className="hero-text">
          <p className="hero-eyebrow t-eyebrow">{site.name}</p>
          <h1 className="hero-headline" id="hero-title">
            Designing products with curiosity.
            <br />
            Building solutions with empathy.
          </h1>
        </div>
        <div className="hero-collage" aria-hidden="true">
          {heroPhotos.map((photo) => (
            <div
              key={photo.className}
              className={`hero-photo ${photo.className}`}
            >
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
    </section>
  );
}
