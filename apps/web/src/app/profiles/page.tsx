import Link from "next/link";
import { ChevronRight, SearchX } from "lucide-react";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { ButtonLink, Container } from "@/components/ui/Section";
import { allProfiles, profileFilters } from "@/data/home";

export const metadata = { title: "Browse Profiles — KalyanMithra" };

export default async function ProfilesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { type } = await searchParams;
  const active = profileFilters.find((f) => f.key === type) ?? profileFilters[0];
  const shown =
    active.key === "all" ? allProfiles : allProfiles.filter((p) => p.tags.includes(active.key as never));

  return (
    <>
      <section className="border-b border-line bg-blush">
        <Container className="py-8 md:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-brand">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink">Browse Profiles</span>
          </nav>
          <h1 className="mt-3 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {active.key === "all" ? "Browse Profiles" : `${active.label} Profiles`}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            {shown.length} verified {shown.length === 1 ? "profile" : "profiles"} · Photos are visible after you log in
          </p>
        </Container>
      </section>

      <section className="bg-canvas py-8 md:py-10">
        <Container>
          <div aria-label="Filter profiles" className="no-scrollbar -mx-5 mb-7 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            {profileFilters.map((f) => {
              const on = f.key === active.key;
              return (
                <Link
                  key={f.key}
                  href={f.key === "all" ? "/profiles" : `/profiles?type=${f.key}`}
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`shrink-0 rounded-card border px-4 py-1.5 text-[13px] font-semibold transition ${
                    on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand"
                  }`}
                >
                  {f.label}
                </Link>
              );
            })}
          </div>

          {shown.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {shown.map((p) => (
                <ProfileCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-line bg-white py-16 text-center">
              <SearchX className="mx-auto h-8 w-8 text-brand" />
              <p className="mt-3 font-semibold text-ink">No profiles in this category yet</p>
              <ButtonLink href="/profiles" variant="outline" className="mt-5">
                See all profiles
              </ButtonLink>
            </div>
          )}

          <div className="mt-10 rounded-card bg-brand-light px-6 py-7 text-center">
            <p className="font-display text-lg font-bold text-ink">Want to see photos and contact details?</p>
            <p className="mt-1 text-sm text-muted">Register free to unlock full profiles and send interests.</p>
            <ButtonLink href="/register" className="mt-4">Register Free</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
