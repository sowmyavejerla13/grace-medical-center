import type { ReactNode } from "react";

export type IconName =
  | "clinical"
  | "laboratory"
  | "xray"
  | "screening"
  | "report"
  | "location"
  | "phone"
  | "message"
  | "email"
  | "check"
  | "passport"
  | "appointment"
  | "arrow"
  | "play"
  | "whatsapp";

const paths: Record<IconName, ReactNode> = {
  clinical: (
    <>
      <path d="M8 3v4M16 3v4M5 8h14" />
      <rect x="4" y="5" width="16" height="16" rx="3" />
      <path d="M12 11v6M9 14h6" />
    </>
  ),
  laboratory: (
    <>
      <path d="M9 3h6M10 3v6l-5 8.5A2.3 2.3 0 0 0 7 21h10a2.3 2.3 0 0 0 2-3.5L14 9V3" />
      <path d="M8 15h8" />
    </>
  ),
  xray: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M8 8v8M16 8v8M12 7v10M8 12h8" />
    </>
  ),
  screening: (
    <>
      <path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  report: (
    <>
      <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z" />
  ),
  message: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.6 8.6 0 0 1-3.7-.8L4 20l1.5-3.8A7.2 7.2 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  passport: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <circle cx="12" cy="11" r="3" />
      <path d="M9 11h6M12 8a7 7 0 0 0 0 6M8 17h8" />
    </>
  ),
  appointment: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  play: <path d="m9 6 10 6-10 6V6Z" />,
  whatsapp: (
    <>
      <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-3.8a8.2 8.2 0 1 1 15.1-4.5Z" />
      <path d="M8.2 8.1c.2-.4.4-.5.7-.5h.5c.2 0 .4.2.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.4.7 1 1.3 1.6 1.8.7.6 1.4 1 1.9 1.2.2.1.4 0 .6-.2l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.3.3.3.5 0 .3-.2.8-.5 1.1-.3.3-.8.5-1.2.5-.6 0-1.3-.2-2.2-.6-.9-.4-1.9-1.1-2.8-2.1-.8-.8-1.5-1.8-1.9-2.7-.4-.8-.5-1.4-.5-1.9 0-.5.2-.9.4-1.2.2-.3.4-.5.7-.7Z" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}
