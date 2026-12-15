// Local sample data for the Phase 1 homepage.
// All names, IDs and stories below are fictional placeholders.

const img = (name: string) => `/images/${name}`;

export const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Browse Profiles",
    href: "/profiles",
    children: [
      { label: "Brides", href: "/profiles?type=brides" },
      { label: "Grooms", href: "/profiles?type=grooms" },
      { label: "NRI Profiles", href: "/profiles?type=nri" },
      { label: "Professionals", href: "/profiles?type=professionals" },
    ],
  },
  { label: "Success Stories", href: "/stories" },
  {
    label: "Wedding Blog",
    href: "/blog",
    children: [
      { label: "Relationship Advice", href: "/blog?category=relationship-advice" },
      { label: "Marriage Preparation", href: "/blog?category=marriage-preparation" },
      { label: "Wedding Planning", href: "/blog?category=wedding-planning" },
      { label: "First Meeting Tips", href: "/blog?category=first-meeting" },
    ],
  },
];

export const searchOptions = {
  lookingFor: ["Bride", "Groom"],
  age: ["18 – 22", "23 – 26", "27 – 30", "31 – 35", "36 – 40", "41 – 50", "50+"],
  religion: ["Hindu", "Muslim", "Christian", "Sikh", "Jain", "Buddhist", "Parsi", "No preference"],
  community: [
    "Brahmin", "Nair", "Ezhava", "Reddy", "Kamma", "Iyer", "Iyengar", "Maratha", "Rajput",
    "Agarwal", "Khatri", "Jat", "Syrian Christian", "Latin Catholic", "Sunni", "Any community",
  ],
  location: [
    "Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh", "Telangana", "Maharashtra",
    "Delhi NCR", "Gujarat", "Punjab", "West Bengal", "Rajasthan", "Abroad (NRI)",
  ],
};

export const profileCategories = [
  { title: "Brides", count: "1,24,560 profiles", image: img("bride-kerala.png"), href: "/profiles?type=brides", position: "50% 20%" },
  { title: "Grooms", count: "1,18,230 profiles", image: img("couple-royal.png"), href: "/profiles?type=grooms", position: "25% 20%" },
  { title: "Professionals", count: "48,910 profiles", image: img("portrait-evening.png"), href: "/profiles?type=professionals", position: "50% 25%" },
  { title: "Doctors", count: "12,480 profiles", image: img("bride-pink-saree.png"), href: "/profiles?type=doctors", position: "50% 15%" },
  { title: "Engineers", count: "36,720 profiles", image: img("couple-traditional.png"), href: "/profiles?type=engineers", position: "40% 20%" },
  { title: "Business Owners", count: "21,340 profiles", image: img("couple-sunset.png"), href: "/profiles?type=business", position: "70% 20%" },
  { title: "NRIs", count: "18,650 profiles", image: img("couple-sikh.png"), href: "/profiles?type=nri", position: "50% 25%" },
];

export const steps = [
  {
    title: "Create Your Profile",
    text: "Register free in minutes. Add your details, family background and partner preferences.",
  },
  {
    title: "Discover Your Matches",
    text: "Browse verified profiles and receive daily suggestions tailored to what matters to you.",
  },
  {
    title: "Connect & Begin Your Journey",
    text: "Send interests, chat securely with accepted matches and involve your family at every step.",
  },
];

export const successStories = [
  {
    couple: "Ananya & Rohit",
    city: "Bengaluru",
    married: "Married Feb 2026",
    image: img("couple-laughing.png"),
    story: "We matched on our shared love for travel. Six months and two family dinners later, we said yes to forever.",
  },
  {
    couple: "Meera & Arjun",
    city: "Kochi",
    married: "Married Nov 2025",
    image: img("couple-traditional.png"),
    story: "Our parents connected first through KalyanMithra. One coffee became a hundred conversations — the rest is history.",
  },
  {
    couple: "Kavya & Vikram",
    city: "Chennai",
    married: "Married Jan 2026",
    image: img("couple-sunset.png"),
    story: "The detailed family profiles made everything easy. We knew within a few calls that we'd found the one.",
  },
  {
    couple: "Simran & Karan",
    city: "Jaipur",
    married: "Married Dec 2025",
    image: img("couple-night.png"),
    story: "Verified profiles gave our families confidence. Today we are planning our first anniversary together.",
  },
  {
    couple: "Harleen & Jasdeep",
    city: "Toronto · Amritsar",
    married: "Married Sep 2025",
    image: img("couple-sikh.png"),
    story: "Across two continents, KalyanMithra brought us together. Our NRI journey felt personal from day one.",
  },
  {
    couple: "Priya & Aditya",
    city: "Pune",
    married: "Married Mar 2026",
    image: img("couple-garden.webp"),
    story: "The match suggestions were spot on. We met at a temple, our families met at our home — it just felt right.",
  },
];

export const blogPosts = [
  {
    slug: "communication-before-marriage",
    category: "Relationship Advice",
    title: "Building Honest Communication Before You Say Yes",
    excerpt: "Simple conversation habits that help you understand each other's values early.",
    image: img("bride-pink-drape.png"),
  },
  {
    slug: "marriage-preparation-checklist",
    category: "Marriage Preparation",
    title: "The Complete Marriage Preparation Checklist",
    excerpt: "From finances to family expectations — what to discuss before the big day.",
    image: img("bride-maroon.webp"),
  },
  {
    slug: "wedding-planning-timeline",
    category: "Wedding Planning",
    title: "A 12-Month Wedding Planning Timeline That Works",
    excerpt: "Plan venues, outfits and rituals without the last-minute stress.",
    image: img("couple-royal.png"),
  },
  {
    slug: "families-and-relationships",
    category: "Family & Relationships",
    title: "Bringing Two Families Together, Gracefully",
    excerpt: "How to respect traditions on both sides while starting your own.",
    image: img("couple-traditional.png"),
  },
  {
    slug: "first-meeting-tips",
    category: "First Meeting Tips",
    title: "Your First Meeting: What to Ask and What to Avoid",
    excerpt: "Thoughtful questions that make a first meeting comfortable and meaningful.",
    image: img("portrait-red.png"),
  },
  {
    slug: "partner-compatibility",
    category: "Partner Compatibility",
    title: "Beyond Horoscopes: Understanding True Compatibility",
    excerpt: "Lifestyle, goals and values — the factors that matter for a lasting bond.",
    image: img("bride-lehenga-brown.png"),
  },
  {
    slug: "marriage-success-stories",
    category: "Marriage Success Stories",
    title: "Five Couples Share What Made Their Match Work",
    excerpt: "Real lessons on patience, trust and finding the right person.",
    image: img("couple-garden.webp"),
  },
];

export const latestArticles = [
  {
    slug: "modern-indian-wedding-traditions",
    category: "Traditions",
    title: "Modern Couples, Timeless Rituals: Reimagining Indian Wedding Traditions",
    excerpt: "How today's couples are blending heritage ceremonies with personal touches that tell their own story.",
    date: "12 December 2026",
    image: img("couple-confetti.png"),
  },
  {
    slug: "kerala-bridal-looks",
    category: "Bridal Fashion",
    title: "Kasavu to Kanjeevaram: South Indian Bridal Looks We Love",
    date: "08 December 2026",
    image: img("bride-kerala.png"),
  },
  {
    slug: "pre-wedding-shoot-ideas",
    category: "Photography",
    title: "Pre-Wedding Shoot Ideas for Every Kind of Couple",
    date: "04 December 2026",
    image: img("couple-garden.webp"),
  },
  {
    slug: "lehenga-colour-trends",
    category: "Bridal Fashion",
    title: "Beyond Red: Lehenga Colour Trends for 2027 Brides",
    date: "29 November 2026",
    image: img("bride-lehenga-brown.png"),
  },
  {
    slug: "nri-matrimony-guide",
    category: "NRI Matrimony",
    title: "A Practical Guide to Finding a Partner as an NRI",
    date: "24 November 2026",
    image: img("couple-sikh.png"),
  },
];

export type Profile = {
  id: string;
  gender: "bride" | "groom";
  age: number;
  height: string;
  education: string;
  profession: string;
  location: string;
  community: string;
  image: string;
  position: string;
  religion: string;
  motherTongue: string;
  /** Category keys used by /profiles?type=… */
  tags: ProfileCategoryKey[];
  about: string;
};

export type ProfileCategoryKey =
  | "brides" | "grooms" | "nri" | "professionals" | "doctors" | "engineers" | "business";

/** Filter tabs on /profiles (keys match the links in the header and Explore Profiles). */
export const profileFilters: { key: "all" | ProfileCategoryKey; label: string }[] = [
  { key: "all", label: "All Profiles" },
  { key: "brides", label: "Brides" },
  { key: "grooms", label: "Grooms" },
  { key: "nri", label: "NRIs" },
  { key: "professionals", label: "Professionals" },
  { key: "doctors", label: "Doctors" },
  { key: "engineers", label: "Engineers" },
  { key: "business", label: "Business Owners" },
];

type ProfileSeed = Omit<Profile, "tags"> & { tags: Exclude<ProfileCategoryKey, "brides" | "grooms">[] };

const seeds: ProfileSeed[] = [
  { id: "KM104582", gender: "bride", age: 26, height: "5'4\"", education: "MBA, Finance", profession: "Investment Analyst", location: "Kochi, Kerala", community: "Nair", religion: "Hindu", motherTongue: "Malayalam", image: img("bride-kerala.png"), position: "50% 20%", tags: ["professionals"], about: "Calm, family-oriented and ambitious. I enjoy Carnatic music, travel and weekend cooking with my mother." },
  { id: "KM207341", gender: "groom", age: 29, height: "5'11\"", education: "B.Tech, Computer Science", profession: "Software Architect", location: "Bengaluru, Karnataka", community: "Reddy", religion: "Hindu", motherTongue: "Telugu", image: img("couple-sunset.png"), position: "80% 20%", tags: ["engineers", "professionals"], about: "I build products for a living and love long drives, cricket and trying new cuisines." },
  { id: "KM118906", gender: "bride", age: 27, height: "5'3\"", education: "MBBS, MD", profession: "Doctor", location: "Hyderabad, Telangana", community: "Syrian Christian", religion: "Christian", motherTongue: "Malayalam", image: img("bride-maroon.webp"), position: "50% 15%", tags: ["doctors", "professionals"], about: "Paediatrician who values kindness and honesty. Looking for a partner who respects both career and family." },
  { id: "KM230457", gender: "groom", age: 31, height: "6'0\"", education: "CA", profession: "Chartered Accountant", location: "Mumbai, Maharashtra", community: "Agarwal", religion: "Hindu", motherTongue: "Hindi", image: img("couple-garden.webp"), position: "20% 15%", tags: ["professionals"], about: "Partner at a mid-size CA firm. Fitness enthusiast, early riser and a big believer in joint family values." },
  { id: "KM126713", gender: "bride", age: 25, height: "5'5\"", education: "B.Des, Fashion", profession: "Fashion Designer", location: "Jaipur, Rajasthan", community: "Rajput", religion: "Hindu", motherTongue: "Hindi", image: img("bride-lehenga-brown.png"), position: "50% 15%", tags: ["business", "professionals"], about: "Run my own bridal couture label. Creative, cheerful and close to my family." },
  { id: "KM131095", gender: "bride", age: 28, height: "5'6\"", education: "M.Arch", profession: "Architect", location: "Pune, Maharashtra", community: "Maratha", religion: "Hindu", motherTongue: "Marathi", image: img("bride-pink-saree.png"), position: "50% 15%", tags: ["professionals"], about: "Architect who loves heritage buildings, books and morning walks. Looking for a grounded, kind partner." },
  { id: "KM252034", gender: "groom", age: 32, height: "5'11\"", education: "MBA, IIM", profession: "Business Owner", location: "Ahmedabad, Gujarat", community: "Jain", religion: "Jain", motherTongue: "Gujarati", image: img("couple-royal.png"), position: "20% 15%", tags: ["business"], about: "Second-generation entrepreneur in textiles. Vegetarian, spiritual and fond of travel." },
  { id: "KM241188", gender: "groom", age: 30, height: "5'10\"", education: "M.S., Data Science", profession: "Data Scientist", location: "London, UK", community: "Iyer", religion: "Hindu", motherTongue: "Tamil", image: img("couple-traditional.png"), position: "30% 20%", tags: ["nri", "engineers", "professionals"], about: "Settled in London for six years, planning to stay abroad. Love Carnatic music and hiking." },
  { id: "KM139420", gender: "bride", age: 29, height: "5'4\"", education: "BDS, MDS", profession: "Dentist", location: "Dubai, UAE", community: "Latin Catholic", religion: "Christian", motherTongue: "Malayalam", image: img("bride-pink-drape.png"), position: "50% 15%", tags: ["nri", "doctors", "professionals"], about: "Orthodontist in Dubai, open to relocating. Warm, organised and love baking." },
  { id: "KM263311", gender: "groom", age: 33, height: "5'9\"", education: "MBBS, DM Cardiology", profession: "Cardiologist", location: "Kochi, Kerala", community: "Ezhava", religion: "Hindu", motherTongue: "Malayalam", image: img("couple-night.png"), position: "75% 20%", tags: ["doctors", "professionals"], about: "Consultant cardiologist. Value simplicity, family time and quiet evenings with music." },
  { id: "KM144876", gender: "bride", age: 26, height: "5'2\"", education: "B.E., Electronics", profession: "Software Engineer", location: "Chennai, Tamil Nadu", community: "Iyengar", religion: "Hindu", motherTongue: "Tamil", image: img("portrait-evening.png"), position: "50% 20%", tags: ["engineers", "professionals"], about: "Engineer at a product company, trained Bharatanatyam dancer. Looking for a supportive, educated partner." },
  { id: "KM270552", gender: "groom", age: 34, height: "6'1\"", education: "B.Com, Hospitality", profession: "Restaurant Group Owner", location: "Toronto, Canada", community: "Jat Sikh", religion: "Sikh", motherTongue: "Punjabi", image: img("couple-sikh.png"), position: "30% 20%", tags: ["nri", "business"], about: "Run a family restaurant group in Toronto. Big family, bigger heart — looking for someone to share it with." },
];

// Photos stay blurred until login — mirrors real matrimony privacy behaviour,
// and keeps sample data from being tied to identifiable people.
export const allProfiles: Profile[] = seeds.map((p) => ({
  ...p,
  tags: [p.gender === "bride" ? "brides" : "grooms", ...p.tags],
}));

export const featuredProfiles: Profile[] = allProfiles.slice(0, 8);

export const getProfile = (id: string) => allProfiles.find((p) => p.id === id);

export const instagramGrid = [
  img("couple-confetti.png"),
  img("bride-kerala.png"),
  img("couple-laughing.png"),
  img("bride-pink-saree.png"),
  img("couple-sikh.png"),
  img("bride-maroon.webp"),
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Our Story", href: "/our-story" },
      { label: "Success Stories", href: "/stories" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Browse Brides", href: "/profiles?type=brides" },
      { label: "Browse Grooms", href: "/profiles?type=grooms" },
      { label: "Matrimonial Search", href: "/search" },
      { label: "Membership Plans", href: "/membership" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Safety Guidelines", href: "/safety" },
    ],
  },
  {
    title: "For Families",
    links: [
      { label: "Parent Registration", href: "/register?by=parent" },
      { label: "Family Profiles", href: "/family-profiles" },
      { label: "Matrimonial Assistance", href: "/assisted" },
    ],
  },
];
