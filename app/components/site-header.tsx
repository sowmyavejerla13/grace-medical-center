import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandLockup } from "./brand";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "FAQ", to: "/faq" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const contactIsActive =
    currentPath === "/contact" || currentPath === "/locations-contact";

  return (
    <header className="relative z-20 border-b border-[#e8eee9] bg-white">
      <div className="page-width flex h-[78px] items-center justify-between">
        <BrandLockup />
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dce8df] text-brand-dark md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span aria-hidden="true" className="text-xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
        <nav
          aria-label="Main navigation"
          className={`${menuOpen ? "absolute inset-x-0 top-[77px] border-b border-[#e8eee9] bg-white px-6 pb-5 pt-3 shadow-lg" : "hidden"} md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          id="primary-navigation"
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:text-brand ${isActive ? "nav-link-active text-brand" : "text-[#52665b]"}`
                  }
                  onClick={() => setMenuOpen(false)}
                  end={item.to === "/"}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 md:pt-0">
              <Link
                aria-current={contactIsActive ? "page" : undefined}
                className={`contact-nav-link inline-flex min-h-11 items-center justify-center rounded-xl px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark ${contactIsActive ? "bg-brand-dark" : "bg-brand"}`}
                onClick={() => setMenuOpen(false)}
                to="/contact"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
