import { getContent } from "@/lib/content";
import { exists } from "@/lib/assets";

export default async function Brands() {
  const { BRANDS } = await getContent();
  const items = BRANDS.items;
  const row = (dup) => items.map((b, i) => (
    <li key={`${dup}${i}`} aria-hidden={dup ? true : undefined} className="flex h-10 shrink-0 items-center px-7">
      {exists(b.logo) ? <img src={b.logo} alt={dup ? "" : b.name} height="40" loading="lazy" decoding="async" className="h-10 w-auto max-w-[140px] object-contain" /> : <span className="whitespace-nowrap text-[22px] font-extrabold tracking-[.12em] text-[#8a8780]">{b.name}</span>}
    </li>
  ));
  return (
    <section id="brands" aria-labelledby="brands-h" className="cv overflow-hidden bg-cream py-8 text-center">
      <div className="wrap rv">
        <h2 id="brands-h" className="text-[21px] font-bold">{BRANDS.title}</h2>
        <p className="mt-1 text-[14.5px] text-muted">{BRANDS.sub}</p>
      </div>
      <div className="brands-mask mt-5">
        <ul className="marquee brands-track" style={{ animationDuration: `${Math.max(20, items.length * 3)}s` }}>
          {row(0)}{row(1)}
        </ul>
      </div>
    </section>
  );
}