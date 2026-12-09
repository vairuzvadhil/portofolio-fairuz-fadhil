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
  name: "Fairuz Fadhil",
  role: "Product Designer",
  description:
    "Product Designer who believes meaningful products begin with curiosity — before searching for answers in the data.",
  email,
  location: "Tangerang & Jakarta",
  copyright: "©2026 Fairuz Fadhil",
  social,
  navigation: {
    primary: primaryNav,
    footer: primaryNav.filter((item) => item.inFooter),
  },
};
