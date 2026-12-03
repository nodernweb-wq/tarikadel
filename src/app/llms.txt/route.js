import { getContent } from "@/lib/content";

// Plain-text summary for AI assistants / answer engines (GEO).
export async function GET() {
  const { SITE, ABOUT, SERVICES, STATS, WORK } = await getContent();
  const t = [
    `# ${SITE.name} – ${SITE.role} (${SITE.city}, ${SITE.countryName})`, `> ${SITE.description}`, "", `Website: ${SITE.url}`, "",
    "## About", ABOUT.text, "", "## Numbers", ...STATS.map((s) => `- ${s.label}: ${s.value}`), "",
    "## Services", ...SERVICES.items.map((s) => `- ${s.title}: ${s.text}`), "", "## Content niches", ...WORK.filters.filter((f) => f.id !== "all").map((f) => `- ${f.label}`),
  ].join("\n");
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
