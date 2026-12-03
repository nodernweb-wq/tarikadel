export const abs = (SITE, p) => (!p ? "" : /^https?:/.test(p) ? p : SITE.url.replace(/\/$/, "") + encodeURI(p));

export function buildMetadata({ SITE }) {
  return {
  metadataBase: new URL(SITE.url),
  title: { absolute: SITE.title },
  description: SITE.description,
  keywords: SITE.keywords,
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: [{ url: abs(SITE, SITE.ogImage), alt: SITE.title }] },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [abs(SITE, SITE.ogImage)] },
  other: { "geo.region": "EG-C", "geo.placename": SITE.city },
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
  };
}

export function jsonLd({ SITE, HERO, SERVICES, CONTACT_LINKS: C, WORK, SOCIALS }) {
  const sameAs = (SOCIALS || []).map((x) => x.url).filter((u) => u && u.length > 30);
  const person = { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.name, jobTitle: SITE.role, url: SITE.url, image: abs(SITE, HERO.image), description: SITE.description, address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "EG" }, sameAs, knowsAbout: ["UGC content", "Product reviews", "Modeling", "Social media content", "Brand partnerships"] };
  const business = {
    "@type": ["ProfessionalService", "LocalBusiness"], "@id": `${SITE.url}/#business`, name: `${SITE.name} — ${SITE.role}`, url: SITE.url, image: abs(SITE, HERO.image), description: SITE.description,
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "EG" }, areaServed: [{ "@type": "City", name: SITE.city }, { "@type": "Country", name: "Egypt" }, "Worldwide"], founder: { "@id": `${SITE.url}/#person` }, sameAs, priceRange: "$$",
    telephone: C.whatsapp ? `+${C.whatsapp}` : undefined,
    hasOfferCatalog: { "@type": "OfferCatalog", name: SERVICES.title, itemListElement: SERVICES.items.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })) },
  };
  const videos = WORK.items.filter((w) => w.video && w.cover).map((w) => ({ "@type": "VideoObject", name: `${w.label} UGC video`, description: `${w.label} content by ${SITE.name}`, thumbnailUrl: abs(SITE, w.cover), contentUrl: abs(SITE, w.video), uploadDate: "2025-01-01" }));
  return { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "en", publisher: { "@id": `${SITE.url}/#person` } }, person, business, ...videos] };
}
