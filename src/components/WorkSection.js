import { getContent } from "@/lib/content";
import Img from "./Img";
import Work from "./Work";

export default async function WorkSection() {
  const { WORK } = await getContent();
  const covers = Object.fromEntries(WORK.items.map((w) => [w.id, <Img key={w.id} src={w.cover} sizes="(min-width:1024px) 270px, 46vw" icon="video" />]));
  return (
    <section id="work" aria-labelledby="work-h" className="cv bg-sand py-12">
      <div className="wrap">
        <p className="eyebrow rv text-green">{WORK.eyebrow}</p>
        <h2 id="work-h" className="h2 rv">{WORK.title}</h2>
        <Work covers={covers} data={WORK} />
      </div>
    </section>
  );
}
