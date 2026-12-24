import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep links to the old PDF names working.
  redirects: async () => [
    {
      source: "/hoang-truong-cv.pdf",
      destination: "/Hoang_Truong_Van_Senior_Frontend_Engineer_CV.pdf",
      permanent: true,
    },
    {
      source: "/hoang-truong-cover-letter.pdf",
      destination:
        "/Hoang_Truong_Van_Senior_Frontend_Engineer_Cover_Letter.pdf",
      permanent: true,
    },
  ],
};

export default nextConfig;
