import { HeartHandshake, UserRoundPlus, UsersRound } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/Section";
import { steps } from "@/data/home";

const icons = [UserRoundPlus, UsersRound, HeartHandshake];

export function HowItWorks() {
  return (
    <section className="bg-canvas py-12 md:py-16">
      <Container>
        <SectionHeading
          center
          title="How It Works"
          subtitle="Three simple steps between you and a beautiful new beginning."
        />
        <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* dashed connector on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-9 hidden border-t-2 border-dashed border-brand/25 md:block"
          />
          {steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="group relative flex flex-col items-center text-center">
                <div className="relative">
                  <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-line bg-white text-brand shadow-[0_6px_20px_rgba(212,87,126,0.14)] transition duration-300 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#E7A9B8] text-xs font-bold text-white ring-2 ring-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-bold text-ink">{s.title}</h3>
                <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 text-center">
          <ButtonLink href="/register">Get Started — It&apos;s Free</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
