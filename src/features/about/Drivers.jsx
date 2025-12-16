import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

import "./Drivers.css";

export default function Drivers({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const criteria = [
    t.driversPoint1,
    t.driversPoint2,
    t.driversPoint3,
    t.driversPoint4,
  ].filter(Boolean);
  const training = [t.driversTrain1, t.driversTrain2].filter(Boolean);
  const hygiene = [t.driversClean1, t.driversClean2].filter(Boolean);

  return (
    <Section id={id} variant="light">
      <div className="dv tt-grid-2 tt-grid-2--center">
        <div className="dv__copy">
          <h2 className="dv__title">{t.driversTitle}</h2>

          <h4 className="dv__h4">{t.driversCriteria}</h4>
          <ul className="dv__list">
            {criteria.map((item, i) => (
              <li key={`c-${i}`} className="dv__li">
                {item}
              </li>
            ))}
          </ul>

          <h4 className="dv__h4">{t.driversTraining}</h4>
          <ul className="dv__list">
            {training.map((item, i) => (
              <li key={`t-${i}`} className="dv__li">
                {item}
              </li>
            ))}
          </ul>

          <h4 className="dv__h4">{t.driversHygiene}</h4>
          <ul className="dv__list">
            {hygiene.map((item, i) => (
              <li key={`h-${i}`} className="dv__li">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <figure className="dv__media">
          <img
            src="/assets/about/drivers.webp"
            alt={t.driversImgAlt || "Tor Taxi drivers"}
            loading="lazy"
            width="1200"
            height="800"
          />
          <figcaption className="sr-only">
            {t.driversImgAlt || "Tor Taxi drivers"}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
