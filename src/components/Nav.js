"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function Nav({ SITE, NAV }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-head fixed inset-x-0 top-0 z-50 text-ink [@supports(animation-timeline:scroll())]:text-white">
      <div className="wrap flex h-[72px] items-start justify-between pt-3.5">
        <a href="#top" className="leading-tight" aria-label={SITE.name}>
          <span className="block text-[19px] font-bold tracking-tight">{SITE.name}</span>
          <span className="mt-0.5 block text-[12.5px] font-medium opacity-90">{SITE.tagline}</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 pt-2 lg:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-sm font-semibold opacity-90 transition hover:opacity-100">{n.label}</a>)}
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-cream text-ink shadow-soft transition active:scale-90 lg:hidden"><Icon n={open ? "close" : "menu"} className="h-6 w-6" /></button>
      </div>
      <div id="menu" className={`grid overflow-hidden bg-cream text-ink transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0">
          <nav aria-label="Mobile" className="wrap flex flex-col pb-3">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }} className={`border-t border-sand py-3.5 text-[17px] font-semibold transition duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{n.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
