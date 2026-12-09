import { site } from "./site-config";

/**
 * 404 copy. Lives outside JSX so the frame's strings are edited in one place —
 * Figma node 1467:393, frame `404`.
 *
 * The email CTA derives from `site.email` rather than repeating the address.
 */
export const notFoundContent = {
  mark: {
    src: "/asset/Logo404.png",
    alt: "",
    width: 403,
    height: 230,
  },
  title: "Looks like curiosity took us somewhere else.",
  body: "The page you're looking for doesn't seem to exist. But there's always something new to explore.",
  actions: {
    home: { label: "Go back home", href: "/" },
    cta: { label: "Let's talk via email", href: `mailto:${site.email}` },
  },
} as const;
