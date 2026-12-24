import { center, whatsappUrl } from "../lib/site";
import { Icon } from "./icons";

export function ContactActions({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${light ? "bg-white text-brand-dark hover:bg-[#eaf4ed]" : "bg-brand text-white hover:bg-brand-dark"}`}
        href={`tel:${center.mobileLink}`}
      >
        <Icon className="h-5 w-5" name="phone" />
        Call {center.mobile}
      </a>
      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#16834b] px-5 text-sm font-bold text-white transition-colors hover:bg-[#116b3d]"
        href={whatsappUrl}
        rel="noreferrer"
        target="_blank"
      >
        <Icon className="h-5 w-5" name="message" />
        WhatsApp enquiry
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-bold transition-colors ${light ? "border-white/40 text-white hover:bg-white/10" : "border-[#cbded1] text-brand-dark hover:border-brand hover:text-brand"}`}
        href={`mailto:${center.email}`}
      >
        Email the centre
      </a>
    </div>
  );
}
