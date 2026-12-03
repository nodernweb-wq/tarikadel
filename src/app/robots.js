import { DEFAULTS } from "@/data/site";

export default function robots() {
  const { SITE } = DEFAULTS;
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, ...ai.map((userAgent) => ({ userAgent, allow: ["/", "/llms.txt"], disallow: ["/admin", "/api/"] }))], sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
