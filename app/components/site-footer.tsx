import { Link } from "react-router";
import { BrandLockup } from "./brand";
import { center, mapSearchUrl } from "../lib/site";
import { Icon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="page-width grid gap-10 py-12 sm:py-14 md:grid-cols-[1.05fr_0.8fr_1.6fr] md:gap-10 lg:gap-16">
        <section aria-labelledby="footer-brand-title">
          <BrandLockup light />
          <h2 className="sr-only" id="footer-brand-title">About Grace Medical Center</h2>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/75">
            Centre information and candidate guidance for GCC pre-departure
            medical examinations in Visakhapatnam.
          </p>
        </section>
        <nav aria-label="Footer navigation">
          <h2 className="display-font text-sm font-bold">Quick Links</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li><Link className="footer-link" to="/">Home</Link></li>
            <li><Link className="footer-link" to="/services">Services</Link></li>
            <li><Link className="footer-link" to="/about">About Us</Link></li>
            <li><Link className="footer-link" to="/faq">FAQ</Link></li>
            <li><Link className="footer-link" to="/contact">Contact Us</Link></li>
          </ul>
        </nav>
        <section aria-labelledby="footer-contact-title">
          <h2 className="display-font text-sm font-bold" id="footer-contact-title">Contact Details</h2>
          <p className="mt-2 text-xs text-white/65">Managing Director: {center.managingDirector}</p>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-white/80 sm:grid-cols-2 sm:gap-x-5">
            <li>
              <a className="footer-contact-link" href={`tel:${center.mobileLink}`}>
                <Icon className="footer-icon" name="phone" />
                <span>{center.mobile}</span>
              </a>
            </li>
            <li>
              <a className="footer-contact-link" href={`tel:${center.phoneLink}`}>
                <Icon className="footer-icon" name="phone" />
                <span>{center.phone}</span>
              </a>
            </li>
            <li>
              <a className="footer-contact-link break-all" href={`mailto:${center.email}`}>
                <Icon className="footer-icon" name="message" />
                <span>{center.email}</span>
              </a>
            </li>
            <li>
              <a className="footer-contact-link break-all" href={`mailto:${center.additionalEmail}`}>
                <Icon className="footer-icon" name="message" />
                <span>{center.additionalEmail}</span>
              </a>
            </li>
            <li className="sm:col-span-2">
              <a
                className="footer-contact-link items-start"
                href={mapSearchUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon className="footer-icon mt-1" name="location" />
                <address className="not-italic">
                  {center.addressLines.map((line) => (
                    <span className="block" key={line}>{line}</span>
                  ))}
                </address>
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div className="border-t border-white/15">
        <div className="page-width flex flex-col gap-2 py-5 pr-16 text-xs leading-5 text-white/70 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>© {new Date().getFullYear()} Grace Medical Center. All rights reserved.</p>
          <p>Medical requirements depend on applicable official regulations and applicant category.</p>
        </div>
      </div>
    </footer>
  );
}
