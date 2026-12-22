import { profile } from "@/content/profile";

export const siteName = profile.name;

export const homeTitle = `${siteName} – ${profile.role}`;

/** The public address. Canonical links, the sitemap and sharing images use it. */
export const siteUrl = "https://jordantruong.vercel.app";

export const footerLinks = [
  { href: "https://github.com/tvhoang3005", label: "GitHub" },
  {
    href: "https://linkedin.com/in/hoang-truong-349128204",
    label: "LinkedIn",
  },
  { href: "mailto:tvhoang3005@gmail.com", label: "Email" },
];
