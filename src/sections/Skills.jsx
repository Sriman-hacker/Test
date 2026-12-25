import React from 'react';
import {
  BookmarkCheck,
  Calculator,
  Compass,
  Database,
  Feather,
  Laptop,
  LineChart,
  PieChart,
  Sigma,
  Sparkles,
  Table2,
  Workflow,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const iconMap = {
  Compass,
  Feather,
  LineChart,
  PieChart,
  BookmarkCheck,
  Database,
  Sigma,
  Table2,
  Calculator,
  Sparkles,
  Workflow,
  Laptop,
};

export default function Skills() {
  return (
    <section id="skills" className="section section--dark">
      <div className="container">
        <SectionHeading
          number="09"
          label="Technical & Professional Skills"
          title="Research Methods &"
          emphasis="Digital Toolkit"
          subtitle="Competencies developed through doctoral training, postgraduate commerce study, workshops, and certified programmes—presented honestly without arbitrary percentage ratings."
          variant="dark"
        />

        <div className="skills-groups">
          {profile.skills.map((group) => (
            <div className="skill-group-card reveal" key={group.group}>
              <div className="skill-group-card__head">
                <h3>{group.group}</h3>
                <p>{group.subtitle}</p>
              </div>
              <div className="skill-items">
                {group.items.map((item) => {
                  const Icon = iconMap[item.icon] || Compass;
                  return (
                    <div className="skill-item" key={item.name}>
                      <span className="skill-item__icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.detail}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Verified Government & Technical Qualifications */}
        <div className="certs-panel reveal">
          <h3>Additional Technical Qualifications (From Source CV)</h3>
          <div className="certs-grid">
            {profile.technicalQualifications.map((cert) => (
              <div className="cert-card" key={cert.course}>
                <span className="cert-card__year">{cert.year}</span>
                <h4>{cert.course}</h4>
                <p>{cert.board}</p>
                <span className="cert-card__grade">{cert.grade}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
