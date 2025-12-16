// src/features/about/SpecialTransport.jsx
import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./SpecialTransport.css";

export default function SpecialTransport({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const kidsPoints = [t.kidsPoint1, t.kidsPoint2, t.kidsPoint3].filter(Boolean);
  const accessPoints = [t.accessPoint1, t.accessPoint2, t.accessPoint3].filter(
    Boolean
  );

  return (
    <Section id={id} variant="light">
      <h2 className="sp__title">{t.specialTitle}</h2>
      {t.specialLead && <p className="sp__lead">{t.specialLead}</p>}

      <div className="sp__cards">
        {/* Kids & families */}
        <article className="sp__card">
          <div className="sp__media">
            <img
              src="/assets/about/kids.webp"
              alt={t.kidsImgAlt}
              loading="lazy"
              width="600"
              height="400"
            />
          </div>
          <h3 className="sp__subtitle">{t.kidsTitle}</h3>
          <ul className="sp__list">
            {kidsPoints.map((p, i) => (
              <li key={i} className="sp__li">
                {p}
              </li>
            ))}
          </ul>
        </article>

        {/* Accessibility */}
        <article className="sp__card">
          <div className="sp__media">
            <img
              src="/assets/about/wheelchair.webp"
              alt={t.accessImgAlt}
              loading="lazy"
              width="600"
              height="400"
            />
          </div>
          <h3 className="sp__subtitle">{t.accessTitle}</h3>
          <ul className="sp__list">
            {accessPoints.map((p, i) => (
              <li key={i} className="sp__li">
                {p}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
