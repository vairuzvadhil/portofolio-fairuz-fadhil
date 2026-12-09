import Image from "next/image";
import Link from "next/link";
import { homeContent } from "./home-content";
import { site } from "./site-config";

export function AboutSection() {
  const { about } = homeContent;

  return (
    <section className="about">
      <div className="about-grid">
        <div>
          <div className="about-portrait">
            <Image
              src={about.portrait.src}
              alt={`${site.name} having coffee at a cafe`}
              fill
              sizes={about.portrait.sizes}
            />
          </div>
          <Link className="btn-pill about-cta" href={about.cta.href}>
            {about.cta.label}
          </Link>
        </div>
        <div className="about-text">
          <p className="about-lead">{about.lead}</p>
          <p className="about-body">{about.body}</p>
        </div>
      </div>
    </section>
  );
}
