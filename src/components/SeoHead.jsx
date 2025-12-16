// Lightweight SEO without react-helmet
import { useEffect } from "react";

export default function SeoHead({
  title = "Tor Taxi — Contact",
  description = "Contact Tor Taxi AB in Gothenburg. We’re here to help with bookings, questions, and support.",
  locale = "en",
  url = "https://tortaxi.se/contact",
  ogImage = "/og-default.jpg",
}) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name, content, attr = "name") => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", url, "property");
    setMeta("og:image", ogImage, "property");
    setMeta("og:locale", locale, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", ogImage);

    // optional canonical
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, locale, url, ogImage]);

  return null;
}
