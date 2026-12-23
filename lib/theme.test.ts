import { beforeEach, expect, test, vi } from "vitest";
import { currentTheme, setTheme, subscribe, themeScript } from "@/lib/theme";
import { stubSystemTheme } from "@/lib/test-utils";

const root = document.documentElement;

beforeEach(() => {
  localStorage.clear();
  delete root.dataset.theme;
});

test("follows the system and reports changes when nothing is saved", () => {
  const system = stubSystemTheme("light");
  const onChange = vi.fn();
  const unsubscribe = subscribe(onChange);
  expect(currentTheme()).toBe("light");

  system.change("dark");
  expect(currentTheme()).toBe("dark");
  expect(onChange).toHaveBeenCalledOnce();

  unsubscribe();
  system.change("light");
  expect(onChange).toHaveBeenCalledOnce();
});

test("saves a choice that differs from the system", () => {
  stubSystemTheme("light");
  setTheme("dark");

  expect(currentTheme()).toBe("dark");
  expect(root.dataset.theme).toBe("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
});

test("goes back to following the system when the choice matches it", () => {
  const system = stubSystemTheme("light");
  setTheme("dark");
  setTheme("light");

  expect(root.dataset.theme).toBeUndefined();
  expect(localStorage.getItem("theme")).toBeNull();
  system.change("dark");
  expect(currentTheme()).toBe("dark");
});

test.each(["light", "dark"] as const)(
  "keeps the reader theme when the system changes from %s",
  (initial) => {
    const system = stubSystemTheme(initial);
    setTheme("reader");
    system.change(initial === "light" ? "dark" : "light");

    expect(currentTheme()).toBe("reader");
    expect(localStorage.getItem("theme")).toBe("reader");
  },
);

test("still switches when storage is blocked", () => {
  stubSystemTheme("light");
  const setItem = vi
    .spyOn(Storage.prototype, "setItem")
    .mockImplementation(() => {
      throw new Error("blocked");
    });
  setTheme("dark");
  setItem.mockRestore();

  expect(currentTheme()).toBe("dark");
});

test.each([
  ["dark", "dark"],
  ["light", "light"],
  ["reader", "reader"],
  ["purple", undefined],
])("the page script turns a saved %s into %s", (saved, applied) => {
  localStorage.setItem("theme", saved);
  new Function(themeScript)();

  expect(root.dataset.theme).toBe(applied);
});
