import { Link } from "react-router";

export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="page-width min-h-[55vh] py-20">
      <p className="eyebrow">Grace Medical Center · Vizag</p>
      <h1 className="display-font mt-4 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-brand-dark sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5b6d62]">
        For more information, please contact Grace Medical Center directly.
      </p>
      <Link
        className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-brand px-5 font-bold text-white hover:bg-brand-dark"
        to="/"
      >
        Return to home
      </Link>
      <span className="sr-only">{description}</span>
    </section>
  );
}
