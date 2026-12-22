export type Project = {
  name: string;
  summary: string;
  /** What is technically interesting about it. */
  note: string;
  stack: string[];
  source: string;
  /** Leave out until a demo is deployed. */
  demo?: string;
  /** A 1200x750 image in public/. */
  preview: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    name: "claude-marketplace",
    summary:
      "Claude Code plugins for software engineering: a Plan → Build → Ship pipeline with user checkpoints, review subagents and a git-safety hook.",
    note: "The hook checks each shell command before Claude runs it, and blocks common Git commands that can lose work, such as a hard reset.",
    stack: ["JavaScript", "Claude Code"],
    source: "https://github.com/tvhoang3005/claude-marketplace",
    preview: {
      src: "/projects/claude-marketplace.png",
      alt: "The two commands that add the marketplace and install its dev plugin",
    },
  },
  {
    name: "Audiora",
    summary:
      "Front end for a music-streaming app, with a persistent player, a play queue and charts.",
    note: "The player sits outside the routes, so it stays mounted and keeps playing as you browse. Redux holds the play state and keeps one audio element in sync.",
    stack: ["React", "Redux Toolkit", "React Router", "Vite"],
    source: "https://github.com/tvhoang3005/Audio",
    preview: {
      src: "/projects/audiora.png",
      alt: "Audiora home page with a track list, a chart and the player docked at the bottom",
    },
  },
  {
    name: "Draggable List",
    summary:
      "Drag-to-reorder list that never re-renders React while dragging, based on the classic react-spring demo.",
    note: "The row order lives in a ref, and springs write straight to the DOM. Dragging a row past three others causes no React renders.",
    stack: ["React", "TypeScript", "react-spring"],
    source: "https://github.com/tvhoang3005/Draggable-List",
    preview: {
      src: "/projects/draggable-list.png",
      alt: "A row lifted above a list of coloured rows while it is dragged",
    },
  },
  {
    name: "Notch Tab Bar",
    summary:
      "Animated bottom navigation where the notch slides to the selected tab.",
    note: "The bar is a single SVG path, redrawn as it animates. One spring value slides the notch sideways and another sets how deep it cuts.",
    stack: ["React", "TypeScript", "react-spring", "Vite"],
    source: "https://github.com/tvhoang3005/Nifty-Montalcini",
    preview: {
      src: "/projects/notch-tab-bar.png",
      alt: "White tab bar with the active icon raised out of a curved notch",
    },
  },
];
