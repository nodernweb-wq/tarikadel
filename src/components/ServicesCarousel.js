"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";

export default function ServicesCarousel({ items }) {
  const ref = useRef(null);
  const [act, setAct] = useState(0);
  const cols = Math.ceil(items.length / 2);

  const onScroll = () => {
    const el = ref.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAct(Math.min(cols - 1, Math.max(0, Math.round((el.scrollLeft / (max || 1)) * (cols - 1)))));
  };
  const go = (i) => { const el = ref.current; if (el) el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / (cols - 1 || 1), behavior: "smooth" }); };

  return (
    <>
      <ul ref={ref} onScroll={onScroll} className="no-scrollbar mt-5 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col grid-rows-2 gap-3.5 overflow-x-auto px-6 pb-2 sm:auto-cols-[340px] lg:mx-auto lg:max-w-[1120px] lg:auto-cols-fr lg:grid-flow-row lg:grid-cols-3 lg:grid-rows-none lg:overflow-visible lg:px-8">
        {items.map((s) => (
          <li key={s.title} className="white-card flex snap-start items-center gap-4 p-4 transition duration-500 hover:-translate-y-1 hover:shadow-card lg:p-5">
            <span className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-sand tone-${s.tone}`}><Icon n={s.icon} className="h-6 w-6" /></span>
            <div className="min-w-0"><h3 className="text-[18px] font-bold leading-tight">{s.title}</h3><p className="mt-1 truncate text-[14.5px] text-muted lg:whitespace-normal">{s.text}</p></div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center gap-2 lg:hidden">
        {Array.from({ length: cols }, (_, i) => <button key={i} type="button" aria-label={`Services page ${i + 1}`} onClick={() => go(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === act ? "w-5 bg-green" : "w-1.5 bg-[#d3cdbf]"}`} />)}
      </div>
    </>
  );
}
