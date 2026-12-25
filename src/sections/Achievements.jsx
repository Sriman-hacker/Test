import React from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  FileText,
  Library,
  Presentation,
  Shield,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const iconMap = {
  BookOpen,
  FileText,
  Library,
  Presentation,
  Award,
  Shield,
};

const cardThemes = ['navy', 'grey', 'royal', 'gold', 'navy', 'grey'];

export default function Achievements() {
  return (
    <section id="achievements" className="section section--light">
      <div className="container">
        <SectionHeading
          number="10"
          label="Academic Achievements"
          title="Verified Research"
          emphasis="Output Dashboard"
          subtitle="Distinguishing peer-reviewed publications, ISBN proceedings, edited book chapters, paper presentations, event participation, and published patent applications."
          variant="light"
        />

        <div className="bento-grid">
          {profile.achievements.map((stat, idx) => {
            const Icon = iconMap[stat.icon] || Award;
            const theme = cardThemes[idx % cardThemes.length];
            const isDarkCard = theme === 'navy' || theme === 'royal';
            return (
              <a
                key={stat.id}
                href={stat.sectionHref}
                className={`bento-card bento-card--${theme} reveal`}
              >
                <div className="bento-card__top">
                  <Icon
                    size={22}
                    aria-hidden="true"
                    style={{
                      color: isDarkCard
                        ? 'var(--gold)'
                        : theme === 'gold'
                        ? 'var(--navy-deep)'
                        : 'var(--gold-ink)',
                    }}
                  />
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    style={{ opacity: 0.72 }}
                  />
                </div>
                <div>
                  <div className="bento-card__num">{stat.count}</div>
                  <div className="bento-card__label">{stat.label}</div>
                  <div className="bento-card__sub">{stat.breakdown}</div>
                </div>
              </a>
            );
          })}
        </div>

        <ul className="footnotes-list reveal" aria-label="Statistical reconciliation notes">
          {profile.achievementFootnotes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
