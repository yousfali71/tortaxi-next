"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/features/contact/ContactForm";
import ContactInfo from "@/features/contact/ContactInfo";
import ContactMapCard from "@/features/contact/ContactMapCard";
import { useLanguage } from "@/hooks/useLanguage";
import texts from "@/lang/texts";
import "@/styles/contact.css";

export default function ContactPage() {
  const { language } = useLanguage();
  const t = texts[language as keyof typeof texts] || texts["EN"];
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const phoneE164 = "+46702229837";
  const phoneDisplay = "+46 70 222 98 37";
  const email = "info@tortaxi.se";

  return (
    <>
      <Navbar />
      <main className="contact-wrap container">
        <header className="contact-head">
          <h1>{t.contactH1Title}</h1>
          <p className="contact-blurb">{t.contactBlurb}</p>
        </header>

        <div className="contact-columns">
          <ContactInfo
            t={{
              online_now: t.contactOnlineNow,
              call_us: t.contactCallUs,
              company_info: t.contactCompanyInfo,
              address_line1: t.contactAddressLine1,
              address_line2: t.contactAddressLine2,
              hours_value: t.contactHoursValue,
            }}
            phoneE164={phoneE164}
            phoneDisplay={phoneDisplay}
            email={email}
          />

          <ContactForm
            t={{
              validation_required: t.contactValidationRequired,
              sent_ok: t.contactSentOk,
              sent_fail: t.contactSentFail,
              placeholders: {
                name: t.contactPHName,
                email: t.contactPHEmail,
                phone: t.contactPHPhone,
                subject: t.contactPHSubject,
                message: t.contactPHMessage,
              },
              send_button: t.contactSend,
              sending_button: t.contactSending,
              privacy_note: t.contactPrivacyNote,
            }}
            form={form}
            setForm={setForm}
            loading={loading}
            setLoading={setLoading}
          />
        </div>

        <ContactMapCard phoneE164={phoneE164} />
      </main>
      <Footer />
    </>
  );
}
