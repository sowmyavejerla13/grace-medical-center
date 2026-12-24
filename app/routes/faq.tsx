import { Link } from "react-router";
import { ContactActions } from "../components/contact-actions";
import { Icon } from "../components/icons";
import { pageMetadata } from "../lib/metadata";
import { center, wafidLinks } from "../lib/site";

const questions = [
  {
    question: "What is Wafid?",
    answer: (
      <>
        Wafid is a Gulf Health Council program for medical examination
        appointments for people seeking employment or residency in GCC
        countries. See the{" "}
        <a href={wafidLinks.faq} rel="noreferrer" target="_blank">
          official Wafid FAQ
        </a>{" "}
        for current program information.
      </>
    ),
  },
  {
    question: "How do I book an appointment?",
    answer: (
      <>
        Use the{" "}
        <a href={wafidLinks.booking} rel="noreferrer" target="_blank">
          official Wafid booking page
        </a>
        . The live booking flow asks for appointment location and candidate
        information. Check all entries carefully and use the instructions
        shown by Wafid; booking options can change.
      </>
    ),
  },
  {
    question: "How is my medical centre selected?",
    answer: (
      <>
        Available centre options depend on the current Wafid booking flow and
        appointment availability. The official FAQ describes automatic
        assignment in some cases, while the booking page may present centre
        options. Follow the centre shown on your issued appointment slip and
        check the{" "}
        <a href={wafidLinks.centers} rel="noreferrer" target="_blank">
          official medical-centre directory
        </a>
      </>
    ),
  },
  {
    question: "What documents do I need to bring?",
    answer: (
      <>
        Wafid’s online appointment flow requests passport and candidate
        information and issues an appointment slip. Review current Wafid
        guidance and contact the centre for the documents needed at your visit.
      </>
    ),
  },
  {
    question: "Do I need to fast or prepare in a particular way?",
    answer: (
      <>
        Preparation requirements depend on the applicable examination.
        Review your current Wafid instructions and contact the centre with
        appointment-specific preparation questions.
      </>
    ),
  },
  {
    question: "What happens during the medical examination?",
    answer: (
      <>
        The examination may include a clinical and physical assessment,
        laboratory tests, chest X-ray, and additional screening where
        applicable. Applicable tests vary with current Wafid regulations and
        candidate category. See{" "}
        <Link to="/services">our examination overview</Link> and follow the
        current official instructions.
      </>
    ),
  },
  {
    question: "How can I check my medical status?",
    answer: (
      <>
        Use the official{" "}
        <a href={wafidLinks.status} rel="noreferrer" target="_blank">
          Wafid medical-status service
        </a>{" "}
        and follow its current search instructions. The official FAQ explains
        the available candidate status lookup methods.
      </>
    ),
  },
  {
    question: "How long is my medical report or certificate valid?",
    answer: (
      <>
        Check the expiry information in your official Wafid record. Visa-
        specific validity requirements may differ; consult the relevant
        authority for your case. Wafid’s{" "}
        <a href={wafidLinks.faq} rel="noreferrer" target="_blank">
          official FAQ
        </a>{" "}
        contains current information about report expiry; consult it directly
        for your case.
      </>
    ),
  },
];

const questionGroups = [
  { title: "Appointments & documents", questions: questions.slice(0, 4) },
  { title: "Examination & preparation", questions: questions.slice(4, 6) },
  { title: "Status & validity", questions: questions.slice(6) },
];

export function meta() {
  return pageMetadata(
    "FAQ & Candidate Guidelines | Grace Medical Center",
    "Answers about Wafid appointments, medical centre selection, documents, preparation, examinations, status checks, and report validity.",
  );
}

export default function FAQ() {
  return (
    <>
      <section className="bg-page py-16 sm:py-20">
        <div className="page-width">
          <p className="eyebrow">Official-source candidate guidance</p>
          <h1 className="display-font mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] text-brand-dark sm:text-5xl">
            FAQ & Candidate Guidelines
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#566b5f] sm:text-lg sm:leading-8">
            General answers for candidates attending GCC medical examinations.
            Booking rules and applicant-specific requirements can change; use
            official Wafid instructions and your appointment slip for current
            guidance.
          </p>
          <a
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            href={wafidLinks.faq}
            rel="noreferrer"
            target="_blank"
          >
            Visit the official Wafid FAQ <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="questions-title" className="section-space bg-white">
        <div className="page-width grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <aside>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f3eb] text-brand">
              <Icon name="passport" />
            </span>
            <p className="eyebrow mt-6">Candidate information</p>
            <h2 className="floating-safe-copy display-font mt-2 text-2xl font-bold tracking-[-0.03em] text-brand-dark" id="questions-title">
              Check the current instructions before you travel
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#5b6d62]">
              The official Wafid portal is the source for appointment, centre,
              and status information. Contact the centre for questions about
              the location or centre-specific visit.
            </p>
            <a className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand hover:text-brand-dark" href={wafidLinks.booking} rel="noreferrer" target="_blank">
              Open Wafid booking <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </aside>

          <div className="space-y-8">
            {questionGroups.map((group) => (
              <section aria-label={group.title} className="space-y-3" key={group.title}>
                <h3 className="display-font text-sm font-bold uppercase tracking-[0.12em] text-[#627469]">
                  {group.title}
                </h3>
                {group.questions.map((item) => {
                  const index = questions.indexOf(item);
                  return (
                    <details
                      className="faq-item group rounded-2xl border border-[#dfe9e2] bg-white open:border-[#b8d5c1] open:shadow-[0_10px_28px_#0d49340c]"
                      key={item.question}
                    >
                      <summary
                        aria-controls={`faq-answer-${index + 1}`}
                        className="flex min-h-[68px] cursor-pointer list-none items-center gap-4 px-5 py-4 focus-visible:relative focus-visible:z-10 [&::-webkit-details-marker]:hidden"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-page text-xs font-bold text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="display-font flex-1 font-bold text-brand-dark">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="faq-indicator relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-page transition-colors"
                        >
                          <span className="faq-indicator-line" />
                          <span className="faq-indicator-line faq-indicator-vertical" />
                        </span>
                      </summary>
                      <div
                        className="border-t border-[#edf1ee] px-5 pb-5 pt-4 pl-[4.25rem] text-sm leading-7 text-[#52665b]"
                        id={`faq-answer-${index + 1}`}
                      >
                        {item.answer}
                      </div>
                    </details>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-page py-14 sm:py-16">
        <div className="page-width grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow">Centre-specific question?</p>
            <h2 className="display-font mt-2 text-2xl font-bold text-brand-dark">
              Contact Grace Medical Center
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#5b6d62]">
              Ask about the centre address or visit. For booking, candidate
              requirements, and status, refer to Wafid.
            </p>
            <p className="mt-2 text-xs text-[#63756a]">
              Call: {center.mobile}
            </p>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
