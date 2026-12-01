import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Crawling stays open before the launch too: a search engine has to open a page
// to read its `noindex`.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("sitemap.xml", SITE_URL).href,
  };
}
