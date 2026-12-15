import { BadgeCheck, Crown, Headset, HeartHandshake, LockKeyhole, ShieldCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";

const reasons = [
  { Icon: BadgeCheck, title: "Verified Profiles", text: "Phone, ID and photo checks on every profile before it goes live." },
  { Icon: LockKeyhole, title: "Privacy First", text: "You control who sees your photos, contact details and family info." },
  { Icon: ShieldCheck, title: "Secure Communication", text: "Chat only with accepted interests — your number stays private." },
  { Icon: HeartHandshake, title: "Genuine Matches", text: "Thoughtful suggestions based on values, lifestyle and family background." },
  { Icon: Headset, title: "Dedicated Support", text: "Friendly relationship advisors available 7 days a week." },
  { Icon: Crown, title: "Trusted Platform", text: "Built for Indian families, with transparent membership plans." },
];

const stats = [
  { value: "3 Lakh+", label: "Verified profiles" },
  { value: "25,000+", label: "Happy couples" },
  { value: "120+", label: "Cities & countries" },
  { value: "4.8 / 5", label: "Member rating" },
];

export function WhyChooseUs() {
  return (
    <section className="bg-brand-light py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Why Choose KalyanMithra?"
          subtitle="A trusted space for individuals and families to find a life partner with confidence."
        />
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ Icon, title, text }) => (
            <div key={title} className="group flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-white text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="text-[15px] font-bold text-ink">{title}</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <dl className="mt-10 grid grid-cols-2 divide-line overflow-hidden rounded-card border border-line bg-white md:grid-cols-4 md:divide-x">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-4 py-5 text-center ${i < 2 ? "border-b border-line md:border-b-0" : ""} ${i % 2 === 1 ? "border-l border-line md:border-l-0" : ""}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[22px] font-bold text-brand md:text-[26px]">{s.value}</dd>
              <dd className="mt-0.5 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
