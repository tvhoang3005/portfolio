import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";

// Downloaded at build time and served from this site.
const heading = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

export const fontVariables = `${heading.variable} ${text.variable}`;
