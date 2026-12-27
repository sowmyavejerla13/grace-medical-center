import { useState } from "react";
import { Link } from "react-router";
import { CountryCards } from "../components/country-cards";
import { Icon, type IconName } from "../components/icons";
import { PhotoGalleryPlaceholders, VideoPlaceholder } from "../components/media-placeholders";
import { pageMetadata } from "../lib/metadata";
import { center, mapEmbedUrl, mapSearchUrl, wafidLinks, whatsappUrl } from "../lib/site";

const examinationServices: {
  icon: IconName;
  title: string;
  text: string;
}[] = [
  {
    icon: "clinical",
    title: "Clinical examination",
    text: "Physical and clinical assessment, as applicable to the candidate.",
  },
  {
    icon: "laboratory",
    title: "Laboratory & blood tests",
    text: "Laboratory investigations according to current Wafid requirements and candidate category.",
  },
  {
    icon: "xray",
    title: "Chest X-ray",
    text: "Chest imaging and related screening where required by applicable rules.",
  },
  {
    icon: "screening",
    title: "Additional screening",
    text: "Other applicable screening depends on official requirements and the applicant category.",
  },
  {
    icon: "report",
    title: "Digital medical reporting",
    text: "Candidate medical status is handled through the official Wafid system.",
  },
];

const steps = [
  {
    title: "Start at the official Wafid portal",
    text: "Choose the examination location and destination country in the live appointment flow.",
  },
  {
    title: "Enter candidate details carefully",
    text: "Use the portal’s current form and check entered details against your travel documents.",
  },
  {
    title: "Review your appointment slip",
    text: "Follow the centre and instructions shown on the issued slip. Available centre options may depend on the booking flow.",
  },
  {
    title: "Attend the listed medical centre",
    text: "Confirm any centre-specific questions with the centre before travelling; follow the current slip instructions.",
  },
  {
    title: "Complete applicable examination steps",
    text: "Tests and screening depend on current official regulations and the candidate category.",
  },
  {
    title: "Check status through Wafid",
    text: "Use the official candidate medical-status service for result and status information.",
  },
];

const faqs = [
  {
    question: "What is Wafid?",
    answer:
      "Wafid is the Gulf Health Council program for medical examination appointments for people seeking employment or residency in GCC countries.",
  },
  {
    question: "Which centre should I visit?",
    answer:
      "Use the current Wafid booking flow and attend the centre stated on your issued appointment slip. Available selection options can vary.",
  },
  {
    question: "Will every applicant take the same tests?",
    answer:
      "No. Applicable tests depend on current official requirements and the candidate category.",
  },
];

const candidateGuides = {
  en: {
    eyebrow: "Before your visit",
    title: "Candidate quick guide",
    documentsTitle: "Documents to bring",
    documents: [
      ["Passport", "Bring your passport for verification."],
      ["Wafid slip", "Carry the issued appointment slip."],
      ["Passport photos", "Bring candidate passport photographs."],
    ],
    testsTitle: "Tests that may apply",
    tests: [
      ["Blood and laboratory tests", "Only as required for your candidate category."],
      ["Chest X-ray", "Only when required by applicable instructions."],
    ],
    note: "Requirements vary by GCC destination, candidate category, and current official Wafid instructions.",
    stepsTitle: "Steps to follow",
    steps: [
      "Check appointment information through the official Wafid portal.",
      "Attend the centre named on your appointment slip and follow its instructions.",
      "Check your medical status through the official Wafid portal.",
    ],
    addressLabel: "Centre address",
    address: center.address,
    timingsLabel: "Centre timings",
    timings: "Monday to Saturday, 8:30 AM to 5:30 PM; Sunday closed",
  },
  te: {
    eyebrow: "మీ సందర్శనకు ముందు",
    title: "అభ్యర్థుల కోసం త్వరిత సమాచారం",
    documentsTitle: "తీసుకురావాల్సిన పత్రాలు",
    documents: [
      ["పాస్‌పోర్ట్", "ధృవీకరణ కోసం మీ పాస్‌పోర్ట్ తీసుకురండి."],
      ["వఫీద్ స్లిప్", "జారీ చేసిన అపాయింట్‌మెంట్ స్లిప్ తీసుకురండి."],
      ["పాస్‌పోర్ట్ సైజు ఫోటోలు", "అభ్యర్థి పాస్‌పోర్ట్ సైజు ఫోటోలు తీసుకురండి."],
    ],
    testsTitle: "వర్తించవచ్చు అనుకునే పరీక్షలు",
    tests: [
      ["రక్త మరియు ప్రయోగశాల పరీక్షలు", "మీ అభ్యర్థి వర్గానికి అవసరమైతే మాత్రమే."],
      ["ఛాతీ ఎక్స్-రే", "వర్తించే సూచనల ప్రకారం అవసరమైతే మాత్రమే."],
    ],
    note: "అవసరాలు గమ్య దేశం, అభ్యర్థి వర్గం మరియు ప్రస్తుత అధికారిక వఫీద్ సూచనలపై ఆధారపడి ఉంటాయి.",
    stepsTitle: "అనుసరించాల్సిన దశలు",
    steps: [
      "అధికారిక వఫీద్ పోర్టల్‌లో అపాయింట్‌మెంట్ వివరాలు చూడండి.",
      "మీ అపాయింట్‌మెంట్ స్లిప్‌లో పేర్కొన్న కేంద్రానికి వెళ్లి, అందులోని సూచనలు పాటించండి.",
      "అధికారిక వఫీద్ పోర్టల్‌లో మీ వైద్య స్థితిని తనిఖీ చేయండి.",
    ],
    addressLabel: "కేంద్రం చిరునామా",
    address: "డోర్ నం. 39-9-4/31, ఫ్లాట్ నం. 103, మొదటి అంతస్తు, అయ్యప్ప స్వామి ఆలయం పక్కన, షీలానగర్, విశాఖపట్నం - 530012.",
    timingsLabel: "కేంద్రం పని వేళలు",
    timings: "సోమవారం నుండి శనివారం, ఉదయం 8:30 నుండి సాయంత్రం 5:30 వరకు; ఆదివారం సెలవు.",
  },
  hi: {
    eyebrow: "आने से पहले",
    title: "उम्मीदवारों के लिए ज़रूरी जानकारी",
    documentsTitle: "साथ लाने वाले दस्तावेज़",
    documents: [
      ["पासपोर्ट", "सत्यापन के लिए अपना पासपोर्ट लाएँ।"],
      ["वफीद स्लिप", "जारी की गई अपॉइंटमेंट स्लिप साथ लाएँ।"],
      ["पासपोर्ट आकार की तस्वीरें", "उम्मीदवार की पासपोर्ट आकार की तस्वीरें लाएँ।"],
    ],
    testsTitle: "लागू हो सकने वाली जाँच",
    tests: [
      ["रक्त और प्रयोगशाला जाँच", "केवल आपकी उम्मीदवार श्रेणी के लिए आवश्यक होने पर।"],
      ["छाती का एक्स-रे", "लागू निर्देशों के अनुसार आवश्यक होने पर ही।"],
    ],
    note: "ज़रूरतें GCC देश, उम्मीदवार की श्रेणी और वफीद के मौजूदा आधिकारिक निर्देशों पर निर्भर करती हैं।",
    stepsTitle: "आगे के चरण",
    steps: [
      "आधिकारिक वफीद पोर्टल पर अपॉइंटमेंट की जानकारी देखें।",
      "अपनी अपॉइंटमेंट स्लिप में दिए गए केंद्र पर जाएँ और उसके निर्देशों का पालन करें।",
      "आधिकारिक वफीद पोर्टल पर अपनी मेडिकल स्थिति देखें।",
    ],
    addressLabel: "केंद्र का पता",
    address: "डोर नं. 39-9-4/31, फ्लैट नं. 103, पहली मंज़िल, अयप्पा स्वामी मंदिर के पास, शीलानगर, विशाखापत्तनम - 530012।",
    timingsLabel: "केंद्र का समय",
    timings: "सोमवार से शनिवार, सुबह 8:30 से शाम 5:30 बजे तक; रविवार बंद।",
  },
} as const;

export function meta() {
  return pageMetadata(
    "Grace Medical Center | GCC Visa Medicals in Vizag",
    "GCC pre-departure medical examination information in Sheelanagar, Visakhapatnam. View candidate guidance, location, and Grace Medical Center contact details.",
  );
}

export default function Home() {
  const [guideLanguage, setGuideLanguage] =
    useState<keyof typeof candidateGuides>("en");
  const guide = candidateGuides[guideLanguage];

  return (
    <>
      <section className="relative overflow-hidden bg-page">
        <div className="soft-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="page-width relative grid items-center gap-12 py-16 md:min-h-[590px] md:grid-cols-[1.08fr_0.92fr] md:gap-8 md:py-20">
          <div className="max-w-[620px] motion-safe:animate-[rise-in_550ms_ease-out_both]">
            <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-[#cfe3d6] bg-white/80 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-brand" />
              GCC pre-departure medicals · Visakhapatnam
            </p>
            <h1 className="display-font mt-6 text-[2.8rem] font-extrabold leading-[1.08] tracking-[-0.055em] text-brand-dark sm:text-6xl">
              GCC Medical Centre{" "}
              <span className="text-brand">in Vizag</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#566b5f] sm:text-lg sm:leading-8">
              Grace Medical Center shares centre information for candidates
              attending GCC visa medical examinations in Sheelanagar, Vizag.
              Check official Wafid instructions for your appointment and
              candidate-specific requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
                href={`tel:${center.phoneLink}`}
              >
                <Icon className="h-5 w-5" name="phone" /> Call Now
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#16834b] px-5 text-sm font-bold text-white transition-colors hover:bg-[#116b3d]"
                href={whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon className="h-5 w-5" name="whatsapp" /> WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbded1] bg-white px-5 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand"
                to="/services"
              >
                View Services
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbded1] px-5 text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:bg-white hover:text-brand"
                to="/contact"
              >
                Contact Us
              </Link>
            </div>
            <p className="floating-safe-copy mt-5 text-xs leading-5 text-[#596c60]">
              General information only. Your Wafid slip and current official
              requirements take precedence.
            </p>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[500px] motion-safe:animate-[rise-in_650ms_ease-out_both] md:block">
            <div className="absolute -right-4 -top-5 h-28 w-28 rounded-full bg-[#d9eee1]" aria-hidden="true" />
            <div className="absolute -bottom-5 -left-4 h-24 w-24 rounded-full bg-[#f7dedf]" aria-hidden="true" />
            <div className="relative rounded-[30px] border border-white bg-white p-5 shadow-[0_30px_90px_#0d493419] sm:p-7">
              <div className="soft-grid absolute inset-0 rounded-[30px] opacity-40" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow">Candidate pathway</p>
                <h2 className="display-font mt-2 text-xl font-bold tracking-[-0.03em] text-brand-dark">
                  A clear place to start
                </h2>
                <ol className="mt-6 space-y-3">
                  {[
                    "Review current Wafid appointment information",
                    "Follow the centre and instructions on your slip",
                    "Contact the centre for location questions",
                  ].map((text, index) => (
                    <li className="flex items-start gap-3 rounded-2xl border border-[#e8eee9] bg-white/90 p-4" key={text}>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6f3eb] text-sm font-bold text-brand">
                        {index + 1}
                      </span>
                      <span className="pt-1 text-sm font-semibold leading-5 text-brand-dark">{text}</span>
                    </li>
                  ))}
                </ol>
                <a
                  className="mt-5 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-bold text-brand hover:text-brand-dark"
                  href={wafidLinks.home}
                  rel="noreferrer"
                  target="_blank"
                >
                  Visit official Wafid <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="destinations-title" className="section-space bg-white">
        <div className="page-width">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">GCC destinations</p>
              <h2 className="display-font mt-2 text-3xl font-bold tracking-[-0.04em] text-brand-dark" id="destinations-title">
                Medical examination guidance for six destinations
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#5b6d62]">
              Check the current Wafid appointment flow for eligibility and
              destination-specific requirements.
            </p>
          </div>
          <CountryCards />
        </div>
      </section>

      <section aria-labelledby="services-title" className="section-space bg-page">
        <div className="page-width">
          <div className="max-w-2xl">
            <p className="eyebrow">Examination overview</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="services-title">
              What may be included in a Wafid medical
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              These are general examination categories, not a fixed package.
              Actual tests depend on current Wafid regulations and candidate
              category.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examinationServices.map((service, index) => (
              <article className="service-card rounded-2xl border border-[#e2ebe5] bg-white p-5" key={service.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f3eb] text-brand">
                  <Icon name={service.icon} />
                </span>
                <p className="mt-5 text-xs font-bold tracking-[0.12em] text-brand">0{index + 1}</p>
                <h3 className="display-font mt-2 text-lg font-bold text-brand-dark">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#627469]">{service.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#d6e5da] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-sm leading-6 text-[#52665b]">
              Chest X-ray and TB-related screening, blood tests, and any
              additional screening are performed only as required for the
              applicable regulations and applicant category.
            </p>
            <Link className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-brand hover:text-brand-dark" to="/services">
              All service details <Icon className="h-4 w-4" name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="process-mobile-compact section-space bg-white">
        <div className="page-width">
          <div className="max-w-2xl">
            <p className="eyebrow">Candidate guide</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="process-title">
              The Wafid medical process
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              A general overview based on official Wafid information. Booking
              steps and available options can change; use the live portal and
              your appointment slip as the source of truth.
            </p>
          </div>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li className="process-step rounded-2xl border border-[#e4ece6] bg-white p-5" key={step.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="display-font mt-4 font-bold text-brand-dark">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#66776c]">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <a className="text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.booking} rel="noreferrer" target="_blank">
              Wafid appointment booking ↗
            </a>
            <a className="text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.centers} rel="noreferrer" target="_blank">
              Wafid medical-centre directory ↗
            </a>
            <a className="text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.status} rel="noreferrer" target="_blank">
              Check candidate status ↗
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="documents-title" className="section-space bg-page">
        <div className="page-width">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl" lang={guideLanguage}>
              <p className="eyebrow">{guide.eyebrow}</p>
              <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="documents-title">
                {guide.title}
              </h2>
            </div>
            <div aria-label="Select guide language" className="flex w-fit rounded-xl border border-[#cbded1] bg-white p-1" role="group">
              {([
                ["en", "English"],
                ["te", "తెలుగు"],
                ["hi", "हिन्दी"],
              ] as const).map(([language, label]) => (
                <button
                  aria-pressed={guideLanguage === language}
                  className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition-colors ${guideLanguage === language ? "bg-brand text-white" : "text-brand-dark hover:bg-page"}`}
                  key={language}
                  lang={language}
                  onClick={() => setGuideLanguage(language)}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div lang={guideLanguage}>
              <h3 className="display-font text-lg font-bold text-brand-dark">{guide.documentsTitle}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {guide.documents.map(([title, text], index) => (
                  <li className="rounded-2xl border border-[#e2ebe5] bg-white p-4" key={title}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7f3eb] text-brand">
                      <Icon name={(["passport", "appointment", "clinical"] as const)[index]} />
                    </span>
                    <h4 className="display-font mt-3 font-bold text-brand-dark">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-[#627469]">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div lang={guideLanguage}>
              <h3 className="display-font text-lg font-bold text-brand-dark">{guide.testsTitle}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {guide.tests.map(([title, text], index) => (
                  <li className="rounded-2xl border border-[#e2ebe5] bg-white p-4" key={title}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7f3eb] text-brand">
                      <Icon name={(["laboratory", "xray"] as const)[index]} />
                    </span>
                    <h4 className="display-font mt-3 font-bold text-brand-dark">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-[#627469]">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 grid gap-6 border-t border-[#dfeae2] pt-6 lg:grid-cols-2">
            <div lang={guideLanguage}>
              <h3 className="display-font font-bold text-brand-dark">{guide.stepsTitle}</h3>
              <ol className="mt-3 space-y-2">
                {guide.steps.map((step, index) => (
                  <li className="flex items-start gap-3 text-sm leading-6 text-[#5b6d62]" key={step}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e6f3eb] text-xs font-bold text-brand">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <a className="text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.booking} rel="noreferrer" target="_blank">
                  Wafid ↗ <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a className="text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.status} rel="noreferrer" target="_blank">
                  {guideLanguage === "te" ? "స్థితి తనిఖీ ↗" : guideLanguage === "hi" ? "स्थिति देखें ↗" : "Check status ↗"}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
            <div className="space-y-4" lang={guideLanguage}>
              <div>
                <h3 className="display-font font-bold text-brand-dark">{guide.addressLabel}</h3>
                <address className="mt-2 text-sm not-italic leading-6 text-[#5b6d62]">{guide.address}</address>
              </div>
              <p className="text-sm leading-6 text-[#5b6d62]">
                <span className="font-bold text-brand-dark">{guide.timingsLabel}: </span>
                {guide.timings}
              </p>
              <p className="text-xs leading-5 text-[#63756a]">{guide.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="section-space bg-white">
        <div className="page-width">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Centre location & contact</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="visit-title">
              Visit Grace Medical Center
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Find the Sheelanagar centre and reach out using the contact
              details below.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
            <div className="flex flex-col rounded-3xl border border-[#dfeae2] bg-page p-5 sm:p-7">
              <div className="grid gap-3">
                <a className="flex items-center gap-3 text-sm font-semibold text-brand-dark transition-colors hover:text-brand" href={`tel:${center.phoneLink}`}>
                  <Icon className="h-5 w-5 shrink-0 text-brand" name="phone" />
                  <span><span className="block text-xs font-medium text-[#65776c]">Centre phone</span>{center.phone}</span>
                </a>
                <a className="flex items-center gap-3 text-sm font-semibold text-brand-dark transition-colors hover:text-brand" href={`tel:${center.mobileLink}`}>
                  <Icon className="h-5 w-5 shrink-0 text-brand" name="message" />
                  <span><span className="block text-xs font-medium text-[#65776c]">Mobile / WhatsApp</span>{center.mobile}</span>
                </a>
                <a className="flex items-center gap-3 break-all text-sm font-semibold text-brand-dark transition-colors hover:text-brand" href={`mailto:${center.email}`}>
                  <Icon className="h-5 w-5 shrink-0 text-brand" name="email" />
                  <span><span className="block text-xs font-medium text-[#65776c]">Email</span>{center.email}</span>
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#dfeae2] pt-5">
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-3 text-center text-sm font-bold text-white transition-colors hover:bg-brand-dark" href={`tel:${center.phoneLink}`}>
                  <Icon className="h-4 w-4 shrink-0" name="phone" /> Call Now
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#16834b] px-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#116b3d]" href={whatsappUrl} rel="noreferrer" target="_blank">
                  <Icon className="h-4 w-4 shrink-0" name="whatsapp" /> WhatsApp Us
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#cbded1] bg-white px-3 text-center text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand" href={mapSearchUrl} rel="noreferrer" target="_blank">
                  <Icon className="h-4 w-4 shrink-0" name="location" /> Get Directions
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#cbded1] bg-white px-3 text-center text-sm font-bold text-brand-dark transition-colors hover:border-brand hover:text-brand" href={`mailto:${center.email}`}>
                  <Icon className="h-4 w-4 shrink-0" name="email" /> Email Us
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#dfeae2] bg-white shadow-[0_16px_45px_#0d49340d]">
              <iframe
                allowFullScreen
                className="block h-64 w-full border-0 sm:h-72 lg:h-full lg:min-h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedUrl}
                title="Google Maps search for Grace Medical Center's Sheelanagar address"
              />
              <p className="border-t border-[#e7eee9] bg-[#fbfdfb] px-5 py-3 text-xs leading-5 text-[#65776c]">
                Map preview based on the supplied address. Check the displayed
                result before travelling.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="hidden section-space bg-page sm:block">
        <div className="page-width">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Facilities & gallery</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="gallery-title">
              A look inside the centre
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Explore illustrated views of the centre exterior, reception,
              examination facilities, and walkthrough.
            </p>
          </div>
          <PhotoGalleryPlaceholders />
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <VideoPlaceholder />
            <div className="rounded-2xl border border-[#e2ebe5] bg-white p-6">
              <p className="eyebrow">Centre spaces</p>
              <h3 className="display-font mt-2 text-xl font-bold text-brand-dark">Exterior, reception & examination areas</h3>
              <p className="mt-3 text-sm leading-6 text-[#627469]">
                Browse visual introductions to the spaces associated with a
                medical centre visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-preview-title" className="hidden section-space bg-page sm:block">
        <div className="page-width grid gap-9 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Candidate questions</p>
            <h2 className="display-font mt-3 text-3xl font-bold tracking-[-0.04em] text-brand-dark sm:text-4xl" id="faq-preview-title">
              Good to know before your appointment
            </h2>
            <p className="mt-4 leading-7 text-[#5b6d62]">
              Candidate requirements can change. Check the official Wafid
              information and your appointment slip for current instructions.
            </p>
            <Link className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-brand hover:text-brand-dark" to="/faq">
              Browse all FAQs <Icon className="h-4 w-4" name="arrow" />
            </Link>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <article className="rounded-2xl border border-[#dfe9e2] bg-white p-5" key={faq.question}>
                <h3 className="display-font font-bold text-brand-dark">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-[#627469]">{faq.answer}</p>
              </article>
            ))}
            <a className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-bold text-brand underline decoration-[#9cc9aa] underline-offset-4 hover:text-brand-dark" href={wafidLinks.faq} rel="noreferrer" target="_blank">
              Read the official Wafid FAQ ↗
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-brand-dark py-12 text-white sm:py-16">
        <div className="page-width flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#c5e4ce]">Grace Medical Center · Visakhapatnam</p>
            <h2 className="display-font mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Need centre-specific information?
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Contact the centre about the address or your visit. For booking
              and candidate status, use Wafid.
            </p>
          </div>
          <div>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-bold text-brand-dark transition-colors hover:bg-[#eaf4ed]"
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
