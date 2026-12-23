import { evaluate } from "@mdx-js/mdx";
import rehypeShiki, { type RehypeShikiOptions } from "@shikijs/rehype";
import type {
  Element,
  ElementContent,
  Root as HtmlRoot,
  RootContent,
} from "hast";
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
  // The page's own paper instead of white and black. The comment grey is darker to suit it.
  colorReplacements: {
    "github-light-default": { "#ffffff": "#fbf7f1", "#6e7781": "#5b636c" },
    "github-dark-default": { "#0d1117": "#1d1b17" },
  },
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

/** Rehype plugin: puts each section's heading beside its content on wide screens. */
function groupSections() {
  return (tree: HtmlRoot) => {
    const sections: Element[] = [];
    const beforeSections: RootContent[] = [];
    let content: RootContent[] = beforeSections;

    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        content = [];
        sections.push({
          type: "element",
          tagName: "section",
          properties: {
            className: ["grid gap-x-14 gap-y-4 pt-12 lg:grid-cols-3 lg:pt-20"],
          },
          children: [
            node,
            {
              type: "element",
              tagName: "div",
              properties: {
                className: [
                  "flex max-w-text min-w-0 flex-col gap-5 lg:col-span-2",
                ],
              },
              children: content as ElementContent[],
            },
          ],
        });
      } else if (node.type === "mdxjsEsm") {
        // MDX only allows imports and exports at the top level.
        beforeSections.push(node);
      } else {
        content.push(node);
      }
    }
    tree.children = [...beforeSections, ...sections];
  };
}

export async function CaseStudyBody({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, requireSections, rejectUnsupported],
    rehypePlugins: [[rehypeShiki, highlighting], groupSections],
  });

  return (
    <div className="wrap-break-word">
      <Content components={mdxComponents} />
    </div>
  );
}
