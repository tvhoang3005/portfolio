import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

// Matches w-[13px], w-(--x) and [color:red], but not variants such as aria-[current=page]:underline.
const arbitraryValue = String.raw`/(^|[\s:-])\[[^\]]*\](?!:)|-\([^)]*\)(?!:)/`;

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["app/**/*.tsx", "components/**/*.tsx"],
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
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "next-env.d.ts",
    ".claude/**",
  ]),
]);
