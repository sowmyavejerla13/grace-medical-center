import type { Config } from "@react-router/dev/config";

export default {
  ssr: true,
  prerender: [
    "/",
    "/services",
    "/about",
    "/faq",
    "/contact",
    "/locations-contact",
  ],
} satisfies Config;
