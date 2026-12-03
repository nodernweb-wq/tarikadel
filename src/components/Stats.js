import { getContent } from "@/lib/content";
import Icon from "./Icon";

export default async function Stats() {
  const { STATS } = await getContent();
  return (
    <section aria-label="Numbers" className="cv bg-sand py-9">
      <ul className="wrap grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
        {STATS.map((s, i) => (
          <li key={s.label} className="rv white-card p-5 transition duration-500 hover:-translate-y-1 hover:shadow-card" style={{ "--i": i }}>
            <span className={`grid h-10 w-10 place-items-center rounded-full bg-sand tone-${s.tone}`}><Icon n={s.icon} className="h-5 w-5" /></span>
            <div className="mt-4 text-[30px] font-extrabold leading-none">{s.value}</div>
            <div className="mt-2 text-[15px] text-muted">{s.label}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
