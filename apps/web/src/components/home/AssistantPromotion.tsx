import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Section";

/** Half-image promo: photo fills the left half edge-to-edge, copy sits on the right. */
export function AssistantPromotion() {
  return (
    <section className="relative overflow-hidden bg-blush">
      {/* Photo — full-bleed left half on desktop, banner on top for mobile */}
      <div className="relative h-64 w-full sm:h-80 md:absolute md:inset-y-0 md:left-0 md:h-auto md:w-1/2">
        <Image
          src="/images/henna-hands.webp"
          alt="A bride's henna-decorated hands held gently in the groom's hands, wearing wedding rings"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center"
        />
        {/* soft fade into the pink on desktop */}
        <div className="absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-r from-transparent to-blush md:block" />
      </div>

      <div className="site-container">
        <div className="py-10 text-center md:ml-[50%] md:py-20 md:pl-12 md:text-left lg:py-24 lg:pl-16">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8862B]">KalyanMithra Assist</p>
          <h2 className="font-display text-[22px] font-bold leading-snug text-ink md:text-[28px]">
            Your Journey to Finding the Perfect Partner <span className="text-brand">Starts Here</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted md:mx-0">
            A dedicated relationship manager understands your family&apos;s preferences, shortlists compatible
            profiles and arranges introductions — so you can focus on what matters.
          </p>
          <ButtonLink href="/assisted" className="mt-6 min-w-[200px]">
            Explore Now <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
