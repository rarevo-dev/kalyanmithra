import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { latestArticles } from "@/data/home";

export function LatestArticles() {
  const [featured, ...rest] = latestArticles;
  return (
    <section className="bg-white py-12 md:py-16">
      <Container>
        <SectionHeading title="Latest Articles" action={{ label: "All articles", href: "/blog" }} />
        <div className="grid gap-5 lg:grid-cols-4 lg:grid-rows-2">
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group relative min-h-[360px] overflow-hidden rounded-card lg:col-span-2 lg:row-span-2 lg:min-h-[520px]"
          >
            <Image
              src={featured.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
              <span className="rounded-card bg-white/95 px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
                {featured.category}
              </span>
              <h3 className="mt-3 font-display text-[22px] font-bold leading-snug md:text-[26px]">{featured.title}</h3>
              <p className="mt-2 line-clamp-2 max-w-lg text-sm text-white/85">{featured.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-white/80">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> {featured.date}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                  Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Smaller cards */}
          {rest.map((a) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="group flex gap-4 overflow-hidden rounded-card border border-line bg-white transition hover:shadow-[0_10px_26px_rgba(212,87,126,0.14)] sm:flex-col sm:gap-0"
            >
              <div className="relative h-28 w-28 shrink-0 overflow-hidden sm:aspect-[16/10] sm:h-auto sm:w-full">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 112px"
                  className="object-cover object-[center_25%] transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center py-3 pr-3 sm:p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8862B]">{a.category}</span>
                <h3 className="mt-1 line-clamp-2 text-[14.5px] font-semibold leading-snug text-ink transition group-hover:text-brand">
                  {a.title}
                </h3>
                <span className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <Calendar className="h-3 w-3" /> {a.date}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
