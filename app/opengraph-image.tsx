import { createOgImage, ogImageSize, ogImageType } from "@/lib/og-image";
import { profile } from "@/content/profile";

export const size = ogImageSize;
export const contentType = ogImageType;
export const alt = `${profile.name}, ${profile.role}`;

export default function Image() {
  return createOgImage({ label: "Portfolio", title: profile.name });
}
