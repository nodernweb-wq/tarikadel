import Image from "next/image";
import { exists } from "@/lib/assets";
import Icon from "./Icon";

// next/image (fill). Missing photo -> clean placeholder, never a broken image.
export default function Img({ src, alt = "", sizes, priority = false, quality = 75, className = "", icon = "camera" }) {
  if (!exists(src)) {
    return <div role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className="absolute inset-0 grid place-items-center bg-[linear-gradient(180deg,#fff_35%,#cfc9bd)] text-[#d9d3c6]"><Icon n={icon} className="h-8 w-8" /></div>;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={`object-cover ${className}`} />;
}
