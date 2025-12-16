// src/features/about/DigitalPresence.jsx
import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./DigitalPresence.css";

export default function DigitalPresence({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const bullets = [
    t.digitalPoint1,
    t.digitalPoint2,
    t.digitalPoint3,
    t.digitalPoint4,
    t.digitalPoint5,
  ].filter(Boolean);

  return (
    <Section id={id} variant="light">
      <div className="dp">
        {/* Decorative halo */}
        <div aria-hidden className="dp__halo" />

        <div className="dp__wrap">
          <div
            className="dp__copy"
            itemScope
            itemType="https://schema.org/ItemList"
          >
            <h2 className="dp__title" itemProp="name">
              {t.digitalTitle}
            </h2>

            <ul className="dp__list" itemProp="itemListElement">
              {bullets.map((line, idx) => (
                <li
                  key={idx}
                  className="dp__li"
                  itemScope
                  itemType="https://schema.org/ListItem"
                >
                  <meta itemProp="position" content={String(idx + 1)} />
                  <span itemProp="name">{line}</span>
                </li>
              ))}
            </ul>

            <a
              className="dp__link"
              href="https://tortaxi.se"
              target="_blank"
              rel="noopener external"
              aria-label={t.digitalLink}
            >
              {t.digitalLink}
            </a>
          </div>

          <figure
            className="dp__media"
            itemProp="image"
            role="group"
            aria-label={t.digitalImgAlt}
          >
            <div className="dp__device">
              <img
                className="dp__img"
                src="/assets/about/site-mock.webp"
                alt={t.digitalImgAlt}
                loading="lazy"
                width="1400"
                height="980"
              />
              {/* subtle reflection */}
              <span aria-hidden className="dp__gloss" />
            </div>
            <figcaption className="sr-only">{t.digitalImgAlt}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
