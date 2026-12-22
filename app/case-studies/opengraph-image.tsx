import { createOgImage, ogImageSize, ogImageType } from "@/lib/og-image";
import { siteName } from "@/lib/site";

export const size = ogImageSize;
export const contentType = ogImageType;
export const alt = `Case studies by ${siteName}`;

export default function Image() {
  return createOgImage({
    label: "Frontend engineering",
    title: "Case studies",
  });
}
