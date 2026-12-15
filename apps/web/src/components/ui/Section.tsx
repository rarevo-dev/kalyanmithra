import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

export function SectionHeading({
  title,
  subtitle,
  action,
  center = false,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
  center?: boolean;
}) {
  return (
    <div className={`mb-6 flex gap-4 ${center ? "flex-col items-center text-center" : "items-end justify-between"}`}>
      <div>
        <h2 className="font-display text-[22px] font-bold leading-tight text-ink md:text-[26px]">{title}</h2>
        {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-muted md:text-[15px]">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark sm:flex"
        >
          {action.label}
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-[0_4px_14px_rgba(212,87,126,0.28)]",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  white: "bg-white text-brand hover:bg-brand-light",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-1.5 rounded-card px-6 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-px active:translate-y-0 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
