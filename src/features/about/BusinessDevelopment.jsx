// src/features/about/BusinessDevelopment.jsx
import React from "react";
import Section from "./Section";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";
import "./BusinessDevelopment.css";

// Revenue in MSEK (approx; last is forecast)
const revenues = [
  { year: 2021, v: 0.899 },
  { year: 2022, v: 5.762 },
  { year: 2023, v: 8.357 },
  { year: 2024, v: 11.675 },
  { year: 2025, v: 15.0 }, // forecast
];

export default function BusinessDevelopment({ id }) {
  const { language } = useLanguage();
  const t = texts[language];

  const max = Math.max(...revenues.map((r) => r.v));
  const pct = (val) => (val / max) * 100;

  const aria =
    language === "SV"
      ? "Omsättning (MSEK) 2021–2025, stapeldiagram"
      : "Revenue (MSEK) 2021–2025, bar chart";

  const disclaimer =
    t.growthDisclaimer ||
    (language === "SV"
      ? "*Siffrorna är ungefärliga"
      : "*Figures are approximate");

  const bullets = [
    t.growthPoint1,
    t.growthPoint2,
    t.growthPoint3,
    t.growthPoint4,
  ].filter(Boolean);

  return (
    <Section id={id} variant="dark">
      <div className="bd">
        <div className="bd__wrap tt-grid-2 tt-grid-2--center">
          {/* Copy */}
          <div className="bd__copy">
            <h2 className="bd__title">{t.growthTitle}</h2>
            <p className="bd__lead">{t.growthLead}</p>

            <ul className="bd__list">
              {bullets.map((line, i) => (
                <li key={i} className="bd__li">
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <small className="bd__note">{disclaimer}</small>
          </div>

          {/* Chart */}
          <figure className="bd__chart" role="img" aria-label={aria}>
            <div className="bd__chart-inner">
              {revenues.map((r, i) => (
                <div key={r.year} className="bd__bar">
                  <span
                    className="bd__bar-fill"
                    style={{ height: `${pct(r.v)}%` }}
                    aria-hidden="true"
                  />
                  <span className="bd__val">
                    {new Intl.NumberFormat(
                      language === "SV" ? "sv-SE" : "en-US",
                      {
                        maximumFractionDigits: 3,
                      }
                    ).format(r.v)}
                    <span className="bd__unit"> MSEK</span>
                  </span>
                  <span className="bd__yr">{r.year}</span>
                </div>
              ))}
            </div>
            <figcaption className="sr-only">
              {language === "SV"
                ? "Staplar visar intäkter per år i MSEK."
                : "Bars show annual revenue in MSEK."}
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
