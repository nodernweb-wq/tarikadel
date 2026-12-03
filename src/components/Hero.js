import { getContent } from "@/lib/content";
import { wa } from "@/lib/utils";
import Img from "./Img";
import Icon from "./Icon";

const chipIcon = { dot: "text-green h-3 w-3", check: "text-green h-5 w-5", heart: "text-rust h-5 w-5" };

export default async function Hero() {
  const { HERO, CONTACT_LINKS } = await getContent();
  return (
    <section id="top" className="relative h-[calc(100vh-64px)] h-[calc(100svh-64px)] min-h-[600px] overflow-hidden bg-[#2b2a24]">
      <div className="hero-img absolute inset-0 lg:left-auto lg:w-[60%] lg:[mask-image:linear-gradient(90deg,transparent,#000_35%)]"><Img src={HERO.image} alt={HERO.alt} priority sizes="100vw" quality={78} className="object-[62%_58%] lg:object-[50%_38%]" /></div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_22%,transparent_45%,rgba(0,0,0,.72))]" />

      <div className="wrap pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-full lg:block">
        {HERO.chips.map((c, i) => (
          <span key={c.text} className={`chip-l absolute ${i === 0 ? "left-8 top-[96px]" : i === 1 ? "left-8 top-[150px]" : "right-8 top-[110px]"}`} style={{ "--i": i }}>
            <span className="chip-float flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2 text-[13px] font-semibold shadow-soft backdrop-blur" style={{ "--i": i }}><Icon n={c.icon} className={chipIcon[c.icon]} />{c.text}</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 lg:hidden" aria-hidden={false}>
        {HERO.chips.map((c, i) => (
          <span key={c.text} className={`${i === 2 ? "chip-r" : "chip-l"} absolute ${c.cls}`} style={{ "--i": i }}>
            <span className="chip-float flex items-center gap-2 rounded-full bg-cream/90 px-3.5 py-2 text-[13px] font-semibold shadow-soft backdrop-blur" style={{ "--i": i }}><Icon n={c.icon} className={chipIcon[c.icon]} />{c.text}</span>
          </span>
        ))}
      </div>

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-5">
        <div className="hero-card max-w-[560px] rounded-3xl border border-white/25 bg-[rgba(190,180,165,.55)] px-5 py-4 text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl lg:px-7 lg:py-6">
          <h1 className="text-[18px] font-bold leading-snug text-[#1c1a17] sm:text-2xl lg:text-[2.1rem] lg:leading-tight lg:text-white">{HERO.title}</h1>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4a463e] lg:text-[16px] lg:text-white/90">{HERO.text}</p>
        </div>
        <div className="up mt-3.5 grid grid-cols-[1fr_1fr] gap-3 lg:max-w-[560px]" style={{ "--i": 3 }}>
          <a href={wa(CONTACT_LINKS, HERO.primary.text)} rel="noopener" className="btn btn-green !h-[50px] !px-3 !text-[15px]">{HERO.primary.label}<Icon n="arrow" className="h-4 w-4" /></a>
          <a href={HERO.secondary.href} className="btn btn-cream !h-[50px] !px-3 !text-[15px]">{HERO.secondary.label}</a>
        </div>
        <ul className="up mt-4 flex items-start justify-between lg:max-w-[560px] lg:justify-start lg:gap-10" style={{ "--i": 5 }}>
          {HERO.tiles.map((t) => (
            <li key={t.label}><a href={t.href} className="group flex w-[72px] flex-col items-center gap-1.5 text-[12.5px] font-semibold text-white">
              <span className={`grid h-10 w-10 place-items-center rounded-full bg-cream transition duration-500 group-hover:-translate-y-1 group-hover:scale-110 tone-${t.tone}`}><Icon n={t.icon} className="h-[19px] w-[19px]" /></span>{t.label}
            </a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
