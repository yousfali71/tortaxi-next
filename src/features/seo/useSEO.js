import { useEffect } from "react";

export default function useSEO({ title, description, lang = "EN", jsonLd }) {
  useEffect(() => {
    const prevTitle = document.title;
    const html = document.documentElement;

    if (lang) html.setAttribute("lang", lang.toLowerCase());
    if (title) document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    if (description) meta.content = description;

    let ldScript;
    if (jsonLd) {
      ldScript = document.createElement("script");
      ldScript.type = "application/ld+json";
      ldScript.text = JSON.stringify(jsonLd);
      document.head.appendChild(ldScript);
    }

    return () => {
      document.title = prevTitle;
      if (ldScript) document.head.removeChild(ldScript);
    };
  }, [title, description, lang, jsonLd]);
}
