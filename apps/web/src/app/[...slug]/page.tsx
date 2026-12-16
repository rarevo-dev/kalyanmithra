import { ComingSoon } from "@/components/ui/ComingSoon";
import { blogPosts, latestArticles } from "@/data/home";

// Every placeholder URL the site links to, so a static (GitHub Pages) build can pre-render them.
export function generateStaticParams() {
  const roots = [
    "login", "register", "stories", "blog", "assisted", "membership", "about", "contact",
    "family-profiles", "our-story", "privacy", "refund-policy", "safety", "terms",
  ];
  const posts = [...blogPosts, ...latestArticles]
    .map((p) => (p as { slug?: string }).slug)
    .filter((s): s is string => !!s);
  return [...roots.map((r) => ({ slug: [r] })), ...[...new Set(posts)].map((s) => ({ slug: ["blog", s] }))];
}

const titles: Record<string, string> = {
  login: "Login",
  register: "Register Free",
  profiles: "Browse Profiles",
  stories: "Success Stories",
  blog: "Wedding Blog",
  assisted: "KalyanMithra Assist",
  membership: "Membership Plans",
};

const notes: Record<string, string> = {
  login: "Secure login with WhatsApp / SMS OTP is coming in Phase 2.",
  register: "Free registration with mobile OTP verification is coming in Phase 2.",
};

function toTitle(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default async function PlaceholderPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const root = slug[0];
  const last = slug[slug.length - 1];
  const title = slug.length > 1 ? toTitle(last) : titles[root] ?? toTitle(root);
  return <ComingSoon title={title} note={notes[root]} />;
}
