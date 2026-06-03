import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  icon?: ReactNode;
};

const variantClassNames = {
  primary:
    "border-[#222222] bg-[#222222] text-white hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#222222]",
  secondary:
    "border-[#222222]/15 bg-white text-[#222222] hover:border-[#F6B7CC] hover:bg-[#F9D5E2]",
  light:
    "border-white bg-white text-[#222222] hover:border-[#C9A227] hover:bg-[#C9A227]",
  ghost:
    "border-transparent bg-transparent text-[#222222] hover:border-[#222222]/15 hover:bg-white/70",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
  ...props
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-5 py-3 text-sm font-semibold uppercase transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]",
    variantClassNames[variant],
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {icon ?? <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
