import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo, socialLinks } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Section";
import { footerColumns } from "@/data/home";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-[#F3F1F6] text-ink">
      <Container className="py-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Logo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              KalyanMithra helps Indian families and individuals find meaningful life partners through verified
              profiles, privacy-first matchmaking and personal support at every step.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand" /> +91 00000 00000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand" /> hello@kalyanmithra.example
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" /> Kochi, Kerala, India
              </li>
            </ul>
            <div className="mt-5 flex gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-card border border-line bg-white text-brand transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[15px] font-bold text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm text-muted transition hover:text-brand">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>© {year} KalyanMithra. All rights reserved.</p>
          <p>Made with care for Indian families · Profiles are verified for your safety</p>
        </Container>
      </div>
    </footer>
  );
}
