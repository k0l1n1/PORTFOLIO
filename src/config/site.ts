import type { NavItem, NavSectionId, SocialLink } from "@/types/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

/**
 * Public Formspree form ID. It is sent to the browser with every form request,
 * so it is not a secret. Override it with NEXT_PUBLIC_FORMSPREE_FORM_ID.
 */
const formspreeFormId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim() || "mvzwnpow";

export const siteConfig = {
  name: "Kolin Biju Kulangara",
  title: "Kolin Biju Kulangara — Developer / AI Enthusiast / Creative Technologist",
  description:
    "Portfolio of Kolin Biju Kulangara — developer, AI enthusiast and creative technologist. Projects, skills, hackathon achievements and contact.",
  ogDescription:
    "Cinematic portfolio of Kolin Biju Kulangara: AI, software development and creative technology.",
  themeColor: "#080808",
  locale: "en",
  url: siteUrl ? new URL(siteUrl) : null,
  email: "kolinbijukulangara@gmail.com",
  githubProfileUrl: "https://github.com/k0l1n1",
  roles: ["DEVELOPER", "AI ENTHUSIAST", "CREATIVE TECHNOLOGIST"],
  heroDescription:
    "Developer and AI enthusiast from Palai, Kerala, building useful, innovative products with clean code and a strong eye for design.",
  footerTagline: "DEVELOPER / AI ENTHUSIAST / CREATIVE TECHNOLOGIST",
  formspreeEndpoint: `https://formspree.io/f/${formspreeFormId}`,
  form: {
    nameMaxLength: 100,
    messageMaxLength: 4000,
  },
} as const;

export const navItems: readonly NavItem[] = [
  { id: "about", num: "01", label: "ABOUT" },
  { id: "projects", num: "02", label: "PROJECTS" },
  { id: "skills", num: "03", label: "SKILLS" },
  { id: "experience", num: "04", label: "EXPERIENCE" },
  { id: "achievements", num: "05", label: "ACHIEVEMENTS" },
  { id: "contact", num: "06", label: "CONTACT" },
];

export const navItemById = Object.fromEntries(navItems.map((item) => [item.id, item])) as Record<
  NavSectionId,
  NavItem
>;

export const socialLinks: readonly SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/k0l1n1",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kolin-biju-kulangara-6b126535b/",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/_k01in_/",
  },
  {
    platform: "x",
    label: "X",
    href: "https://x.com/KolinBiju",
  },
];

export const mailtoHref = `mailto:${siteConfig.email}`;
