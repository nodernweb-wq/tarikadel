import { DEFAULTS } from "@/data/site";

export default function manifest() { const { SITE } = DEFAULTS; return { name: `${SITE.name} — ${SITE.role}`, short_name: SITE.name, description: SITE.description, lang: "en", start_url: "/", display: "standalone", background_color: SITE.themeColor, theme_color: SITE.themeColor, icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] }; }
