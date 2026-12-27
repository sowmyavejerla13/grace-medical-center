import { center, whatsappContactUrl } from "../lib/site";
import { pageMetadata } from "../lib/metadata";
import { MapPreview } from "../components/map-preview";
import { PhotoGalleryPlaceholders } from "../components/media-placeholders";
import { Icon } from "../components/icons";

export function meta() {
  return pageMetadata(
    "Contact Us | Grace Medical Center, Vizag",
    "Contact Grace Medical Center in Sheelanagar, Visakhapatnam, by phone or email, or find directions to the centre.",
  );
}

export default function Contact() {
  return (
    <>
      <section className="bg-page py-16 sm:py-20">
        <div className="page-width">
          <p className="eyebrow">Grace Medical Center · Vizag</p>
          <h1 className="display-font mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] text-brand-dark sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#566b5f] sm:text-lg">
            Find the Sheelanagar centre or contact Grace Medical Center for
            centre-specific enquiries.
          </p>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-width grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="rounded-3xl border border-[#e2ebe5] bg-white p-6 shadow-[0_16px_45px_#0d49340a] sm:p-8">
            <p className="eyebrow">Centre details</p>
            <h2 className="display-font mt-2 text-2xl font-bold text-brand-dark">
              Grace Medical Center
            </h2>
            <address className="mt-5 text-sm not-italic leading-7 text-[#53675b]">
              {center.address}
            </address>
            <div className="mt-6 border-t border-[#e8eee9] pt-5">
              <p className="text-sm font-bold text-brand-dark">Managing Director</p>
              <p className="mt-1 text-sm text-[#627469]">{center.managingDirector}</p>
            </div>
            <ul className="mt-5 space-y-3">
              <li>
                <a className="flex min-h-11 items-center gap-3 text-sm font-semibold text-brand-dark hover:text-brand" href={`tel:${center.mobileLink}`}>
                  <Icon className="h-5 w-5 text-brand" name="phone" />
                  {center.mobile}
                </a>
              </li>
              <li>
                <a className="flex min-h-11 items-center gap-3 text-sm font-semibold text-brand-dark hover:text-brand" href={`tel:${center.phoneLink}`}>
                  <Icon className="h-5 w-5 text-brand" name="phone" />
                  {center.phone}
                </a>
              </li>
              <li>
                <a className="flex min-h-11 items-center gap-3 break-all text-sm font-semibold text-brand-dark hover:text-brand" href={`mailto:${center.email}`}>
                  <Icon className="h-5 w-5 shrink-0 text-brand" name="message" />
                  {center.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-start gap-3 border-t border-[#e8eee9] pt-5 text-sm text-brand-dark">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" name="appointment" />
              <div>
                <p className="font-bold">Opening timings</p>
                <p className="mt-1 text-[#627469]">{center.timings}</p>
              </div>
            </div>
            <a
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#16834b] px-5 text-sm font-bold text-white transition-colors hover:bg-[#116b3d]"
              href={whatsappContactUrl}
              rel="noreferrer"
              target="_blank"
            >
              <Icon className="h-5 w-5" name="whatsapp" />
              WhatsApp enquiry
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div>
            <MapPreview />
          </div>
        </div>
      </section>

      <section aria-labelledby="photos-title" className="section-space bg-page">
        <div className="page-width">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Centre gallery</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="photos-title">
              Centre spaces
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Explore illustrated views of the centre exterior, reception,
              and examination facilities.
            </p>
          </div>
          <PhotoGalleryPlaceholders />
        </div>
      </section>

    </>
  );
}
