import { createOgImage, ogImageSize, ogImageType } from "@/lib/og-image";
import { siteName } from "@/lib/site";

export const size = ogImageSize;
export const contentType = ogImageType;
export const alt = `Projects by ${siteName}`;

export default function Image() {
  return createOgImage({ label: "Side projects", title: "Projects" });
}
