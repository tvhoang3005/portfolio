import type { Period } from "@/lib/period";

export type Achievement = {
  name: string;
  /** How much of the work was mine. */
  part: string;
  /** Why it mattered to the company or its users. */
  why?: string;
  result: string;
};

export type Job = Period & {
  company: string;
  role: string;
  /** Its colour in the calendar and behind its text. */
  tone: "terracotta" | "blue" | "amber";
  highlights: string[];
  achievements: Achievement[];
};

export const profile = {
  name: "Hoang Truong",
  alias: "Jordan",
  role: "Senior Frontend Engineer",
  location: "Ho Chi Minh City, Vietnam",
  summary:
    "I keep high-traffic React and React Native codebases shippable by retiring legacy stacks, hardening SLOs, and owning product slices from spec to rollout.",
  cv: "/Hoang_Truong_Van_Senior_Frontend_Engineer_CV.pdf",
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
      "Migrated the Partnerships pages from React to Remix in two sprints, and helped build a Claude skill that let AI agents do the repetitive work.",
      "Build and maintain end-to-end tests with Cypress and Maestro that protect critical user flows.",
      "Ran A/B tests with GrowthBook on several features, including the application form and partner job posting, to improve UX and UI based on user data.",
    ],
    achievements: [
      {
        name: "Perks",
        part: "Led it from investigation to implementation, integrating Braze banners and content cards into the Remix web app and the React Native app to show partner offers.",
        result:
          "Helped the Partnerships domain beat its 2026 commercial target.",
      },
      {
        name: "$500 Perk Bonus",
        part: "Delivered 20 of the epic's 34 tickets, across web, admin and API.",
        result:
          "Tradies claim the bonus online, and operations review the claims in one queue.",
      },
      {
        name: "Design.com logo widget",
        part: "Built the widget in the business app.",
        result: "25.5% click-through, the best of any partner touchpoint.",
      },
      {
        name: "Retiring the legacy platform",
        part: "Moved three enrolment pages and the ID verification page to the current stack.",
        why: "Nobody could switch the old platform off while a flow still ran on it.",
        result: "About 25,000 lines removed.",
      },
      {
        name: "ID Verification",
        part: "Built the new frontend flow after moving to a new team.",
        result: "Shipped within two months, in a domain that was new to me.",
      },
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
    achievements: [
      {
        name: "Miraiz",
        part: "Built the news site that supports the recruitment site with my team, on microCMS.",
        why: "It was the company's first development project, and helped it win later ones: hipro, doda, HR Spanner and PCA.",
        result: "Lighthouse score raised from 75 to 90+.",
      },
      {
        name: "hipro",
        part: "Investigated and applied the performance and security work myself.",
        result:
          "Smaller images and fonts for faster pages, and a Content Security Policy.",
      },
      {
        name: "Parsing",
        part: "Planned the work and wrote the frontend.",
        why: "It let candidates practise for their interviews.",
        result: "Delivered in two sprints, earlier than expected.",
      },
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
      "Led a two-person frontend sub-team: estimated the roadmap, split the work, and trained and mentored junior developers.",
      "Built a real-time website builder on GraphQL subscriptions.",
    ],
    achievements: [
      {
        name: "Single sign-on",
        part: "Researched it, presented it to the frontend and backend teams, and built the frontend.",
        why: "Every platform in the company's system signs in through it.",
        result: "Delivered in one sprint.",
      },
      {
        name: "CV builder",
        part: "Built it on my own.",
        result: "Delivered in about a week.",
      },
      {
        name: "Classroom dashboard",
        part: "One of two frontend developers.",
        result: "Delivered in one sprint.",
      },
      {
        name: "D3 charts",
        part: "Built interactive bar and pie charts with D3 for the test marking page.",
        result: "The bar chart was reused in the testing app.",
      },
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
      "Expo",
      "Node.js",
    ],
  },
  {
    area: "State & data",
    items: ["Redux", "React Query", "SWR", "Jotai", "REST", "GraphQL"],
  },
  {
    area: "UI",
    items: [
      "Ant Design",
      "MUI",
      "Tailwind CSS",
      "styled-components",
      "Sass",
      "D3",
      "Storybook",
      "Accessibility (WCAG)",
    ],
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
      "A/B testing (GrowthBook)",
    ],
  },
];
