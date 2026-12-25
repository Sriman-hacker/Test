import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  Eye,
  Mail,
  MapPin,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { profile, siteConfig } from '../data/profile';

export default function Contact() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <>
      {/* 13. Dedicated Download Academic CV Section */}
      <section id="cv" className="section section--light">
        <div className="container">
          <SectionHeading
            number="13"
            label="Curriculum Vitae"
            title="Download Academic"
            emphasis="CV (PDF)"
            subtitle="Access a clean, print-ready public academic CV PDF compiled directly from verified education, publication, conference, workshop, and patent records."
            variant="light"
          />

          <div className="cv-grid">
            {/* Left Actions & Metadata */}
            <div className="reveal">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
                <span className="badge badge--navy">
                  <Calendar size={12} aria-hidden="true" />
                  <span>Last Updated: {siteConfig.lastUpdated}</span>
                </span>
                <span className="badge badge--gold">
                  <ShieldCheck size={12} aria-hidden="true" />
                  <span>Public Privacy-Safe Edition</span>
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
                  color: 'var(--navy)',
                  marginBottom: '0.85rem',
                }}
              >
                D. Harikesavan — Academic Curriculum Vitae
              </h3>

              <p style={{ color: 'var(--text-light-secondary)', lineHeight: 1.72, maxWidth: '56ch' }}>
                {profile.cvSummaryMeta.pageNote}. Suitable for doctoral committees, academic
                collaborations, journal reviewers, conference organizers, and fellowship
                applications.
              </p>

              <div className="cv-actions">
                <a
                  href={siteConfig.cvFilePath}
                  download={siteConfig.cvFileName}
                  className="btn btn--navy"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Download PDF CV</span>
                </a>

                <button
                  type="button"
                  className="btn btn--outline-navy"
                  onClick={() => setPreviewOpen(true)}
                >
                  <Eye size={17} aria-hidden="true" />
                  <span>Preview PDF</span>
                </button>

                <button
                  type="button"
                  className="btn btn--outline-navy"
                  onClick={() => window.print()}
                >
                  <Printer size={17} aria-hidden="true" />
                  <span>Print CV</span>
                </button>
              </div>

              <p className="cv-info-note">{profile.cvSummaryMeta.note}</p>
            </div>

            {/* Right Crisp A4 Academic Summary Preview Sheet */}
            <div className="cv-sheet reveal" aria-label="Academic CV Quick Summary">
              <div className="cv-sheet__header">
                <img
                  src={siteConfig.portraitJpg}
                  alt="D. Harikesavan CV portrait preview"
                  loading="lazy"
                />
                <div>
                  <h4>{profile.fullName}</h4>
                  <p>{profile.currentPosition}</p>
                  <p style={{ opacity: 0.85 }}>{profile.institution}</p>
                </div>
              </div>
              <div className="cv-sheet__body">
                <div className="cv-sheet__row">
                  <span>Current Programme</span>
                  <strong>Ph.D. Commerce (Pursuing)</strong>
                </div>
                <div className="cv-sheet__row">
                  <span>Postgraduate</span>
                  <strong>M.Com. (General), 2026 · 73%</strong>
                </div>
                <div className="cv-sheet__row">
                  <span>Undergraduate</span>
                  <strong>B.Com. (CS), 2024 · 66.64%</strong>
                </div>
                <div className="cv-sheet__row">
                  <span>Publications</span>
                  <strong>2 Journals · 5 Proceedings · 4 Chapters</strong>
                </div>
                <div className="cv-sheet__row">
                  <span>Presentations &amp; Events</span>
                  <strong>20 Presented · 28 Participated</strong>
                </div>
                <div className="cv-sheet__row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <span>Patents (Published App.)</span>
                  <strong>202341007331 A · 202341040383 A</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Preview Modal */}
      {previewOpen ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Academic CV PDF Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewOpen(false);
          }}
        >
          <div className="lightbox__dialog" style={{ width: 'min(920px, 100%)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 1.25rem',
                borderBottom: '1px solid var(--rule-dark)',
              }}
            >
              <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--gold-light)' }}>
                {siteConfig.cvFileName}
              </strong>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <a
                  href={siteConfig.cvFilePath}
                  download={siteConfig.cvFileName}
                  className="btn btn--gold btn--sm"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  aria-label="Close PDF preview"
                  onClick={() => setPreviewOpen(false)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid rgba(214,173,102,0.45)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--gold-light)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <object
              data={siteConfig.cvFilePath}
              type="application/pdf"
              aria-label="D. Harikesavan Academic CV Preview"
              className="cv-modal-iframe"
            >
              <div
                style={{
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  color: 'var(--navy)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <p style={{ maxWidth: '46ch', fontSize: '0.96rem', lineHeight: 1.6 }}>
                  Your browser or embedded viewer does not display inline PDFs directly. You can
                  open the full 3-page Academic CV in a new tab or download it below.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                  <a
                    href={siteConfig.cvFilePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-navy btn--sm"
                  >
                    <Eye size={15} />
                    <span>Open PDF in New Tab</span>
                  </a>
                  <a
                    href={siteConfig.cvFilePath}
                    download={siteConfig.cvFileName}
                    className="btn btn--navy btn--sm"
                  >
                    <Download size={15} />
                    <span>Download PDF CV</span>
                  </a>
                </div>
              </div>
            </object>
          </div>
        </div>
      ) : null}

      {/* 14. Contact Section */}
      <section id="contact" className="section section--deep">
        <div className="container">
          <SectionHeading
            number="14"
            label="Contact"
            title="Academic Inquiries &"
            emphasis="Collaboration"
            subtitle="Open to research collaborations, invited talks, co-authorship discussions, seminar invitations, and publication reprint requests."
            variant="dark"
          />

          <div className="contact-grid">
            <aside className="contact-card reveal">
              <p className="contact-card__quote">
                &ldquo;Thoughtful scholarship grows through dialogue, peer exchange, and shared
                curiosity.&rdquo;
              </p>

              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.2rem' }}>
                  {profile.shortName}
                </h3>
                <p style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>
                  {profile.currentPosition}
                </p>
                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.88rem',
                    color: 'var(--text-dark-muted)',
                    marginTop: '0.25rem',
                  }}
                >
                  <MapPin size={14} aria-hidden="true" />
                  <span>{profile.institution}</span>
                </p>
              </div>

              <div className="contact-email-box">
                <a
                  href={`mailto:${profile.email}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Mail size={16} style={{ color: 'var(--gold)' }} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={handleCopyEmail}
                >
                  {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                <a
                  href={profile.links.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-chip"
                >
                  <span>ORCID</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={profile.links.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-chip"
                >
                  <span>Google Scholar</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={profile.links.googleSites}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-chip"
                >
                  <span>Google Sites</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)', lineHeight: 1.55 }}>
                Privacy Notice: Only official academic contact details are displayed publicly. No
                private residential address, date of birth, or personal ID numbers are published on
                this website.
              </p>
            </aside>

            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
