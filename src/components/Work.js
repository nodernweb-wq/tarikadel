"use client";
import { useState } from "react";
import Icon from "./Icon";

// `covers` = {id: server-rendered <Img/>} so next/image stays on the server.
export default function Work({ covers, data: WORK }) {
  const [f, setF] = useState("all");
  const [all, setAll] = useState(false);
  const [playing, setPlaying] = useState(null);
  const list = WORK.items.filter((w) => f === "all" || w.cat === f);
  const shown = all ? list : list.slice(0, WORK.initial);

  return (
    <>
      <div role="tablist" aria-label="Filter work" className="no-scrollbar -mx-6 mt-5 flex gap-2.5 overflow-x-auto px-6 sm:mx-0 sm:px-0">
        {WORK.filters.map((t) => (
          <button key={t.id} role="tab" aria-selected={f === t.id} onClick={() => { setF(t.id); setAll(false); setPlaying(null); }}
            className={`h-[42px] shrink-0 rounded-full px-5 text-[14.5px] font-semibold transition duration-300 active:scale-95 ${f === t.id ? "bg-green text-cream" : "bg-white text-ink shadow-soft hover:-translate-y-0.5"}`}>{t.label}</button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
        {shown.map((w, i) => {
          const isPlay = playing === w.id && w.video;
          const inner = (
            <>
              {isPlay ? <video src={w.video} controls autoPlay playsInline className="absolute inset-0 z-10 h-full w-full bg-black object-cover" /> : covers[w.id]}
              {!isPlay && <>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
                {/* <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1.5 text-[12px] font-semibold"><Icon n="eye" className="h-3.5 w-3.5" />{w.views}</span> */}
                <span className="absolute left-1/2 top-[47%] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-ink shadow-soft transition duration-500 group-hover:scale-110"><Icon n="play" className="h-[17px] w-[17px]" /></span>
                <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11.5px] font-semibold text-cream bg-tone-${w.tone}`}>{w.label}</span>
              </>}
            </>
          );
          const cls = "group relative block aspect-[164/290] w-full overflow-hidden rounded-3xl bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-card";
          return (
            <li key={`${f}-${w.id}`} className="pop" style={{ "--i": i % 4 }}>
              {w.video ? <button type="button" aria-label={`Play ${w.label} video`} onClick={() => setPlaying(w.id)} className={`${cls} text-left`}>{inner}</button>
                : w.href ? <a href={w.href} target="_blank" rel="noopener noreferrer" aria-label={`${w.label} video`} className={cls}>{inner}</a>
                : <div className={cls}>{inner}</div>}
            </li>
          );
        })}
      </ul>

      {list.length > WORK.initial && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setAll(!all)} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold shadow-soft transition hover:-translate-y-0.5 active:scale-95">
            <Icon n="chev" className={`h-4 w-4 transition-transform duration-300 ${all ? "rotate-180" : ""}`} />{all ? WORK.less : WORK.more}
          </button>
        </div>
      )}
    </>
  );
}
