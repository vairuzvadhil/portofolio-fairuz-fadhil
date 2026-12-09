import Image from "next/image";
import Link from "next/link";
import { notFoundContent } from "@/components/not-found-content";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/components/site-config";
import "./not-found.css";

export const metadata = {
  title: `Page not found — ${site.name}`,
  description: notFoundContent.body,
};

export default function NotFound() {
  const { mark, title, body, actions } = notFoundContent;

  return (
    <>
      <main className="not-found-page">
        <div className="not-found">
          <Image
            className="not-found__mark"
            src={mark.src}
            alt={mark.alt}
            width={mark.width}
            height={mark.height}
            sizes={`${mark.width}px`}
            priority
          />
          <div className="not-found__copy">
            <h1 className="not-found__title">{title}</h1>
            <p className="not-found__body text-body">{body}</p>
          </div>
          {/* Source order is the desktop row and the phone column: the
              secondary Home link sits above the primary CTA once stacked. */}
          <div className="not-found__actions">
            <Link
              className="btn-pill not-found__action"
              href={actions.home.href}
            >
              {actions.home.label}
            </Link>
            <Link
              className="btn-pill not-found__action not-found__action--primary"
              href={actions.cta.href}
            >
              {actions.cta.label}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}