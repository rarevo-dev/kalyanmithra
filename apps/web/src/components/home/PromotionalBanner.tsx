import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Section";

export function PromotionalBanner() {
  return (
    <section className="relative isolate h-[380px] overflow-hidden md:h-[420px] 2xl:h-[500px]">
      <Image
        src="/images/couple-confetti.png"
        alt="A joyful bride and groom laughing as confetti falls around them"
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5a1d33]/85 via-[#5a1d33]/55 to-black/20" />
      <div className="site-container flex h-full flex-col items-start justify-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5C6D2]">Register free today</p>
        <h2 className="mt-3 max-w-xl font-display text-[28px] font-bold leading-tight md:text-[40px]">
          Your Perfect Match Is Just a Step Away
        </h2>
        <p className="mt-3 max-w-md text-[15px] text-white/85">
          Join lakhs of families who trust KalyanMithra to begin their happily ever after.
        </p>
        <ButtonLink href="/register" variant="white" className="mt-7 px-7 py-3">
          Create Your Free Profile
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </ButtonLink>
      </div>
    </section>
  );
}
