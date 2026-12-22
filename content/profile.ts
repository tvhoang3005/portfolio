/** Year and month, such as "2024-06". */
type YearMonth = `${number}-${number}`;

export type Job = {
  company: string;
  role: string;
  start: YearMonth;
  /** Leave out for the current job. */
  end?: YearMonth;
  highlights: string[];
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  source: string;
};

export const profile = {
  name: "Hoang Truong",
  role: "Senior Frontend Engineer",
  location: "Ho Chi Minh City, Vietnam",
  summary:
    "I build large production web and mobile apps in TypeScript and React, and own features from requirements to release.",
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
    start: "2024-06",
    highlights: [
      "Own the Partnerships domain of an Australian online marketplace, across the React/Remix web platform, the React Native app and internal admin tools.",
      "Lead platform modernization: Node.js and Yarn upgrades, and the feature-flag migration from LaunchDarkly to GrowthBook.",
      "Build and maintain end-to-end tests with Cypress and Maestro that protect critical user flows.",
    ],
  },
  {
    company: "Persol Tech Studio",
    role: "Senior Frontend Developer",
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
    start: "2019-01",
    end: "2022-10",
    highlights: [
      "Defined the frontend architecture, coding conventions and build setup for all frontend projects.",
      "Built a real-time website builder on GraphQL subscriptions.",
      "Architected a single sign-on system shared across several platforms.",
    ],
  },
];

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

export const featuredProjects: Project[] = [
  {
    name: "claude-marketplace",
    summary:
      "Claude Code plugins for software engineering: a Plan → Build → Ship pipeline with user checkpoints, review subagents and a git-safety hook.",
    stack: ["JavaScript", "Claude Code"],
    source: "https://github.com/tvhoang3005/claude-marketplace",
  },
  {
    name: "Audiora",
    summary:
      "Front end for a music-streaming app, with a persistent player, a play queue and charts.",
    stack: ["React", "Redux Toolkit", "React Router", "Vite"],
    source: "https://github.com/tvhoang3005/Audio",
  },
  {
    name: "Draggable List",
    summary:
      "Drag-to-reorder list that never re-renders React while dragging, based on the classic react-spring demo.",
    stack: ["React", "TypeScript", "react-spring"],
    source: "https://github.com/tvhoang3005/Draggable-List",
  },
  {
    name: "Notch Tab Bar",
    summary:
      "Animated bottom navigation where the notch slides to the selected tab.",
    stack: ["React", "TypeScript", "Vite"],
    source: "https://github.com/tvhoang3005/Nifty-Montalcini",
  },
];
