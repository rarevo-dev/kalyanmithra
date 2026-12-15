"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarHeart, ChevronRight, Flower2, MapPin, Users, UserRound } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { searchOptions } from "@/data/home";

type Filters = { lookingFor: string; age: string; religion: string; community: string; location: string };

export function HeroSection() {
  const router = useRouter();
  const [f, setF] = useState<Filters>({ lookingFor: "", age: "", religion: "", community: "", location: "" });
  const set = (k: keyof Filters) => (v: string) => setF((prev) => ({ ...prev, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
    router.push(`/search${params.size ? `?${params}` : ""}`);
  };

  const fields = [
    { key: "lookingFor", label: "I'm looking for", placeholder: "Bride / Groom", icon: <UserRound className="h-4 w-4" />, options: searchOptions.lookingFor },
    { key: "age", label: "Age range", placeholder: "Any age", icon: <CalendarHeart className="h-4 w-4" />, options: searchOptions.age },
    { key: "religion", label: "Religion", placeholder: "Any religion", icon: <Flower2 className="h-4 w-4" />, options: searchOptions.religion },
    { key: "community", label: "Community", placeholder: "Any community", icon: <Users className="h-4 w-4" />, options: searchOptions.community },
    { key: "location", label: "Location", placeholder: "Any location", icon: <MapPin className="h-4 w-4" />, options: searchOptions.location },
  ] as const;

  return (
    <section id="find-match" className="relative isolate">
      <div className="relative h-[560px] sm:h-[520px] lg:h-[540px] xl:h-[580px] 2xl:h-[680px] min-[1920px]:h-[740px]">
        <Image
          src="/images/hero-bride.webp"
          alt="A smiling Indian bride adorned with jasmine garlands as flower petals shower around her"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center]"
        />
        {/* Soft overlays for legibility only where text sits */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

        <div className="site-container relative z-10 flex h-full flex-col justify-end pb-8 sm:pb-12 lg:pb-16 2xl:pb-20">
          <div className="mx-auto mb-6 max-w-3xl text-center text-white sm:mb-8 2xl:max-w-5xl">
            <h1 className="font-display text-[30px] font-bold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[40px] lg:text-[46px] 2xl:text-[56px]">
              Find Your Perfect Life Partner
            </h1>
            <p className="mt-2 text-[15px] text-white/90 drop-shadow sm:text-lg 2xl:text-xl">
              Begin your journey towards a beautiful relationship.
            </p>
          </div>

          <form
            onSubmit={submit}
            aria-label="Profile search"
            className="mx-auto grid w-full max-w-[1100px] 2xl:max-w-[1280px] grid-cols-2 overflow-visible rounded-card bg-white shadow-[0_18px_40px_rgba(60,15,30,0.28)] md:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto]"
          >
            {fields.map((field, i) => (
              <SelectField
                key={field.key}
                label={field.label}
                placeholder={field.placeholder}
                icon={field.icon}
                options={[...field.options]}
                value={f[field.key]}
                onChange={set(field.key)}
                className={`border-line ${i > 0 ? "lg:border-l" : ""} border-b lg:border-b-0 ${
                  i % 2 === 1 ? "border-l md:border-l-0" : ""
                } ${i === 1 || i === 2 || i === 4 ? "md:border-l" : ""} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
              />
            ))}
            <button
              type="submit"
              className="group col-span-2 flex items-center justify-center gap-1.5 bg-brand px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand-dark md:col-span-1 lg:rounded-r-card"
            >
              Find Your Match
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
