import { getContent } from "@/lib/content";

export default async function Footer() {
  const { SITE, FOOTER } = await getContent();
  return (
    <footer className="bg-sand py-9 text-center">
      <p className="text-[18px] font-bold">{SITE.name}</p>
      <p className="mt-2 text-[15px] text-muted">{FOOTER.text}</p>
      <p className="mt-5 text-[13px] font-medium text-muted">{SITE.copyright}</p>
    </footer>
  );
}
