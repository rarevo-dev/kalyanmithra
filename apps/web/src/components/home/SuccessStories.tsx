import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Heart, MapPin, Quote } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { Container, SectionHeading } from "@/components/ui/Section";
import { successStories } from "@/data/home";

export function SuccessStories() {
  return (
    <section className="bg-white py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Beautiful Stories, Beautiful Beginnings"
          subtitle="Thousands of couples found their forever on KalyanMithra. Here are a few of their stories."
          action={{ label: "All success stories", href: "/stories" }}
        />
        <Carousel label="success stories" arrowTop="top-[36%]" gap="gap-5">
          {successStories.map((s) => (
            <article
              key={s.couple}
              className="group w-[78%] shrink-0 snap-start overflow-hidden rounded-card border border-line bg-white shadow-[0_2px_12px_rgba(41,41,41,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(212,87,126,0.16)] sm:w-[300px] lg:w-[calc((100%-3*20px)/4)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={s.image}
                  alt={`${s.couple} on their wedding day`}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 300px, 78vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-card bg-white/95 px-2 py-1 text-[11px] font-semibold text-brand">
                  <Heart className="h-3 w-3 fill-current" /> {s.married}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-[17px] font-bold text-ink">{s.couple}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                  <MapPin className="h-3 w-3" /> {s.city}
                </p>
                <p className="mt-3 flex gap-2 text-[13.5px] leading-relaxed text-ink/80">
                  <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 rotate-180 text-[#E7A9B8]" />
                  <span className="line-clamp-3">{s.story}</span>
                </p>
                <Link
                  href="/stories"
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:text-brand-dark"
                >
                  Read their story <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
