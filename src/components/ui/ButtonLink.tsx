import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ...props
}: ButtonLinkProps) {
  const classes = `button button-${variant} ${className}`.trim();
  const isHashLink = href.startsWith("#") || href.startsWith("/#");
  const anchorHref = href.startsWith("/#") ? href.slice(1) : href;

  if (external || isHashLink) {
    return (
      <a
        className={classes}
        href={anchorHref}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        {...props}
      >
        <span>{children}</span>
        <ArrowUpRight aria-hidden="true" size={18} weight="bold" />
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={18} weight="bold" />
    </Link>
  );
}
