import { useEffect, useState } from "react";
import { whatsappContactUrl } from "../lib/site";
import { Icon } from "./icons";

export function FloatingWhatsApp() {
  const [obscuresContent, setObscuresContent] = useState(false);

  useEffect(() => {
    const button = document.querySelector<HTMLElement>(".whatsapp-float");
    if (!button) return;

    let frame = 0;
    const updateVisibility = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = 0;
        const buttonRect = button.getBoundingClientRect();
        const overlapsContent = [
          ...document.querySelectorAll<HTMLElement>(
            "main h1, main h2, main h3, main p, main li, main summary, main address, main a, main button, footer a",
          ),
        ].some((element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.width > 0 &&
            rect.height > 0 &&
            rect.right > buttonRect.left &&
            rect.left < buttonRect.right &&
            rect.bottom > buttonRect.top &&
            rect.top < buttonRect.bottom
          );
        });

        setObscuresContent(overlapsContent);
      });
    };

    const main = document.querySelector("main") ?? document.body;
    const observer = new MutationObserver(updateVisibility);
    observer.observe(main, { childList: true, subtree: true, characterData: true });
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    updateVisibility();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <a
      aria-label="Chat with us on WhatsApp"
      aria-hidden={obscuresContent}
      className={`whatsapp-float fixed bottom-5 right-4 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#16834b] text-white shadow-[0_8px_24px_#0d49344a] transition-transform duration-200 hover:scale-105 hover:bg-[#116b3d] hover:shadow-[0_12px_30px_#0d49345c] active:scale-95 sm:bottom-6 sm:right-6 ${obscuresContent ? "invisible pointer-events-none" : ""}`}
      href={whatsappContactUrl}
      rel="noreferrer"
      tabIndex={obscuresContent ? -1 : undefined}
      target="_blank"
      title="Chat with us on WhatsApp"
    >
      <Icon className="h-7 w-7" name="whatsapp" />
    </a>
  );
}
