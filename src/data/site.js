/* ==========================================================================
   SINGLE SOURCE OF TRUTH
   Every text, link, number, image path and section toggle of the website lives here.
   The future dashboard only needs to read/write this one object.
   ========================================================================== */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tarikadel.vercel.app",
  lang: "en",
  dir: "ltr",
  locale: "en_US",
  name: "Tariq Adel",
  role: "UGC Creator & Model",
  tagline: "Content Creator | UGC Creator | Model",
  city: "Cairo",
  country: "EG",
  countryName: "Egypt",
  title: "Tariq Adel | UGC Creator & Model in Cairo, Egypt",
  description:
    "Tariq Adel is a Cairo-based UGC creator and model producing natural, high-converting UGC videos, product reviews and editorial visuals for lifestyle, fashion, food and tech brands.",
  keywords: [
    "UGC creator Egypt",
    "UGC creator Cairo",
    "male model Cairo",
    "content creator Egypt",
    "product review videos",
    "brand ambassador Egypt",
    "lifestyle influencer Cairo",
    "Tariq Adel",
  ],
  themeColor: "#fef9ef",
  ogImage: "/og.jpg",
  copyright: "© 2025 Tariq Adel. All rights reserved.",
};

export const CONTACT_LINKS = {
  whatsapp: "201000000000", // TODO: digits only with country code
  whatsappText: "Hi Tariq, I'd like to talk about a UGC campaign.",
  instagram: "https://www.instagram.com/", // TODO
  tiktok: "https://www.tiktok.com/", // TODO
};
// Social buttons in the contact section. icon: facebook | instagram | tiktok | youtube | x | linkedin | snapchat | link
export const SOCIALS = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/" }, // TODO
  { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" }, // TODO
  { icon: "facebook", label: "Facebook", url: "https://www.facebook.com/" }, // TODO
];
// Order here = order on the page. Set `on: false` to hide a section.
export const SECTIONS = [
  { id: "hero", on: true },
  { id: "brands", on: true },
  { id: "stats", on: true },
  { id: "about", on: true },
  { id: "work", on: true },
  { id: "services", on: true },
  { id: "reviews", on: true },
  { id: "contact", on: true },
];

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  image: "/images/hero.webp",
  alt: "Tariq Adel, UGC creator and model, sipping coffee at a Cairo café",
  chips: [
    {
      text: "Cairo, Egypt • Open for Collabs",
      icon: "dot",
      cls: "left-5 top-[86px]",
    },
    { text: "2+ Years Experience", icon: "check", cls: "left-3 top-[126px]" },
    { text: "20+ Partner Brands", icon: "heart", cls: "right-3 top-[165px]" },
  ],
  title: "Turning Ideas Into Visual Stories",
  text: "UGC creator and model who turns ideas into content that sells.",
  primary: {
    label: "Work With Me",
    text: "Hi Tariq, I'd like to work with you.",
  },
  secondary: { label: "View My Work", href: "#work" },
  tiles: [
    { label: "UGC", icon: "video", tone: "green", href: "#work" },
    { label: "Modeling", icon: "camera", tone: "rust", href: "#work" },
    { label: "Reviews", icon: "review", tone: "green", href: "#reviews" },
    { label: "Lifestyle", icon: "sun", tone: "rust", href: "#work" },
  ],
};

export const BRANDS = {
  title: "Trusted by Brands",
  sub: "Brands I've created content for",
  // logo: optional image in /public/images/brands (shown grayscale). Without it the name is shown as text.
  items: [
    { name: "Accessories hub", logo: "/images/brands/1.webp" },
    { name: "Balqes honey ", logo: "/images/brands/2.webp" },
    { name: "Bionnex ", logo: "/images/brands/3.webp" },
    { name: "Breadfast", logo: "/images/brands/4.webp" },
    { name: "Capp", logo: "/images/brands/5.webp" },
    { name: "Coterie", logo: "/images/brands/6.webp" },
    { name: "Dott", logo: "/images/brands/7.webp" },
    { name: "For u", logo: "/images/brands/8.webp" },
    { name: "Gdoux", logo: "/images/brands/9.webp" },
    { name: "Hasooon", logo: "/images/brands/10.webp" },
    { name: "Healthy and tasty", logo: "/images/brands/11.webp" },
    { name: "Kemet", logo: "/images/brands/12.webp" },
    { name: "M&A automotive", logo: "/images/brands/13.webp" },
    { name: "Motevia", logo: "/images/brands/14.webp" },
    { name: "Mr beard", logo: "/images/brands/15.webp" },
    { name: "One bond", logo: "/images/brands/16.webp" },
    { name: "Organic nation", logo: "/images/brands/17.webp" },
    { name: "Taghreed accessories", logo: "/images/brands/18.webp" },
    { name: "Tiger", logo: "/images/brands/19.webp" },
    { name: "Zero", logo: "/images/brands/20.webp" },
  ],
};

export const STATS = [
  { value: "2+", label: "Years Active", icon: "calendar", tone: "green" },
  { value: "20+", label: "Global Brands", icon: "globe", tone: "rust" },
  { value: "150+", label: "Videos Delivered", icon: "clap", tone: "green" },
  { value: "4.8M+", label: "Organic Views", icon: "eye", tone: "rust" },
];

export const ABOUT = {
  eyebrow: "ABOUT ME",
  image: "/images/hero.webp",
  alt: "Portrait of Tariq Adel",
  text: "Hey, I'm Tariq! Based in Cairo, I partner with lifestyle, fashion, and tech brands to craft scroll-stopping UGC and editorial visuals. My focus is simple: natural, relatable storytelling that feels like a recommendation from a friend—and converts like a campaign.",
};

export const WORK = {
  eyebrow: "PORTFOLIO",
  title: "Selected Work",
  filters: [
    { id: "all", label: "All" },
    { id: "lifestyle", label: "Lifestyle" },
    { id: "fashion", label: "Fashion" },
    { id: "food", label: "Food & Cafes" },
    { id: "tech", label: "Tech & Gadgets" },
  ],
  initial: 4,
  more: "Show More",
  less: "Show Less",
  // cover: image in /public (optional) · video: mp4 to play inside the site (optional) · href: external link (optional)
  items: [
    {
      id: "w1",
      cat: "fashion",
      label: "Fashion",
      tone: "green",
      views: "142K",
      cover: "/images/works/accessories-hub.webp",
      video: "/videos/Accessories hub.mov",
      href: "",
    },
    {
      id: "w2",
      cat: "food",
      label: "Food & Cafes",
      tone: "rust",
      views: "285K",
      cover: "/images/works/balqes-honey.webp",
      video: "/videos/Balqes honey.mov",
      href: "",
    },
    {
      id: "w3",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "190K",
      cover: "/images/works/bionnex.webp",
      video: "/videos/Bionnex.mov",
      href: "",
    },
    {
      id: "w4",
      cat: "food",
      label: "Food & Cafes",
      tone: "rust",
      views: "310K",
      cover: "/images/works/breadfast.webp",
      video: "/videos/Breadfast.mov",
      href: "",
    },
    {
      id: "w5",
      cat: "fashion",
      label: "Fashion",
      tone: "green",
      views: "98K",
      cover: "/images/works/capp-2.webp",
      video: "/videos/Capp 2.mov",
      href: "",
    },
    {
      id: "w6",
      cat: "fashion",
      label: "Fashion",
      tone: "rust",
      views: "220K",
      cover: "/images/works/capp.webp",
      video: "/videos/Capp.mov",
      href: "",
    },
    {
      id: "w7",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "115K",
      cover: "/images/works/coterie.webp",
      video: "/videos/Coterie.mov",
      href: "",
    },
    {
      id: "w8",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "164K",
      cover: "/images/works/for-u.webp",
      video: "/videos/For u.mov",
      href: "",
    },
    {
      id: "w9",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "128K",
      cover: "/images/works/gdoux.webp",
      video: "/videos/Gdoux.mov",
      href: "",
    },
    {
      id: "w10",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "175K",
      cover: "/images/works/hasooon.webp",
      video: "/videos/Hasooon.mov",
      href: "",
    },
    {
      id: "w11",
      cat: "food",
      label: "Food & Cafes",
      tone: "green",
      views: "205K",
      cover: "/images/works/healthy-and-tasty.webp",
      video: "/videos/Healthy and tasty.mov",
      href: "",
    },
    {
      id: "w12",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "134K",
      cover: "/images/works/kemet-2.webp",
      video: "/videos/Kemet 2.mov",
      href: "",
    },
    {
      id: "w13",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "152K",
      cover: "/images/works/kemet.webp",
      video: "/videos/Kemet.mov",
      href: "",
    },
    {
      id: "w14",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "189K",
      cover: "/images/works/lily.webp",
      video: "/videos/Lily.mov",
      href: "",
    },
    {
      id: "w15",
      cat: "tech",
      label: "Tech & Gadgets",
      tone: "green",
      views: "240K",
      cover: "/images/works/m-a-automotive.webp",
      video: "/videos/M&A automotive.mov",
      href: "",
    },
    {
      id: "w16",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "110K",
      cover: "/images/works/motevia.webp",
      video: "/videos/Motevia.mov",
      href: "",
    },
    {
      id: "w17",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "260K",
      cover: "/images/works/mr-beard.webp",
      video: "/videos/Mr beard.mov",
      href: "",
    },
    {
      id: "w18",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "198K",
      cover: "/images/works/mr-beard-2.webp",
      video: "/videos/Mr beard 2.mov",
      href: "",
    },
    {
      id: "w19",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "green",
      views: "212K",
      cover: "/images/works/mr-beard-3.webp",
      video: "/videos/Mr beard 3.mov",
      href: "",
    },
    {
      id: "w20",
      cat: "tech",
      label: "Tech & Gadgets",
      tone: "rust",
      views: "145K",
      cover: "/images/works/one-bond-2.webp",
      video: "/videos/One bond 2.mov",
      href: "",
    },
    {
      id: "w21",
      cat: "tech",
      label: "Tech & Gadgets",
      tone: "green",
      views: "130K",
      cover: "/images/works/one-bond.webp",
      video: "/videos/One bond.mov",
      href: "",
    },
    {
      id: "w22",
      cat: "food",
      label: "Food & Cafes",
      tone: "rust",
      views: "168K",
      cover: "/images/works/palm-oil.webp",
      video: "/videos/Palm oil.mov",
      href: "",
    },
    {
      id: "w23",
      cat: "fashion",
      label: "Fashion",
      tone: "green",
      views: "177K",
      cover: "/images/works/taghreed-accessories.webp",
      video: "/videos/Taghreed accessories.mov",
      href: "",
    },
    {
      id: "w24",
      cat: "lifestyle",
      label: "Lifestyle",
      tone: "rust",
      views: "155K",
      cover: "/images/works/zero.webp",
      video: "/videos/Zero.mov",
      href: "",
    },
  ],
};

export const SERVICES = {
  eyebrow: "SERVICES",
  title: "What I Create",
  items: [
    {
      icon: "video",
      tone: "green",
      title: "UGC Videos",
      text: "High-converting vertical videos shot natural and relatable.",
    },
    {
      icon: "box",
      tone: "rust",
      title: "Unboxings & Hauls",
      text: "Authentic first-look reactions that build trust.",
    },
    {
      icon: "review",
      tone: "rust",
      title: "Product Reviews",
      text: "Honest, relatable demos your audience believes.",
    },
    {
      icon: "camera",
      tone: "rust",
      title: "Modeling Shoots",
      text: "Lifestyle and fashion photography for campaigns.",
    },
    {
      icon: "mega",
      tone: "green",
      title: "Brand Ambassador",
      text: "Long-term partnerships that feel like a recommendation.",
    },
    {
      icon: "phone",
      tone: "green",
      title: "Social Content",
      text: "Reels and TikToks made to stop the scroll.",
    },
  ],
};

export const REVIEWS = {
  eyebrow: "CLIENT LOVE",
  title: "Kind Words",
  // sample reviews — replace with real client feedback
  items: [
    {
      quote:
        "Tariq nailed our brief on the first try. His natural delivery and warm lighting boosted our ROAS by 2.4× within the first week.",
      name: "Salma Hassan",
      brand: "Sands Skincare",
      initial: "S",
      tone: "green",
    },
    {
      quote:
        "Super professional and easy to work with. He turned around polished photos and videos faster than we expected, and the engagement showed it.",
      name: "Karim Nabil",
      brand: "Urban Threads",
      initial: "K",
      tone: "rust",
    },
    {
      quote:
        "Our café content finally feels real. Tariq's reels brought in new customers every single week.",
      name: "Dina Samir",
      brand: "Brew Lab Cafe",
      initial: "D",
      tone: "green",
    },
  ],
};

export const CTA = {
  eyebrow: "GET IN TOUCH",
  title: "Let's create something together",
  text: "Available for UGC campaigns, brand ambassadorships, and modeling shoots in Cairo & worldwide.",
  whatsapp: "Message on WhatsApp",
  instagram: "Instagram",
  tiktok: "TikTok",
};

export const FOOTER = { text: "UGC Creator & Model • Cairo, Egypt" };

export const DEFAULTS = { SITE, CONTACT_LINKS, SOCIALS, SECTIONS, NAV, HERO, BRANDS, STATS, ABOUT, WORK, SERVICES, REVIEWS, CTA, FOOTER };
