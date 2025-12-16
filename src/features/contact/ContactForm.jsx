import React from "react";
import { toast } from "react-toastify";
import { FiUser, FiMail, FiPhone, FiMessageSquare } from "react-icons/fi";

export default function ContactForm({ t, form, setForm, loading, setLoading }) {
  const onChange = (e) => {
    if (!e?.target?.name) return;
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Backend requires: name, email, subject, message
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      toast.error(t.validation_required);
      return;
    }

    // Map FE fields -> BE expected fields
    const params = new URLSearchParams({
      full_name: form.name,
      address_email: form.email,
      phone: form.phone || "",
      email_subject: form.subject,
      message: form.message,
    });

    try {
      setLoading(true);
      const res = await fetch("https://tortaxi.se/api/contact-us", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      // Try to parse response to surface validation messages
      let data = null;
      try {
        data = await res.json();
      } catch {
        /* non-JSON or empty */
      }

      // Consider success only if HTTP ok AND (no is_success flag OR it's true)
      const okFlag =
        res.ok && (data?.is_success === undefined || data?.is_success === true);

      if (!okFlag) {
        // Show first validation error if present
        const firstErr =
          data?.errors &&
          Object.values(data.errors)
            .flat()
            .find((m) => typeof m === "string");
        toast.error(firstErr || t.sent_fail);
        return;
      }

      toast.success(t.sent_ok);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      toast.error(t.sent_fail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <span className="icon">
          <FiUser />
        </span>
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder={t.placeholders.name}
          autoComplete="name"
          aria-label={t.placeholders.name}
        />
      </div>

      <div className="field">
        <span className="icon">
          <FiMail />
        </span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder={t.placeholders.email}
          autoComplete="email"
          aria-label={t.placeholders.email}
        />
      </div>

      <div className="field">
        <span className="icon">
          <FiPhone />
        </span>
        <input
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder={t.placeholders.phone}
          autoComplete="tel"
          aria-label={t.placeholders.phone}
        />
      </div>

      <div className="field">
        <span className="icon">
          <FiMessageSquare />
        </span>
        <input
          name="subject"
          value={form.subject}
          onChange={onChange}
          placeholder={t.placeholders.subject}
          aria-label={t.placeholders.subject}
        />
      </div>

      <div className="field textarea">
        <span className="icon">
          <FiMessageSquare />
        </span>
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          rows={5}
          placeholder={t.placeholders.message}
          aria-label={t.placeholders.message}
        />
      </div>

      <button type="submit" className="btn-send" disabled={loading}>
        {loading ? t.sending_button || t.sending : t.send_button || t.send}
      </button>
      <p className="privacy-note">{t.privacy_note}</p>
    </form>
  );
}
