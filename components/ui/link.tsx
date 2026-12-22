import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "className" | "style">;

export function Link(props: LinkProps) {
  return (
    <NextLink
      className="link-underline text-accent focus-visible:rounded-control active:text-accent-strong"
      {...props}
    />
  );
}
