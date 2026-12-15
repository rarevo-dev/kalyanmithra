import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, LockKeyhole, MessageCircleHeart } from "lucide-react";
import { InterestButton } from "@/components/profiles/InterestButton";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Container } from "@/components/ui/Section";
import { allProfiles, getProfile } from "@/data/home";

export function generateStaticParams() {
  return allProfiles.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `Profile ${id} — KalyanMithra` };
}

export default async function ProfileDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProfile(id);
  if (!p) notFound();

  const details = [
    ["Age", `${p.age} years`],
    ["Height", p.height],
    ["Religion", p.religion],
    ["Community", p.community],
    ["Mother tongue", p.motherTongue],
    ["Education", p.education],
    ["Profession", p.profession],
    ["Location", p.location],
  ];

  const primary = p.tags.find((t) => t !== "brides" && t !== "grooms");
  const similar = allProfiles
    .filter((x) => x.id !== p.id && x.gender === p.gender && (!primary || x.tags.includes(primary)))
    .concat(allProfiles.filter((x) => x.id !== p.id && x.gender === p.gender))
    .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i)
    .slice(0, 4);

  return (
    <>
      <section className="bg-canvas py-8 md:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-brand">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/profiles?type=${p.gender === "bride" ? "brides" : "grooms"}`} className="hover:text-brand">
              {p.gender === "bride" ? "Brides" : "Grooms"}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink">{p.id}</span>
          </nav>

          <div className="grid items-stretch gap-6 md:grid-cols-[340px_1fr] lg:gap-8 xl:grid-cols-[400px_1fr] 2xl:grid-cols-[460px_1fr]">
            {/* Photo */}
            <div className="relative aspect-square overflow-hidden rounded-card bg-brand-light md:aspect-auto md:h-full md:min-h-[440px]">
              <Image
                src={p.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1536px) 460px, (min-width: 768px) 400px, 100vw"
                className="scale-110 object-cover blur-[14px]"
                style={{ objectPosition: p.position }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-brand-dark/25 p-6 text-center text-white">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand">
                  <LockKeyhole className="h-6 w-6" />
                </span>
                <p className="text-sm font-semibold drop-shadow">Photos are visible to registered members</p>
                <Link href="/login" className="rounded-card bg-white px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-light">
                  Login to view photos
                </Link>
              </div>
            </div>

            {/* Info */}
            <div className="rounded-card border border-line bg-white p-5 md:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display text-[26px] font-bold text-ink">{p.id}</h1>
                <span className="inline-flex items-center gap-1 rounded-card bg-[#E8F6EF] px-2 py-1 text-xs font-bold text-[#1a8a5a]">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {p.age} yrs · {p.height} · {p.profession} · {p.location}
              </p>

              <h2 className="mt-6 text-[15px] font-bold text-ink">About</h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink/80">{p.about}</p>

              <h2 className="mt-6 text-[15px] font-bold text-ink">Basic Details</h2>
              <dl className="mt-2 grid gap-x-8 sm:grid-cols-2">
                {details.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5 text-sm">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-right font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <InterestButton id={p.id} className="py-3 text-sm" />
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-1.5 rounded-card border border-brand py-3 text-sm font-semibold text-brand transition hover:bg-brand-light"
                >
                  <MessageCircleHeart className="h-4 w-4" /> Contact Details
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {similar.length > 0 && (
        <section className="bg-white py-10 md:py-14">
          <Container>
            <h2 className="mb-6 font-display text-[22px] font-bold text-ink">Similar Profiles</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((s) => (
                <ProfileCard key={s.id} p={s} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
