import { getContent } from "@/lib/content";
import { link } from "@/lib/utils";
import Icon from "./Icon";
import SocialIcon from "./SocialIcon";

export default async function Contact() {
  const { CTA, CONTACT_LINKS: L, SOCIALS } = await getContent();
  const socials = (SOCIALS || []).filter((x) => x.url);
  return (
    <section id="contact" aria-labelledby="cta-h" className="cv bg-cream py-12">
      <div className="wrap">
        <div className="rv mx-auto max-w-xl rounded-[28px] bg-white p-6 text-center shadow-card sm:p-10">
          <p className="eyebrow text-rust">{CTA.eyebrow}</p>
          <h2 id="cta-h" className="mt-2.5 text-[30px] font-extrabold leading-[1.15] tracking-[-.02em] sm:text-4xl">{CTA.title}</h2>
          <p className="mx-auto mt-3.5 max-w-sm text-[15.5px] leading-relaxed text-muted">{CTA.text}</p>
          <a href={link(L, "whatsapp")} rel="noopener" className="btn btn-green mt-6 !h-14 w-full"><Icon n="chat" className="h-5 w-5" />{CTA.whatsapp}</a>
          {socials.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {socials.map((x, i) => (
                <a key={i} href={x.url} target="_blank" rel="noopener noreferrer" className={`btn ${i % 2 ? "btn-sand" : "btn-rust"} !h-[52px] !px-3 [&:last-child:nth-child(odd)]:col-span-2`}><SocialIcon n={x.icon} className="h-5 w-5" />{x.label}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}