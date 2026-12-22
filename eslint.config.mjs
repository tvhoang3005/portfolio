import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

// Matches w-[13px], w-(--x), bg-accent/[0.4] and [color:red], but not variants such as
// aria-[current=page]:underline or route paths such as /posts/[slug]. \x2f is a slash,
// which ESLint selectors can't contain.
const arbitraryValue = String.raw`/(^|[\s:!-])\[[^\]]*\](?!:)|\x2f\[[^\]]*[\d(]|[-\x2f]\([^)]*--[^)]*\)(?!:)/`;

// Matches duration-150, hover:delay-75, 200ms, 0.2s and 2s, but not 1990s.
const rawDuration = String.raw`/(^|[\s:!])(duration|delay)-\d|\dms\b|\.\d+s\b|(^|[\s:,])\d{1,2}s\b/`;

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["{app,components,lib}/**/*.{ts,tsx}"],
    // The image renderer can't read Tailwind tokens.
    ignores: ["**/*.test.{ts,tsx}", "lib/og-image.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='style']",
          message: "Use token classes instead of inline styles.",
        },
        {
          selector: `:matches(Literal[value=${arbitraryValue}], TemplateElement[value.raw=${arbitraryValue}])`,
          message:
            "Use a token from app/globals.css instead of an arbitrary value.",
        },
        {
          selector: `:matches(Literal[value=${rawDuration}], TemplateElement[value.raw=${rawDuration}], Property[key.name=/^(duration|delay)$/] > Literal[raw=/^[\\d.]/])`,
          message:
            "Use a duration token from app/globals.css, such as duration-fast.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "test-results/**",
    ".lighthouseci/**",
    "next-env.d.ts",
    ".claude/**",
  ]),
]);
