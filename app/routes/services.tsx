import { Link } from "react-router";
import { Icon, type IconName } from "../components/icons";
import { CountryCards } from "../components/country-cards";
import { ContactActions } from "../components/contact-actions";
import { pageMetadata } from "../lib/metadata";
import { wafidLinks } from "../lib/site";

const categories: {
  icon: IconName;
  title: string;
  description: string;
  note: string;
}[] = [
  {
    icon: "clinical",
    title: "Clinical and physical examination",
    description:
      "A candidate assessment as specified by the applicable Wafid examination requirements.",
    note: "The scope is not identical for every applicant.",
  },
  {
    icon: "laboratory",
    title: "Laboratory and blood tests",
    description:
      "Laboratory investigations may be included according to current regulations and candidate category.",
    note: "Tests vary according to candidate category.",
  },
  {
    icon: "xray",
    title: "Chest X-ray and TB screening",
    description:
      "Chest imaging and related tuberculosis screening may form part of the examination where required.",
    note: "Applicability is determined by official requirements.",
  },
  {
    icon: "screening",
    title: "Additional screening",
    description:
      "Other screening may be required based on the rules applicable to the candidate.",
    note: "Confirm your applicable instructions through Wafid.",
  },
  {
    icon: "report",
    title: "Digital medical reporting",
    description:
      "Medical status and reporting are handled through the official Wafid system.",
    note: "Use the official portal to check status.",
  },
];

const destinations = [
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "United Arab Emirates", flag: "🇦🇪" },
  { name: "Oman", flag: "🇴🇲" },
  { name: "Kuwait", flag: "🇰🇼" },
  { name: "Bahrain", flag: "🇧🇭" },
  { name: "Qatar", flag: "🇶🇦" },
];

export function meta() {
  return pageMetadata(
    "GCC Medical Tests & Services | Grace Medical Center, Vizag",
    "General information about GCC pre-departure medical examination categories at Grace Medical Center in Sheelanagar, Visakhapatnam.",
  );
}

export default function Services() {
  return (
    <>
      <section className="bg-page py-16 sm:py-20">
        <div className="page-width">
          <p className="eyebrow">Grace Medical Center · Visakhapatnam</p>
          <h1 className="display-font mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] text-brand-dark sm:text-5xl">
            GCC medical examination categories
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#566b5f] sm:text-lg sm:leading-8">
            Information for candidates attending pre-departure medical
            examinations connected with GCC employment or residency. The
            applicable examination is determined by current Wafid regulations
            and the candidate category.
          </p>
          <p className="mt-4 max-w-3xl rounded-xl border border-[#d6e5da] bg-white px-4 py-3 text-sm leading-6 text-[#4c6255]">
            Applicable examination categories depend on current Wafid
            regulations and candidate category. Use current official
            instructions for candidate-specific information.
          </p>
        </div>
      </section>

      <section aria-labelledby="categories-title" className="section-space bg-white">
        <div className="page-width">
          <div className="floating-safe-heading max-w-2xl">
            <p className="eyebrow">Possible examination categories</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="categories-title">
              What may be included
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <article className="service-card rounded-2xl border border-[#e4ece6] bg-white p-6" key={category.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f3eb] text-brand">
                  <Icon name={category.icon} />
                </span>
                <h3 className="display-font mt-5 text-lg font-bold text-brand-dark">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5e7165]">{category.description}</p>
                <p className="mt-4 border-t border-[#edf1ee] pt-3 text-xs leading-5 text-[#627469]">{category.note}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-[#5e7165]">
            Applicable tests are determined by current official regulations
            and the candidate category. Candidate-specific instructions are
            available through Wafid.
          </p>
        </div>
      </section>

      <section aria-labelledby="candidate-title" className="section-space bg-page">
        <div className="page-width grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div>
            <p className="eyebrow">Candidate categories</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="candidate-title">
              GCC employment and residency examinations
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Wafid describes its medical appointment program for people
              seeking employment or residency in GCC countries. The booking
              process asks candidates for information such as nationality,
              travel destination, passport details, and visa information.
              Eligibility and screening depend on the official rules that
              apply to the individual.
            </p>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Grace Medical Center provides centre information for candidates
              in Sheelanagar, Visakhapatnam.
            </p>
            <Link className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-brand hover:text-brand-dark" to="/faq">
              Read candidate FAQs <Icon className="h-4 w-4" name="arrow" />
            </Link>
          </div>
          <aside className="rounded-3xl border border-[#dce9df] bg-white p-6 sm:p-7">
            <p className="eyebrow">GCC destinations</p>
            <h3 className="display-font mt-2 text-xl font-bold text-brand-dark">Countries covered by this centre information</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {destinations.map((destination) => (
                <li className="flex items-center gap-2 rounded-xl bg-page px-3 py-3 text-sm font-semibold text-[#456253]" key={destination.name}>
                  <span aria-hidden="true" className="text-lg leading-none">{destination.flag}</span>
                  <span>{destination.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-[#64766a]">
              Confirm destination and eligibility in the current Wafid portal.
            </p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="prepare-title" className="section-space bg-white">
        <div className="page-width">
          <div className="max-w-2xl">
            <p className="eyebrow">Candidate preparation</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="prepare-title">
              Prepare these commonly required items
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Confirm the final requirements on the Wafid slip and the current official instructions for your candidate category.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Blood and laboratory tests where applicable",
              "Chest X-ray where applicable",
              "Passport",
              "Wafid appointment slip",
              "Passport photographs",
            ].map((item) => (
              <li className="flex min-h-24 items-start gap-3 rounded-2xl border border-[#dfeae2] bg-page p-4 text-sm font-semibold leading-6 text-brand-dark" key={item}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Icon className="h-4 w-4" name="check" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="official-title" className="section-space bg-white">
        <div className="page-width">
          <p className="eyebrow">Official candidate resources</p>
          <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark" id="official-title">
            Use Wafid for current instructions
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#5b6d62]">
            Booking options, centre availability, candidate instructions, and
            status are managed through official Wafid services and may change.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { label: "Book an appointment", href: wafidLinks.booking },
              { label: "Find medical centres", href: wafidLinks.centers },
              { label: "Check medical status", href: wafidLinks.status },
            ].map((item) => (
              <a className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#cbded1] px-4 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand" href={item.href} key={item.label} rel="noreferrer" target="_blank">
                {item.label} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-dark py-12 text-white sm:py-14">
        <div className="page-width flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="display-font text-2xl font-bold">Questions about the centre?</h2>
            <p className="mt-2 text-sm text-white/80">Contact Grace Medical Center for location and centre-specific enquiries.</p>
          </div>
          <ContactActions light />
        </div>
      </section>
    </>
  );
}
