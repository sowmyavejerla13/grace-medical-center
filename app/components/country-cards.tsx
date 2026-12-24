const countries = [
  { name: "Saudi Arabia", code: "SA", flag: "🇸🇦" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪" },
  { name: "Oman", code: "OM", flag: "🇴🇲" },
  { name: "Kuwait", code: "KW", flag: "🇰🇼" },
  { name: "Bahrain", code: "BH", flag: "🇧🇭" },
  { name: "Qatar", code: "QA", flag: "🇶🇦" },
];

export function CountryCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {countries.map((country) => (
        <li key={country.code}>
          <article className="country-card flex h-full min-h-[124px] flex-col justify-between rounded-2xl border border-[#e5ede7] bg-white p-4">
            <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-page text-2xl leading-none">{country.flag}</span>
            <h3 className="mt-4 text-sm font-bold leading-5 text-brand-dark">{country.name}</h3>
          </article>
        </li>
      ))}
    </ul>
  );
}
