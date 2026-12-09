import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ScrollMotion } from "@/components/scroll-motion";
import { aboutContent } from "@/components/about-content";
import { site } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import { experience } from "@/components/experience-data";
import "./about.css";

export const metadata = {
  title: `About — ${site.name}`,
  description: `${site.name} is a ${site.role.toLowerCase()} based in ${site.location}. Biography and work experience.`,
};

export default function AboutPage() {
  return (
    <>
      <ScrollMotion />
      <main className="about-page">
        <div className="about-container">
          <section className="about-intro">
            <div className="about-intro__side">
              <div className="about-intro__portrait">
                <Image
                  src={aboutContent.portrait.src}
                  alt={aboutContent.portrait.alt}
                  fill
                  sizes={aboutContent.portrait.sizes}
                  priority
                />
              </div>
              <Link className="btn-pill about-intro__cv" href={aboutContent.cvCta.href}>
                {aboutContent.cvCta.label}
              </Link>
            </div>

            <div className="about-intro__copy">
              <h1 className="about-intro__heading">{aboutContent.heading}</h1>
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p className="about-intro__body" key={index}>
                  {paragraph.map((run, runIndex) => (
                    <Fragment key={runIndex}>
                      {run.strong ? <strong>{run.text}</strong> : run.text}
                    </Fragment>
                  ))}
                </p>
              ))}
            </div>
          </section>

          <section
            className="about-experience"
            aria-labelledby="experience-title"
          >
            <h2 className="about-experience__title" id="experience-title">
              {aboutContent.experienceTitle}
            </h2>
            <ul className="exp-list">
              {experience.map((item) => (
                <li className="exp-item" key={`${item.company}-${item.role}`}>
                  <div className="exp-item__text">
                    <p className="exp-item__company">{item.company}</p>
                    <p className="exp-item__role">{item.role}</p>
                  </div>
                  {item.current ? (
                    <p className="exp-item__now">Now</p>
                  ) : (
                    <p className="exp-item__year">{item.when}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
