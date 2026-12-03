import { getContent } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Stats from "@/components/Stats";
import About from "@/components/About";
import WorkSection from "@/components/WorkSection";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const MAP = { hero: Hero, brands: Brands, stats: Stats, about: About, work: WorkSection, services: Services, reviews: Reviews, contact: Contact };

export default async function Page() {
  const { SITE, NAV, SECTIONS } = await getContent();
  return (
    <>
      <Nav SITE={SITE} NAV={NAV} />
      <main>{SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const C = MAP[s.id]; return <C key={s.id} />; })}</main>
      <Footer />
    </>
  );
}
