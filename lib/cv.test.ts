import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

test("the CV links to this site", () => {
  const pdf = readFileSync(`public${profile.cv}`, "latin1");

  expect(pdf).toContain(`/URI (${siteUrl}/)`);
});
