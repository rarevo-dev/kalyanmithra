"use client";

import { useState } from "react";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/Section";
import { featuredProfiles } from "@/data/home";

const filters = [
  { key: "all", label: "All Profiles" },
  { key: "brides", label: "Brides" },
  { key: "grooms", label: "Grooms" },
] as const;

export function FeaturedProfiles() {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");
  const shown = featuredProfiles.filter((p) => active === "all" || p.tags.includes(active));

  return (
    <section className="bg-canvas py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Discover Verified Profiles"
          subtitle="Every profile is screened by our team. Photos are visible only to registered members."
        />
        <div role="tablist" aria-label="Filter profiles" className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={active === f.key}
              onClick={() => setActive(f.key)}
              className={`rounded-card border px-4 py-1.5 text-[13px] font-semibold transition ${
                active === f.key
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink hover:border-brand hover:text-brand"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p) => (
            <ProfileCard key={p.id} p={p} />
          ))}
        </div>
        <div className="mt-9 text-center">
          <ButtonLink href="/profiles" variant="outline" className="min-w-[220px]">
            View All Profiles
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
