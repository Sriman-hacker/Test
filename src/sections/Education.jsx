import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section section--dark">
      <div className="container">
        <SectionHeading
          number="03"
          label="Academic Qualifications"
          title="Educational"
          emphasis="Timeline"
          subtitle="Progressive academic training in Commerce, Corporate Secretaryship, and full-time doctoral scholarship."
          variant="dark"
        />

        <div className="timeline">
          {education.map((item) => {
            const pctValue = item.score ? parseFloat(item.score) : null;
            return (
              <article
                key={item.id}
                className={`timeline-item reveal ${item.highlight ? 'is-current' : ''}`}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="edu-card">
                  <div className="edu-card__top">
                    <span
                      className={`edu-badge ${
                        item.status === 'Pursuing' ? 'edu-badge--pursuing' : ''
                      }`}
                    >
                      <GraduationCap size={13} aria-hidden="true" />
                      <span>{item.status === 'Pursuing' ? 'Pursuing (Full Time)' : item.mode}</span>
                    </span>
                    <span className="edu-year">{item.year}</span>
                  </div>

                  <h3 className="edu-card__degree">{item.degree}</h3>
                  <p className="edu-card__inst">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.institution}</span>
                  </p>
                  <p className="edu-card__summary">{item.summary}</p>

                  <div className="edu-meta">
                    <span>
                      <strong>Division:</strong> {item.division}
                    </span>
                    {item.score ? (
                      <span style={{ color: 'var(--gold-light)', fontWeight: 700 }}>
                        {item.score}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--gold-light)', fontWeight: 600 }}>
                        In Progress
                      </span>
                    )}
                  </div>

                  {pctValue ? (
                    <div className="edu-score-bar" aria-label={`Percentage obtained: ${item.score}`}>
                      <span style={{ width: `${Math.min(100, pctValue)}%` }} />
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
