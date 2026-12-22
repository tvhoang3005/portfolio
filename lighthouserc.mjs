import { pages } from "./e2e/pages.mjs";

const port = 3100;
const median = { aggregationMethod: "median" };

export const ci = {
  collect: {
    startServerCommand: `npm run start -- --port ${port}`,
    startServerReadyPattern: "Ready",
    url: pages.map((path) => `http://localhost:${port}${path}`),
    numberOfRuns: 3,
  },
  assert: {
    assertions: {
      "categories:performance": ["error", { minScore: 0.95, ...median }],
      "categories:accessibility": ["error", { minScore: 1, ...median }],
      "categories:best-practices": ["error", { minScore: 0.95, ...median }],
      "categories:seo": ["error", { minScore: 1, ...median }],
      "cumulative-layout-shift": [
        "error",
        { maxNumericValue: 0.01, ...median },
      ],
      // Next.js and React are about 145 KB of this.
      "resource-summary:script:size": [
        "error",
        { maxNumericValue: 160 * 1024, ...median },
      ],
    },
  },
};
