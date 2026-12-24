import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: [
    "/",
    "/services",
    "/about",
    "/faq",
    "/contact",
    "/locations-contact",
  ],
} satisfies Config;
