import React from 'react';
import {
  BarChart3,
  BrainCircuit,
  Briefcase,
  Compass,
  Globe,
  Landmark,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const iconMap = {
  Landmark,
  BrainCircuit,
  Globe,
  TrendingUp,
  Wallet,
  ShieldCheck,
  ReceiptText,
  Briefcase,
  Compass,
  BarChart3,
};

export default function Research() {
  return (
    <section id="research" className="section section--grey">
      <div className="container">
        <SectionHeading
          number="04"
          label="Research Interests"
          title="Core Inquiry &"
          emphasis="Research Domains"
          subtitle="Ten interconnected research themes spanning digital finance, artificial intelligence in commerce, corporate governance, taxation, and empirical methodology."
          variant="light"
        />

        <div className="research-grid">
          {profile.researchInterests.map((area, idx) => {
            const Icon = iconMap[area.icon] || Compass;
            return (
              <article className="interest-card reveal" key={area.id}>
                <div className="interest-card__top">
                  <span className="interest-card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span className="interest-card__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="interest-card__title">{area.title}</h3>
                <p className="interest-card__desc">{area.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
