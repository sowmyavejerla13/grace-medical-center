import { Link } from "react-router";

export function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <Link
      aria-label="Grace Medical Center home"
      className={`brand-lockup ${light ? "brand-lockup-footer" : ""}`}
      to="/"
    >
      <img
        alt=""
        className={`brand-logo ${light ? "brand-logo-footer" : ""}`}
        height="613"
        src="/grace-medical-center-vizag-logo-option-1-tight.png"
        width="2060"
      />
    </Link>
  );
}
