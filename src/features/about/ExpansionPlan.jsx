import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./ExpansionPlan.css";

export default function ExpansionPlan({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const bullets = [
    t.expansionPoint1,
    t.expansionPoint2,
    t.expansionPoint3,
    t.expansionPoint4,
  ].filter(Boolean);

  return (
    <Section id={id} variant="light">
      <div className="xp">
        <div className="xp__wrap tt-grid-2">
          {/* Copy */}
          <div className="xp__copy">
            <h2 className="xp__title">{t.expansionTitle}</h2>
            {t.expansionLead && <p className="xp__lead">{t.expansionLead}</p>}

            <ul className="xp__list">
              {bullets.map((line, i) => (
                <li key={i} className="xp__li">
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <figure
            className="xp__map"
            role="group"
            aria-label={t.expansionMapAlt}
          >
            <div className="xp__map-frame">
              <img
                className="xp__img"
                src="/assets/about/sweden-map.webp"
                alt={t.expansionMapAlt}
                loading="lazy"
                width="1200"
                height="1600"
              />

              {/* Pins (adjust left/top % to match your image) */}
              <button className="xp__pin xp__pin--gbg" aria-label="Göteborg" />
              <button className="xp__pin xp__pin--boras" aria-label="Borås" />
              <button
                className="xp__pin xp__pin--uppsala"
                aria-label="Uppsala"
              />
              <button className="xp__pin xp__pin--malmo" aria-label="Malmö" />
            </div>
            <figcaption className="sr-only">{t.expansionMapAlt}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
