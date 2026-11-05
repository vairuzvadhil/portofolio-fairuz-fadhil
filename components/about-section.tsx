import Image from "next/image";
import Link from "next/link";
import { site } from "./site-config";

export function AboutSection() {
  return (
    <section className="about">
      <div className="site-container about-grid">
        <div className="about-photo-col">
          <div className="about-portrait">
            <Image
              src="/asset/selfie.jpg"
              alt={`${site.name} having coffee at a cafe`}
              fill
              sizes="180px"
            />
          </div>
          <Link className="btn-pill about-cta" href="/about">
            More About Me
          </Link>
        </div>
        <div className="about-text">
          <p className="about-lead">
            Product Designer who believes meaningful products begin with
            curiosity—before searching for answers in the data.
          </p>
          <p className="about-body">
            With 2 years of experience across B2B SaaS, eCommerce, and
            content-driven products. Currently designing enterprise products at
            Metra-Net (Telkom Group). Previously contributed to building
            AI-ready Design Systems at Hukomonline.
          </p>
        </div>
      </div>
    </section>
  );
}
