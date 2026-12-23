import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { CopyEmail } from "@/components/layout/copy-email";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset().mockResolvedValue();
  vi.stubGlobal("navigator", { clipboard: { writeText } });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const copy = () =>
  act(async () => {
    fireEvent.click(
      screen.getByRole("button", { name: /^tvhoang3005@gmail\.com/ }),
    );
  });
const wait = (ms: number) => act(async () => vi.advanceTimersByTime(ms));

test("copies the address and says so for two seconds", async () => {
  render(<CopyEmail />);
  expect(screen.getByRole("status")).toBeEmptyDOMElement();

  await copy();
  expect(writeText).toHaveBeenCalledWith("tvhoang3005@gmail.com");
  expect(screen.getByRole("status")).toHaveTextContent("Email address copied");

  await wait(2000);
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});

test("copying again keeps the message for another two seconds", async () => {
  render(<CopyEmail />);

  await copy();
  await wait(1500);
  await copy();
  await wait(1500);
  expect(screen.getByRole("status")).toHaveTextContent("Email address copied");
});

test("opens the email app when copying fails", async () => {
  writeText.mockRejectedValue(new Error("Not allowed"));
  const location = { href: "" };
  vi.stubGlobal("location", location);
  render(<CopyEmail />);

  await copy();
  expect(location.href).toBe("mailto:tvhoang3005@gmail.com");
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});
