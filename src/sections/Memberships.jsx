import React, { useState } from 'react';
import { ArrowUpRight, BadgeCheck, Check, Copy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const profileBadges = {
  ORCID: 'iD',
  'Google Scholar': 'GS',
  'Google Sites': 'W',
};

export default function Memberships() {
  const [copiedName, setCopiedName] = useState(null);

  const handleCopy = async (text, name) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedName(name);
      window.setTimeout(() => setCopiedName(null), 1800);
    } catch {
      setCopiedName(null);
    }
  };

  return (
    <section id="memberships" className="section section--grey">
      <div className="container">
        <SectionHeading
          number="11"
          label="Memberships & Research Profiles"
          title="Professional Affiliations &"
          emphasis="Academic Identity"
          subtitle="Verified professional body membership and persistent scholarly profile links."
          variant="light"
        />

        {/* Life Member Card */}
        {profile.memberships.map((mem) => (
          <article className="membership-card reveal" key={mem.organization}>
            <div className="membership-seal" aria-hidden="true">
              {mem.monogram}
            </div>
            <div>
              <h3>{mem.organization}</h3>
              <p className="membership-card__loc">{mem.location}</p>
              <p>{mem.description}</p>
            </div>
            <div>
              <span className="badge badge--dark-gold" style={{ padding: '0.45rem 1rem', fontSize: '0.78rem' }}>
                <BadgeCheck size={15} aria-hidden="true" />
                <span>{mem.membershipType}</span>
              </span>
            </div>
          </article>
        ))}

        {/* Persistent Research Profiles */}
        <div className="profiles-grid">
          {profile.academicProfiles.map((item) => (
            <article className="research-profile-card reveal" key={item.name}>
              <div className="research-profile-card__head">
                <span className="research-profile-card__icon" aria-hidden="true">
                  {profileBadges[item.name] || 'R'}
                </span>
                <span className="badge badge--gold">{item.badge}</span>
              </div>
              <h4>{item.name}</h4>
              <span className="research-profile-card__handle">{item.handle}</span>
              <p>{item.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy btn--sm"
                >
                  <span>Visit Profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--outline-navy btn--sm"
                  onClick={() => handleCopy(item.url, item.name)}
                >
                  {copiedName === item.name ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedName === item.name ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
