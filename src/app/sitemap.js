import { getContent } from "@/lib/content";
import { abs } from "@/lib/seo";

export default async function sitemap() { const { SITE, HERO } = await getContent(); return [{ url: SITE.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1, images: [abs(SITE, HERO.image)] }]; }
