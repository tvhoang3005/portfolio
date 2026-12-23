import type { Period } from "@/lib/period";

export type Job = Period & {
  company: string;
  role: string;
  /** Its colour in the calendar and behind its text. */
  tone: "terracotta" | "blue" | "amber";
  highlights: string[];
};

export const profile = {
  name: "Hoang Truong",
  alias: "Jordan",
  role: "Senior Frontend Engineer",
  location: "Ho Chi Minh City, Vietnam",
  summary:
    "I keep high-traffic React and React Native codebases shippable by retiring legacy stacks, hardening SLOs, and owning product slices from spec to rollout.",
  cv: "/hoang-truong-cv.pdf",
};

export const about = [
  "I have worked on production applications since 2019: on the web with Next.js and Remix, and on mobile with React Native. I lead platform upgrades on live codebases and set the quality bar through end-to-end testing and code reviews.",
  "Since 2024 I have worked daily with product and engineering teams in Australia, across time zones. I mentor engineers and care about the things that compound: performance budgets, test coverage and clean upgrade paths.",
];

export const jobs: Job[] = [
  {
    company: "hipages Group",
    role: "Senior Frontend Developer",
    tone: "terracotta",
    start: "2024-06",
    highlights: [
      "Own the Partnerships domain of an Australian online marketplace, across the React/Remix web platform, the React Native app and internal admin tools.",
      "Migrated the Partnerships React app to the Remix framework, from evaluating solutions and planning through to testing and deployment.",
      "Led Perks from investigation to implementation, integrating Braze banners and content cards into the Remix web app and the React Native app to show partner offers.",
      "Build and maintain end-to-end tests with Cypress and Maestro that protect critical user flows.",
    ],
  },
  {
    company: "Persol Tech Studio",
    role: "Senior Frontend Developer",
    tone: "blue",
    start: "2022-10",
    end: "2024-06",
    highlights: [
      "Led the upgrade from Next.js 12 to 13.",
      "Improved performance and SEO across several projects, raising Lighthouse performance scores to 90+ on key pages.",
      "Set up and led the code-review process.",
    ],
  },
  {
    company: "WeAI Education & Technology",
    role: "Frontend Developer",
    tone: "amber",
    start: "2019-01",
    end: "2022-10",
    highlights: [
      "Defined the frontend architecture, coding conventions and build setup for all frontend projects.",
      "Built a real-time website builder on GraphQL subscriptions.",
      "Built a CV builder on my own, and helped build a classroom dashboard.",
      "Architected a single sign-on system shared across several platforms.",
    ],
  },
];

/** The skills used most, which stand out in the Skills section. */
export const mainSkills = new Set([
  "TypeScript",
  "React",
  "Next.js",
  "Remix",
  "React Native",
  "GraphQL",
]);

export const skills = [
  {
    area: "Core",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Remix",
      "React Native",
      "Node.js",
    ],
  },
  {
    area: "State & data",
    items: ["Redux", "React Query", "SWR", "Jotai", "REST", "GraphQL"],
  },
  {
    area: "Testing",
    items: [
      "Vitest",
      "React Testing Library",
      "Cypress",
      "Playwright",
      "Maestro",
    ],
  },
  {
    area: "Delivery",
    items: [
      "GitHub Actions",
      "Vite",
      "Webpack",
      "SonarQube",
      "LaunchDarkly",
      "GrowthBook",
    ],
  },
  { area: "AI-assisted", items: ["Claude Code", "GitHub Copilot"] },
];
