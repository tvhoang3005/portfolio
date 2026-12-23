# portfolio

Personal portfolio website: case studies and CV. Next.js, TypeScript, Tailwind, deployed on Vercel

## Development

Requires Node.js 24.15 or later in the 24.x line (`.nvmrc`).

```bash
npm ci
npm run dev
```

| Command              | What it does                                          |
| -------------------- | ----------------------------------------------------- |
| `npm run lint`       | ESLint, warnings fail                                 |
| `npm run typecheck`  | Generate route types, then run `tsc`                  |
| `npm test`           | Vitest and React Testing Library                      |
| `npm run format`     | Format with Prettier                                  |
| `npm run build`      | Production build                                      |
| `npm run test:e2e`   | axe and reduced-motion tests in Chrome, after a build |
| `npm run lighthouse` | Lighthouse budgets, after a build                     |

CI runs all of these on every pull request, with `format:check` instead of `format`.

## Structure

- `app/`: routes and layouts
- `components/`: React components
- `content/`: case studies and other written content
- `lib/`: shared helpers
- `public/`: static files

## Layout and colour

- Wrap page content in `Container`, which sets the maximum width and side padding. Coloured bands go outside it, so they fill the screen.
- There are three themes: light, reader and dark. Light and dark follow the system until the visitor chooses. A new colour needs a `light-dark()` value and a reader value, both in `app/globals.css`.
- Text on a tint or a band needs `text-foreground` or `text-foreground-soft`. `text-muted` has too little contrast there.
- Each job in `content/profile.ts` has a `tone`, its colour in the career calendar.
- The home page shows each case study's `overview` from its frontmatter. `steps` is optional and shows under the title on the case study's page.

## Motion

Durations, easings, keyframes and the stagger step are tokens in `app/globals.css`.

- Use CSS and browser APIs, not an animation library. Scripts are limited to 160 KB, and Next.js and React use about 145 KB of it.
- Animate only `transform` and `opacity`, plus `clip-path` for view transitions. Hover, focus and press transitions may also change colours and `background-size`. Anything else can shift the layout.
- Use tokens for timing. ESLint rejects raw values such as `duration-150`, `"200ms"` or `{ duration: 200 }`.
- Keep components as Server Components unless the effect needs the browser.
- Don't fade text with a scroll-driven animation. It stops when the visitor stops scrolling, which leaves the text faded.
- Don't handle `prefers-reduced-motion` in components. `app/globals.css` turns off animations and transitions for elements, `::before` and `::after`, and view transitions. If you call `startViewTransition` yourself, check the setting first and skip it, as `components/layout/theme-toggle.tsx` does.

| Class                                                    | Use                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `animate-fade-up`, `animate-fade-in`, `animate-scale-in` | Entrance animations                                                                                    |
| `stagger`                                                | On the parent: starts each child 70 ms after the previous one. From the eighth on, they start together |
| `reveal`                                                 | Slides content up as it scrolls into view                                                              |
| `link-underline`                                         | Draws a thicker underline on hover and keyboard focus                                                  |
| `spotlight`                                              | Lights up the border at `--x` and `--y`, which the component sets from the mouse                       |
| `duration-fast`, `duration-base`, `duration-slow`        | 150, 250 and 400 ms, with a `transition-*` class                                                       |
| `ease-out`, `ease-in-out`, `ease-spring`                 | Easing, with a `transition-*` class                                                                    |

`reveal` follows the scroll position, so durations and `stagger` don't affect it. Browsers without scroll-driven animations show the final state.

```tsx
<ul className="stagger">
  <li className="animate-fade-up">First</li>
  <li className="animate-fade-up">Second</li>
</ul>
```

Pages cross-fade when the visitor follows a link or uses Back and Forward:

- Wrap the content of every new `page.tsx` in `PageTransition`, or that page appears without a fade.
- To move an element from one page to the next, wrap it in React's `<ViewTransition>` with the same `name` on both pages, `share="auto"` and `default="none"`, as `CaseStudyTitle` does.
- Don't set `view-transition-name` in CSS. It would also apply to view transitions that aren't navigations.
- React doesn't animate Back and Forward by default. `components/layout/history-transitions.tsx` works around that, so check it when upgrading Next.js or React.

To add an animation:

1. Add its `@keyframes` and an `--animate-<name>` token next to the others in `app/globals.css`, using the duration and easing tokens.
2. Use it as `animate-<name>`.
3. Add a sample with that class to `e2e/reduced-motion.spec.ts` and to the results it expects, then run `npm run build && npm run test:e2e`. The tests check every element on every page, with and without reduced motion.
