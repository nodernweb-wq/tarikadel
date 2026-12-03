import localFont from "next/font/local";
import "./globals.css";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { DEFAULTS } from "@/data/site";

const sans = localFont({ src: "../fonts/jakarta.woff2", weight: "200 800", variable: "--f-sans", display: "swap", adjustFontFallback: false });

export async function generateMetadata() { return buildMetadata(await getContent()); }
export const viewport = { themeColor: DEFAULTS.SITE.themeColor, width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const c = await getContent();
  return (
    <html lang={c.SITE.lang} dir={c.SITE.dir} className={sans.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c)) }} />
        {children}
      </body>
    </html>
  );
}
