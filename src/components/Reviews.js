import { getContent } from "@/lib/content";
import Img from "./Img";

export default async function Reviews() {
  const { REVIEWS } = await getContent();
  return (
    <section id="reviews" aria-labelledby="rev-h" className="cv bg-sand py-12">
      <div className="wrap">
        <p className="eyebrow rv text-rust">{REVIEWS.eyebrow}</p>
        <h2 id="rev-h" className="h2 rv">{REVIEWS.title}</h2>
      </div>
      <ul className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 lg:mx-auto lg:max-w-[1120px] lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-8">
        {REVIEWS.items.map((r, i) => r.type === "image" ? (
          <li key={i} className="white-card relative aspect-[3/4] w-[84%] shrink-0 snap-start overflow-hidden sm:w-[360px] lg:w-auto">
            <Img src={r.image} alt={r.alt || `Review from ${r.name}`} sizes="(min-width:1024px) 360px, 84vw" icon="review" className="!object-contain" />
          </li>
        ) : (
          <li key={i} className="white-card flex w-[84%] shrink-0 snap-start flex-col justify-between p-6 sm:w-[360px] lg:w-auto">
            <p className="text-[18px] leading-[1.55]">“{r.quote}”</p>
            <div className="mt-5 flex items-center gap-3.5">
              <span className={`grid h-12 w-12 place-items-center rounded-full text-[17px] font-semibold text-cream bg-tone-${r.tone}`}>{r.initial}</span>
              <div><p className="text-[16.5px] font-bold leading-tight">{r.name}</p><p className="mt-0.5 text-[14.5px] text-muted">{r.brand}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}