"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BadgeCheck, Briefcase, GraduationCap, Heart, LockKeyhole, MapPin } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import type { Profile } from "@/data/home";

export function ProfileCard({ p }: { p: Profile }) {
  const toast = useToast();
  const [sent, setSent] = useState(false);

  return (
    <article className="group animate-fade-up overflow-hidden rounded-card border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(212,87,126,0.16)]">
      <div className="relative aspect-square overflow-hidden bg-brand-light">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
          className="scale-110 object-cover blur-[10px]"
          style={{ objectPosition: p.position }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-dark/25 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand">
            <LockKeyhole className="h-5 w-5" />
          </span>
          <Link href="/login" className="rounded-card bg-white/95 px-3 py-1 text-xs font-semibold text-brand hover:bg-white">
            Login to view photo
          </Link>
        </div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-card bg-white px-2 py-1 text-[11px] font-bold text-[#1a8a5a]">
          <BadgeCheck className="h-3.5 w-3.5" /> Verified
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-[15px] font-bold text-ink">{p.id}</h3>
          <span className="text-xs text-muted">
            {p.age} yrs · {p.height}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted">{p.community}</p>
        <ul className="mt-3 space-y-1.5 text-[13px] text-ink/80">
          <li className="flex items-center gap-2">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.education}
          </li>
          <li className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.profession}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" /> {p.location}
          </li>
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/profiles/${p.id}`}
            className="rounded-card border border-brand py-2 text-center text-[13px] font-semibold text-brand transition hover:bg-brand-light"
          >
            View Profile
          </Link>
          <button
            onClick={() => {
              setSent(true);
              toast(`Interest saved for ${p.id}. Log in or register to send it.`);
            }}
            className={`flex items-center justify-center gap-1 rounded-card py-2 text-[13px] font-semibold transition ${
              sent ? "bg-[#E7A9B8] text-white" : "bg-brand text-white hover:bg-brand-dark"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${sent ? "fill-current" : ""}`} />
            {sent ? "Interested" : "Send Interest"}
          </button>
        </div>
      </div>
    </article>
  );
}
