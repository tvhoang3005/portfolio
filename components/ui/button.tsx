import NextLink from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-control border px-5 py-2 text-body font-medium disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "border-accent bg-accent text-on-accent hover:underline",
  secondary: "border-border bg-background text-foreground hover:bg-surface",
};

type ButtonProps = Omit<ComponentProps<"button">, "className" | "style"> & {
  variant?: Variant;
};

export function Button({
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]}`} {...props} />
  );
}

type ButtonLinkProps = Omit<
  ComponentProps<typeof NextLink>,
  "className" | "style"
> & { variant?: Variant };

export function ButtonLink({ variant = "primary", ...props }: ButtonLinkProps) {
  return <NextLink className={`${base} ${variants[variant]}`} {...props} />;
}
