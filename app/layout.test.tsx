import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import RootLayout from "@/app/layout";

// Next.js replaces this import at build time, so it does not work in Vitest.
vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "geist" }) }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

test("wraps the page in one focusable main with a maximum width", () => {
  const html = renderToStaticMarkup(
    <RootLayout>
      <p>Page content</p>
    </RootLayout>,
  );
  const page = document.createElement("div");
  page.innerHTML = html;
  const mains = page.querySelectorAll("main");

  expect(mains).toHaveLength(1);
  expect(mains[0]).toHaveAttribute("id", "main");
  expect(mains[0]).toHaveAttribute("tabindex", "-1");
  expect(mains[0]).toHaveClass("max-w-page");
  expect(mains[0]).toHaveTextContent("Page content");
});
