export type NavItem = {
  label: string;
  href: string;
  inFooter?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
};

const email = "fairuz1234fadhil@gmail.com";

const primaryNav: NavItem[] = [
  { label: "Home", href: "/", inFooter: true },
  { label: "Work", href: "/works", inFooter: true },
  { label: "About", href: "/about", inFooter: true },
  { label: "Contact", href: `mailto:${email}` },
];

const social: SocialLink[] = [
  { label: "Threads", href: "https://www.threads.com/@frzfdhl" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fairuzfadhil" },
];

export const site = {
  url: "https://www.fairuzfadhil.com",
  name: "Fairuz Fadhil",
  role: "Product Designer",
  description:
    "I'm Fairuz, a product designer who believes meaningful product begin with curiosity, from nothing into something with design + code.",
  email,
  location: "Tangerang & Jakarta",
  copyright: "©2026 Fairuz Fadhil",
  social,
  analytics: {
    googleTagId: "G-9BBPT3RN2N",
  },
  navigation: {
    primary: primaryNav,
    footer: primaryNav.filter((item) => item.inFooter),
  },
};
