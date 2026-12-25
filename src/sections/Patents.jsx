import React from 'react';
import { FileCheck2, Info, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { patentDisclaimer, patents } from '../data/patents';

export default function Patents() {
  return (
    <section id="patents" className="section section--deep">
      <div className="container">
        <SectionHeading
          number="06"
          label="Patents & Innovation"
          title="Applied Innovation &"
          emphasis="Patent Records"
          subtitle="Two published Indian Patent Office application records addressing cybersecurity in electronic banking and customer feedback systems."
          variant="dark"
        />

        <div className="patents-grid">
          {patents.map((patent) => (
            <article className="patent-card reveal" key={patent.id}>
              <span className="patent-card__watermark" aria-hidden="true">
                {patent.index}
              </span>

              <div className="patent-card__head">
                <span className="badge badge--dark-gold">
                  <FileCheck2 size={13} aria-hidden="true" />
                  <span>{patent.status}</span>
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>
                  {patent.domain}
                </span>
              </div>

              <h3 className="patent-card__title">{patent.title}</h3>
              <p className="patent-card__summary">{patent.summary}</p>

              <dl className="patent-specs">
                <div>
                  <dt>Application Number</dt>
                  <dd>{patent.applicationNumber}</dd>
                </div>
                <div>
                  <dt>Patent Office Journal</dt>
                  <dd>{patent.journalNumber}</dd>
                </div>
                <div>
                  <dt>Jurisdiction</dt>
                  <dd style={{ color: 'var(--white)', fontWeight: 500 }}>{patent.jurisdiction}</dd>
                </div>
                <div>
                  <dt>Recorded Status</dt>
                  <dd style={{ color: 'var(--gold)', fontWeight: 600 }}>{patent.status}</dd>
                </div>
              </dl>

              <p className="patent-card__verify">
                <ShieldCheck
                  size={14}
                  aria-hidden="true"
                  style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px', color: 'var(--gold)' }}
                />
                {patent.verificationNote}
              </p>
            </article>
          ))}
        </div>

        <div className="disclaimer-box reveal" role="note">
          <Info size={18} aria-hidden="true" />
          <span>{patentDisclaimer}</span>
        </div>
      </div>
    </section>
  );
}
