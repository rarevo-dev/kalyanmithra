"use client";

import Image from "next/image";
import { Bell, BadgeCheck, Heart, House, MessageCircleHeart, Search, UserRound } from "lucide-react";
import { AppleIcon, GooglePlayIcon, LogoMark } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Section";
import { useToast } from "@/components/ui/Toast";

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative h-[330px] w-[164px] overflow-hidden rounded-[26px] border-[7px] border-[#1f1b24] bg-white shadow-[0_20px_40px_rgba(120,30,60,0.28)] ${className}`}
    >
      <span className="absolute left-1/2 top-1 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-[#1f1b24]" />
      {children}
    </div>
  );
}

const tabBar = (
  <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-line bg-white py-1.5 text-muted">
    <House className="h-3.5 w-3.5 text-brand" />
    <Search className="h-3.5 w-3.5" />
    <MessageCircleHeart className="h-3.5 w-3.5" />
    <UserRound className="h-3.5 w-3.5" />
  </div>
);

const mini = [
  { src: "/images/bride-kerala.png", name: "Anjali, 26", pos: "50% 20%" },
  { src: "/images/couple-sunset.png", name: "Rahul, 29", pos: "80% 20%" },
  { src: "/images/bride-maroon.webp", name: "Neha, 27", pos: "50% 20%" },
  { src: "/images/couple-garden.webp", name: "Karan, 31", pos: "20% 15%" },
];

export function AppPromotion() {
  const toast = useToast();
  const store = (name: string) => toast(`The KalyanMithra app on ${name} is launching soon — stay tuned!`);

  return (
    <section className="overflow-hidden bg-blush">
      <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-14">
        {/* Phone mockups */}
        <div className="relative mx-auto flex h-[360px] items-end justify-center gap-4" aria-hidden="true">
          <Phone className="-rotate-3">
            <div className="flex items-center justify-between bg-brand px-3 pb-2 pt-5 text-white">
              <span className="flex items-center gap-1 text-[10px] font-bold">
                <LogoMark className="h-4 w-4" /> kalyanmithra
              </span>
              <Bell className="h-3 w-3" />
            </div>
            <p className="px-2.5 pt-2 text-[9px] font-bold text-ink">Daily Matches</p>
            <div className="grid grid-cols-2 gap-1.5 p-2.5 pt-1.5">
              {mini.map((m) => (
                <div key={m.name} className="overflow-hidden rounded-[2px] border border-line">
                  <div className="relative h-[70px]">
                    <Image src={m.src} alt="" fill sizes="70px" className="object-cover blur-[2px]" style={{ objectPosition: m.pos }} />
                  </div>
                  <p className="px-1 py-1 text-[8px] font-semibold text-ink">{m.name}</p>
                </div>
              ))}
            </div>
            {tabBar}
          </Phone>
          <Phone className="mb-6 rotate-3">
            <div className="relative h-[170px]">
              <Image src="/images/bride-kerala.png" alt="" fill sizes="160px" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-2.5 text-white">
                <p className="flex items-center gap-1 text-[11px] font-bold">
                  Anjali, 26 <BadgeCheck className="h-3 w-3 text-[#9fd8ff]" />
                </p>
                <p className="text-[8px] opacity-90">MBA · Kochi, Kerala</p>
              </div>
            </div>
            <div className="space-y-1.5 p-2.5">
              {["Height · 5'4\"", "Religion · Hindu", "Mother tongue · Malayalam"].map((r) => (
                <p key={r} className="rounded-[2px] bg-canvas px-2 py-1 text-[8px] text-ink/80">
                  {r}
                </p>
              ))}
              <div className="flex items-center justify-center gap-1 rounded-[2px] bg-brand py-1.5 text-[9px] font-bold text-white">
                <Heart className="h-2.5 w-2.5 fill-current" /> Send Interest
              </div>
            </div>
            {tabBar}
          </Phone>
        </div>

        <div className="text-center md:text-left">
          <h2 className="font-display text-[22px] font-bold leading-snug text-brand md:text-[28px]">
            Find Your Perfect Match Anywhere
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted md:mx-0">
            Get instant match alerts, chat with accepted interests and manage your profile on the go with the KalyanMithra
            Matrimony app.
          </p>
          <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left text-sm text-ink/80 md:mx-0">
            {["Instant notifications for new interests", "Secure in-app chat & calls", "Photo privacy controls"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-brand" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <button
              onClick={() => store("Google Play")}
              className="flex items-center gap-2.5 rounded-card bg-[#111] px-4 py-2 text-left text-white transition hover:-translate-y-px hover:bg-black"
            >
              <GooglePlayIcon className="h-6 w-6" />
              <span className="leading-tight">
                <span className="block text-[9px] uppercase tracking-wide opacity-80">Get it on</span>
                <span className="block text-[15px] font-semibold">Google Play</span>
              </span>
            </button>
            <button
              onClick={() => store("the App Store")}
              className="flex items-center gap-2.5 rounded-card bg-[#111] px-4 py-2 text-left text-white transition hover:-translate-y-px hover:bg-black"
            >
              <AppleIcon className="h-6 w-6" />
              <span className="leading-tight">
                <span className="block text-[9px] opacity-80">Download on the</span>
                <span className="block text-[15px] font-semibold">App Store</span>
              </span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
