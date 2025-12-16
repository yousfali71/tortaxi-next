// src/features/about/AppDev.jsx
import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./AppDev.css";

export default function AppDev({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const bullets = [
    t.appPoint1,
    t.appPoint2,
    t.appPoint3,
    t.appPoint4,
    t.appPoint5,
  ].filter(Boolean);

  return (
    <Section id={id} variant="light">
      <div className="appd tt-grid-2 tt-grid-2--center">
        {/* Copy */}
        <div className="appd__copy">
          <h2 className="appd__title">{t.appTitle}</h2>
          {t.appLead && <p className="appd__lead">{t.appLead}</p>}

          <ul className="appd__list">
            {bullets.map((line, i) => (
              <li key={i} className="appd__li">
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Mockup image */}
        <div className="appd__media">
          <img
            className="appd__img"
            src="/assets/mockup.png"
            alt={t.appImgAlt1}
            loading="lazy"
            width="700"
            height="1000"
          />
        </div>
      </div>
    </Section>
  );
}
