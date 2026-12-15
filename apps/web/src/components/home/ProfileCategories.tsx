import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import { Container, SectionHeading } from "@/components/ui/Section";
import { profileCategories } from "@/data/home";

export function ProfileCategories() {
  return (
    <section className="bg-white py-12 md:py-14">
      <Container>
        <SectionHeading title="Explore Profiles" action={{ label: "View all profiles", href: "/profiles" }} />
        <Carousel label="profile categories" arrowTop="top-[38%]">
          {profileCategories.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group w-[42%] shrink-0 snap-start text-center sm:w-[160px] lg:w-[calc((100%-6*20px)/7)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-card bg-brand-light shadow-[0_2px_10px_rgba(41,41,41,0.08)]">
                <Image
                  src={c.image}
                  alt={`${c.title} profiles`}
                  fill
                  sizes="(min-width: 1024px) 150px, (min-width: 640px) 160px, 42vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                  style={{ objectPosition: c.position }}
                />
                <div className="absolute inset-0 bg-brand/0 transition group-hover:bg-brand/15" />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-ink transition group-hover:text-brand">{c.title}</h3>
              <p className="mt-0.5 text-xs text-muted">({c.count})</p>
            </Link>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
