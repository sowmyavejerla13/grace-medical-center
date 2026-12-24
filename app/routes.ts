import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("services", "routes/services.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("locations-contact", "routes/locations-contact.tsx"),
  route("faq", "routes/faq.tsx"),
] satisfies RouteConfig;
