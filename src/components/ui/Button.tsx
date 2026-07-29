import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

const variants = {
  primary:
    "bg-olive-dark text-ivory hover:bg-forest border border-olive-dark hover:border-forest",
  secondary:
    "bg-transparent text-inherit border border-current hover:bg-olive-dark hover:text-ivory hover:border-olive-dark",
  ghost:
    "bg-transparent text-inherit border border-gold/50 hover:border-gold",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 min-h-[44px] ${variants[variant]} ${className}`;

  if (external || href.startsWith("http") || href.startsWith("https://wa.me")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
