import React, { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '../data/profile';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot spam trap
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const lastSubmitRef = useRef(0);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please write a brief message (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Silent honeypot drop for bots
    if (form.website) {
      return;
    }

    // Simple client-side cooldown spam protection (10s)
    const now = Date.now();
    if (now - lastSubmitRef.current < 10000) {
      setStatus({
        type: 'info',
        text: 'Please wait a few seconds before preparing another inquiry.',
      });
      return;
    }

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus(null);
      return;
    }

    lastSubmitRef.current = now;
    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${form.subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoHref = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;

    setStatus({
      type: 'success',
      mailtoHref,
      name: form.name.trim(),
    });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Hidden honeypot field */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Dr. / Prof. / Your Name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="field__error">{errors.name}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="name@institution.edu"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="field__error">{errors.email}</span> : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="Research collaboration, seminar invitation, or reprint request"
          value={form.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject ? <span className="field__error">{errors.subject}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          placeholder="Share details of your academic inquiry or collaboration proposal..."
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <span className="field__error">{errors.message}</span> : null}
      </div>

      <div>
        <button type="submit" className="btn btn--gold">
          <Send size={16} aria-hidden="true" />
          <span>Prepare Email Message</span>
        </button>
      </div>

      {status?.type === 'success' ? (
        <div className="form-status" role="status">
          Thank you, <strong>{status.name}</strong>. Because this static portfolio runs directly on
          Vercel without a backend mail server, your message is ready to send via your email app:{' '}
          <a href={status.mailtoHref}>Click here to open your email draft to {profile.email}</a>.
        </div>
      ) : null}

      {status?.type === 'info' ? (
        <div className="form-status" role="status">
          {status.text}
        </div>
      ) : null}
    </form>
  );
}
