import React from 'react';
import { Award, BookOpenCheck, Cpu, TrendingUp } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile, siteConfig } from '../data/profile';

const pillars = [
  {
    icon: BookOpenCheck,
    title: 'Empirical Commerce Inquiry',
    desc: 'Grounded in corporate secretaryship, accounting, financial literacy, and tax compliance.',
  },
  {
    icon: Cpu,
    title: 'Emerging Technologies',
    desc: 'Investigating AI in cloud accounting, DeFi protocols, BNPL finance, and digital banking.',
  },
  {
    icon: TrendingUp,
    title: 'Policy & SDG Alignment',
    desc: 'Connecting Union Budget analysis, MSME growth, and financial awareness to sustainable goals.',
  },
  {
    icon: Award,
    title: 'Research & Innovation',
    desc: 'Active conference presenter, edited-volume author, and applicant on two published patents.',
  },
];

export default function About() {
  return (
    <section id="about" className="section section--light">
      <div className="container">
        <SectionHeading
          number="02"
          label="About Me"
          title="Scholarly Journey &"
          emphasis="Academic Identity"
          subtitle="Building a rigorous research foundation at the crossroads of commerce, financial technology, governance, and sustainable development."
          variant="light"
        />

        <div className="about-grid">
          {/* Editorial Scholar Dossier Card */}
          <aside className="dossier-card reveal" aria-label="Academic Profile Summary">
            <div className="dossier-card__media">
              <picture>
                <source srcSet={siteConfig.portraitWebp} type="image/webp" />
                <img
                  src={siteConfig.portraitJpg}
                  alt="D. Harikesavan academic portrait"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div className="dossier-card__body">
              <h3 className="dossier-card__name">{profile.shortName}</h3>
              <p className="dossier-card__role">{profile.currentPosition}</p>
              <ul className="dossier-list">
                {profile.biography.highlights.map((item) => (
                  <li key={item.label}>
                    <span className="dossier-list__k">{item.label}</span>
                    <span className="dossier-list__v">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Editorial Biography */}
          <div className="about-copy reveal">
            <p className="about-copy__lead">{profile.biography.lead}</p>
            {profile.biography.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="about-pillars">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div className="about-pillar" key={title}>
                  <Icon size={20} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
