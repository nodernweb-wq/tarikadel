import { getContent } from "@/lib/content";
import Img from "./Img";

export default async function About() {
  const { ABOUT } = await getContent();
  return (
    <section id="about" aria-labelledby="about-h" className="cv bg-cream py-12">
      <div className="wrap lg:grid lg:grid-cols-[320px_1fr] lg:items-center lg:gap-14">
        <div className="rv relative mx-auto h-[140px] w-[140px] lg:h-[300px] lg:w-[300px]">
          <div className="relative h-full w-full overflow-hidden rounded-full border-[4px] border-white shadow-card"><Img src={ABOUT.image} alt={ABOUT.alt} sizes="300px" className="object-[40%_60%] scale-[1.35]" /></div>
        </div>
        <div className="mt-5 lg:mt-0">
          <p id="about-h" className="eyebrow rv text-rust lg:mt-0">{ABOUT.eyebrow}</p>
          <p className="rv mt-3 text-[18px] leading-[1.7] text-ink lg:text-[21px]">{ABOUT.text}</p>
        </div>
      </div>
    </section>
  );
}
