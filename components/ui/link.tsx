import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "className" | "style">;

export function Link(props: LinkProps) {
  return (
    <NextLink
      className="rounded-control text-accent underline underline-offset-4 hover:decoration-2"
      {...props}
    />
  );
}
