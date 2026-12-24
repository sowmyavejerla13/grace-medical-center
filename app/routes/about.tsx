import { Link } from "react-router";
import { Icon, type IconName } from "../components/icons";
import { PhotoGalleryPlaceholders } from "../components/media-placeholders";
import { pageMetadata } from "../lib/metadata";
import { center, wafidLinks } from "../lib/site";

const examinationCategories: {
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "clinical",
    title: "Clinical assessment",
    description: "Physical and clinical examination, as applicable.",
  },
  {
    icon: "laboratory",
    title: "Laboratory tests",
    description: "Blood and laboratory tests based on applicable requirements.",
  },
  {
    icon: "xray",
    title: "Chest imaging",
    description: "Chest X-ray and related screening where required.",
  },
];

export function meta() {
  return pageMetadata(
    "About Us | Grace Medical Center, Vizag",
    "Learn about Grace Medical Center in Sheelanagar, Visakhapatnam, and its focus on Wafid and GCC visa medical examination information.",
  );
}

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-page">
        <div className="soft-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="page-width relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Grace Medical Center · Visakhapatnam</p>
            <h1 className="display-font mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] text-brand-dark sm:text-5xl">
              About Grace Medical Center
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#566b5f] sm:text-lg sm:leading-8">
              Grace Medical Center is located in Sheelanagar, Vizag. The centre
              information on this website is for candidates attending Wafid
              pre-departure medical examinations connected with GCC travel.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
                to="/contact"
              >
                Contact Us <Icon className="h-4 w-4" name="arrow" />
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbded1] bg-white px-5 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand"
                to="/services"
              >
                View Services
              </Link>
            </div>
          </div>
          <aside className="rounded-3xl border border-white bg-white p-6 shadow-[0_24px_70px_#0d493414] sm:p-8">
            <p className="eyebrow">GCC medical examinations</p>
            <h2 className="display-font mt-3 text-2xl font-bold tracking-[-0.03em] text-brand-dark">
              Clear centre information, alongside official Wafid guidance
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#5b6d62]">
              Booking options, candidate-specific requirements, and medical
              status are managed through the current official Wafid services.
            </p>
            <a
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand hover:text-brand-dark"
              href={wafidLinks.home}
              rel="noreferrer"
              target="_blank"
            >
              Visit the official Wafid portal <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </aside>
        </div>
      </section>

      <section aria-labelledby="role-title" className="section-space bg-white">
        <div className="page-width">
          <div className="max-w-2xl">
            <p className="eyebrow">The examination process</p>
            <h2
              className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl"
              id="role-title"
            >
              The centre's role in your visit
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Candidates should use the current Wafid booking information and
              attend the medical centre identified for their appointment.
              Examination steps depend on the applicable official regulations
              and the candidate category.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Check official instructions",
                text: "Review the Wafid booking flow and the information on your appointment slip.",
              },
              {
                number: "02",
                title: "Attend the listed centre",
                text: "Use the centre details on your appointment information and contact the centre for location questions.",
              },
              {
                number: "03",
                title: "Complete applicable steps",
                text: "The examination and reporting follow the current Wafid requirements for your category.",
              },
            ].map((step) => (
              <li
                className="process-step rounded-2xl border border-[#e2ebe5] bg-white p-5"
                key={step.number}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3eb] text-sm font-bold text-brand">
                  {step.number}
                </span>
                <h3 className="display-font mt-4 font-bold text-brand-dark">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#627469]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="environment-title"
        className="section-space bg-page"
      >
        <div className="page-width">
          <div className="max-w-2xl">
            <p className="eyebrow">Examination environment</p>
            <h2
              className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl"
              id="environment-title"
            >
              Examination categories depend on your requirements
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Medical examinations may include the categories below. This is
              not a fixed package; applicable tests vary with current Wafid
              regulations and candidate category.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examinationCategories.map((item) => (
              <article
                className="service-card rounded-2xl border border-[#e2ebe5] bg-white p-5"
                key={item.title}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e7f3eb] text-brand">
                  <Icon name={item.icon} />
                </span>
                <h3 className="display-font mt-4 font-bold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#627469]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="section-space bg-white">
        <div className="page-width">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Centre spaces</p>
            <h2
              className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl"
              id="gallery-title"
            >
              A visual introduction
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              The gallery cards are illustrations, not photographs of Grace
              Medical Center.
            </p>
          </div>
          <PhotoGalleryPlaceholders />
        </div>
      </section>

      <section className="bg-brand-dark py-12 text-white sm:py-14">
        <div className="page-width grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#c5e4ce]">
              Centre-specific questions
            </p>
            <h2 className="display-font mt-2 text-2xl font-bold">
              Need help with the centre location or your visit?
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Contact Grace Medical Center about the address or centre-specific
              visit details. Use Wafid for bookings, applicant requirements,
              and medical status.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/35 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              href={`tel:${center.mobileLink}`}
            >
              Call {center.mobile}
            </a>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-bold text-brand-dark transition-colors hover:bg-[#eaf4ed]"
              to="/contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
