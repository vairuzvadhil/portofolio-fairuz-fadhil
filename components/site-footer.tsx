import Link from "next/link";
import { site } from "./site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <nav className="footer-col" aria-label="Footer">
          <p className="footer-heading text-label">(Navigation)</p>
          <ul className="footer-nav">
            {site.navigation.footer.map((item, index) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className="footer-nav__num">({index + 1})</span>{" "}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-col">
          <p className="footer-heading text-label">(Detail)</p>
          <p className="footer-lead">
            Open to collaborations, new opportunities, and meaningful
            conversations. Let&rsquo;s get in touch.
          </p>
          <a className="footer-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="footer-location">Based in {site.location}</p>
        </div>
        <div className="footer-col">
          <p className="footer-heading text-label">(Social)</p>
          <ul className="footer-social">
            {site.social.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
