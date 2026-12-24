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
        height="719"
        src="/grace-medical-center-vizag-logo.png"
        width="2188"
      />
    </Link>
  );
}
