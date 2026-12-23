import NextLink from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex min-h-14 items-center justify-center rounded-full border px-7 py-2 text-body font-bold transition not-disabled:active:scale-98 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "border-button bg-button text-on-button not-disabled:hover:border-button-strong not-disabled:hover:bg-button-strong",
  secondary:
    "border-border-strong bg-background text-foreground not-disabled:hover:border-muted not-disabled:hover:bg-surface",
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
