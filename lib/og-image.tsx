import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteName, siteUrl } from "@/lib/site";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageType = "image/png";

// The dark theme's values from app/globals.css, which this renderer can't read.
const colors = {
  background: "#211e1a",
  foreground: "#efe6d6",
  muted: "#a3998b",
  accent: "#ff8a5b",
};

type OgImageProps = {
  /** Short text above the title. */
  label: string;
  title: string;
};

export function createOgImage({ label, title }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: colors.background,
        color: colors.foreground,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 32, color: colors.accent }}>{label}</div>
        <div
          style={{
            fontSize: title.length > 40 ? 68 : 92,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 30,
          color: colors.muted,
        }}
      >
        <div>{`${siteName} · ${profile.role}`}</div>
        <div>{new URL(siteUrl).host}</div>
      </div>
    </div>,
    ogImageSize,
  );
}
