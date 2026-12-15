import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { Container, SectionHeading } from "@/components/ui/Section";
import { blogPosts } from "@/data/home";

export function BlogSection() {
  return (
    <section className="bg-canvas py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Matrimonial Tips & Inspiration"
          subtitle="Expert advice for every step — from the first conversation to the wedding day."
          action={{ label: "Visit the blog", href: "/blog" }}
        />
        <Carousel label="blog articles" arrowTop="top-[32%]">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex w-[72%] shrink-0 snap-start flex-col overflow-hidden rounded-card bg-white shadow-[0_2px_12px_rgba(41,41,41,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(212,87,126,0.15)] sm:w-[250px] lg:w-[calc((100%-4*20px)/5)]"
            >
              <div className="relative aspect-[4/4.4] overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 250px, 72vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8862B]">{p.category}</span>
                <h3 className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-ink transition group-hover:text-brand">
                  {p.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{p.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-brand">
                  Read More <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
