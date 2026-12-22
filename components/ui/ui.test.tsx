import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import {
  Button,
  ButtonLink,
  Card,
  Link,
  SectionHeading,
  Tag,
} from "@/components/ui";

test("Button does not submit forms unless asked to", () => {
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button>Plain</Button>
      <Button type="submit">Send</Button>
    </form>,
  );

  screen.getByRole("button", { name: "Plain" }).click();
  expect(onSubmit).not.toHaveBeenCalled();

  screen.getByRole("button", { name: "Send" }).click();
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("ButtonLink is a link and passes download through", () => {
  render(
    <ButtonLink href="/cv.pdf" download>
      Download CV
    </ButtonLink>,
  );

  const link = screen.getByRole("link", { name: "Download CV" });
  expect(link).toHaveAttribute("href", "/cv.pdf");
  expect(link).toHaveAttribute("download");
});

test("Link points to its destination", () => {
  render(<Link href="/about">About</Link>);

  expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "/about",
  );
});

test("SectionHeading uses the requested level and defaults to 2", () => {
  render(
    <>
      <SectionHeading level={1}>Title</SectionHeading>
      <SectionHeading id="work">Work</SectionHeading>
    </>,
  );

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Title");
  expect(screen.getByRole("heading", { level: 2 })).toHaveAttribute(
    "id",
    "work",
  );
});

test("Card and Tag render their content", () => {
  render(
    <Card>
      <Tag>React</Tag>
    </Card>,
  );

  expect(screen.getByRole("article")).toHaveTextContent("React");
});
