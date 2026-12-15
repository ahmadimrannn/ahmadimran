import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

// Shared button and button-link components so sizes and states never drift apart.

type BaseProps = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
};

type ButtonProps = BaseProps & {
  loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  loading,
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const cls = `btn btn-${size} btn-${variant} ${className}`.trim();
  return (
    <button className={cls} disabled={loading || disabled} {...rest}>
      {loading ? "Sending..." : children}
    </button>
  );
}

type ButtonLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function ButtonLink({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...rest
}: ButtonLinkProps) {
  const cls = `btn btn-${size} btn-${variant} ${className}`.trim();
  return (
    <a className={cls} {...rest}>
      {children}
    </a>
  );
}
