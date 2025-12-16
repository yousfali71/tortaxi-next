// src/features/about/Vision.jsx
import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./Vision.css";

export default function Vision({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  return (
    <Section id={id} variant="light" className="vision">
      <div className="vision__inner">
        <h2 className="vision__title">{t.visionTitle}</h2>
        <p className="vision__lead">{t.visionLead}</p>

        {/* Last sentence shown normally, no background */}
        <p className="vision__quote">{t.visionQuote}</p>
      </div>
    </Section>
  );
}
