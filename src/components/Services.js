import { getContent } from "@/lib/content";
import ServicesCarousel from "./ServicesCarousel";

export default async function Services() {
  const { SERVICES } = await getContent();
  return (
    <section id="services" aria-labelledby="srv-h" className="cv bg-cream py-12">
      <div className="wrap">
        <p className="eyebrow rv text-rust">{SERVICES.eyebrow}</p>
        <h2 id="srv-h" className="h2 rv">{SERVICES.title}</h2>
      </div>
      <ServicesCarousel items={SERVICES.items} />
    </section>
  );
}
