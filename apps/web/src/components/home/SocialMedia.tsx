import Image from "next/image";
import { Heart } from "lucide-react";
import { InstagramIcon, socialLinks } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Section";
import { instagramGrid } from "@/data/home";

export function SocialMedia() {
  return (
    <section className="bg-blush py-12 md:py-14">
      <Container>
        <div className="text-center">
          <h2 className="font-display text-[22px] font-bold text-ink md:text-[26px]">Follow Our Journey</h2>
          <p className="mt-1.5 text-sm text-muted">Real weddings, styling ideas and love stories — every day.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map(({ label, href, Icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`KalyanMithra on ${label}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={{ color }}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card bg-white px-3 py-2 text-[13px] font-semibold text-[#C13584] shadow-sm transition hover:shadow-md"
            >
              @kalyanmithra
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {instagramGrid.map((src, i) => (
            <a
              key={src}
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram post ${i + 1}`}
              className="group relative aspect-square overflow-hidden rounded-card"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 180px, 33vw"
                className="object-cover object-top transition duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-center justify-center gap-3 bg-brand-dark/55 text-white opacity-0 transition group-hover:opacity-100">
                <Heart className="h-5 w-5 fill-current" />
                <InstagramIcon className="h-5 w-5" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
