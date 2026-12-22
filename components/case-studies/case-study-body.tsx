import { evaluate } from "@mdx-js/mdx";
import rehypeShiki, { type RehypeShikiOptions } from "@shikijs/rehype";
import type { PhrasingContent, Root } from "mdast";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { mdxComponents } from "@/components/case-studies/mdx-components";

const SECTIONS = [
  "Context",
  "Problem",
  "Approach",
  "Trade-offs",
  "Result",
  "What I learned",
];

const highlighting: RehypeShikiOptions = {
  themes: { light: "github-light-default", dark: "github-dark-default" },
  defaultColor: "light-dark()",
  defaultLanguage: "text",
  fallbackLanguage: "text",
  // Load only the languages in use instead of all of them.
  lazy: true,
};

function plainText(nodes: PhrasingContent[]): string {
  return nodes
    .map((node) => {
      if ("value" in node) return node.value;
      return "children" in node ? plainText(node.children) : "";
    })
    .join("");
}

/** Remark plugin: every case study tells its story in the same sections. */
function requireSections() {
  return (tree: Root) => {
    const found = tree.children.flatMap((node) =>
      node.type === "heading" && node.depth <= 2
        ? [plainText(node.children)]
        : [],
    );

    if (found.join("\n") !== SECTIONS.join("\n")) {
      throw new Error(
        `Expected the sections ${SECTIONS.join(", ")} but found ${found.join(", ") || "none"}`,
      );
    }
  };
}

/** Remark plugin: these have no accessible design yet. */
function rejectUnsupported() {
  return (tree: Root) => {
    visit(tree, (node) => {
      if (node.type === "footnoteReference") {
        throw new Error("Footnotes are not supported in case studies");
      }
      if (node.type === "listItem" && typeof node.checked === "boolean") {
        throw new Error("Task lists are not supported in case studies");
      }
    });
  };
}

export async function CaseStudyBody({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, requireSections, rejectUnsupported],
    rehypePlugins: [[rehypeShiki, highlighting]],
  });

  return (
    <div className="flex max-w-text flex-col gap-5 wrap-break-word">
      <Content components={mdxComponents} />
    </div>
  );
}
