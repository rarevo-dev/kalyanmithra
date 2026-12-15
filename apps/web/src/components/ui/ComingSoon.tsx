import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui/Section";
import type { ReactNode } from "react";

/** Placeholder used by routes that arrive in later phases. */
export function ComingSoon({ title, note, children }: { title: string; note?: string; children?: ReactNode }) {
  return (
    <section className="bg-canvas py-16 md:py-24">
      <Container className="max-w-2xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-brand">
          <Sparkles className="h-6 w-6" />
        </span>
        <h1 className="mt-5 font-display text-[28px] font-bold text-ink">{title}</h1>
        <p className="mt-3 text-[15px] text-muted">
          {note ?? "This page is part of the next phase of KalyanMithra and is being designed right now."}
        </p>
        {children}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </ButtonLink>
          <ButtonLink href="/register" variant="outline">
            Register Free
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs text-muted">
          Need help? <Link href="/contact" className="font-semibold text-brand">Contact us</Link>
        </p>
      </Container>
    </section>
  );
}
