import React from "react";
import { FiMail, FiPhone, FiClock, FiMapPin } from "react-icons/fi";

export default function ContactInfo({ t, phoneE164, phoneDisplay, email }) {
  return (
    <aside className="contact-info">
      <div className="info-top">
        <span className="status-pill">● {t.online_now}</span>
        <a className="cta-call" href={`tel:${phoneE164}`}>
          {t.call_us}
        </a>
      </div>

      <ul className="info-list" aria-label={t.company_info}>
        <li className="info-item">
          <span className="icon-badge">
            <FiPhone />
          </span>
          <a className="value" href={`tel:${phoneE164}`}>
            {phoneDisplay}
          </a>
        </li>
        <li className="info-item">
          <span className="icon-badge">
            <FiMail />
          </span>
          <a className="value" href={`mailto:${email}`}>
            {email}
          </a>
        </li>
        <li className="info-item">
          <span className="icon-badge">
            <FiMapPin />
          </span>
          <span className="value">
            {t.address_line1} · {t.address_line2}
          </span>
        </li>
        <li className="info-item">
          <span className="icon-badge">
            <FiClock />
          </span>
          <span className="value">{t.hours_value}</span>
        </li>
      </ul>
    </aside>
  );
}
