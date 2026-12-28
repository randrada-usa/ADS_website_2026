import type { MetadataRoute } from "next";
import { siteContentEnabled } from "@/lib/sanity-env";
export default function robots(): MetadataRoute.Robots {
  const publicPages = { allow: "/", disallow: ["/studio", "/api/"] };
  if (siteContentEnabled) return { rules: { userAgent: "*", ...publicPages } };
  return {
    rules: [
      // Meta reads this to build link previews in Messenger and Facebook.
      { userAgent: "facebookexternalhit", ...publicPages },
      { userAgent: "*", disallow: "/" },
    ],
  };
}
