import { center, mapEmbedUrl, mapSearchUrl } from "../lib/site";
import { Icon } from "./icons";

export function MapPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#dfeae2] bg-white shadow-[0_16px_45px_#0d49340d]">
      <iframe
        allowFullScreen
        className={`block w-full border-0 ${compact ? "h-56 sm:h-64" : "h-72 sm:h-[390px]"}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={mapEmbedUrl}
        title="Google Maps search for Grace Medical Center's Sheelanagar address"
      />
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f3eb] text-brand">
            <Icon name="location" />
          </span>
          <div>
            <p className="text-sm font-bold text-brand-dark">Grace Medical Center · Vizag</p>
            <address className="mt-1 max-w-xl text-xs not-italic leading-5 text-[#65776c]">
              {center.address}
            </address>
          </div>
        </div>
        <a
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#cbded1] px-4 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand"
          href={mapSearchUrl}
          rel="noreferrer"
          target="_blank"
        >
          Open directions <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
