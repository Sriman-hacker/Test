import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { navItems } from './Navbar';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <h3>{profile.shortName}</h3>
              <p style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                {profile.currentPosition}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-dark-muted)', marginBottom: '0.85rem' }}>
                {profile.institution} · {profile.location}
              </p>
              <a
                href={`mailto:${profile.email}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: 'var(--gold-light)',
                  fontSize: '0.88rem',
                }}
              >
                <Mail size={15} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>

            <div>
              <h4>Quick Navigation</h4>
              <ul className="footer__links">
                {navItems.slice(0, 10).map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Scholarly Profiles</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <li>
                  <a
                    href={profile.links.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.86rem', color: 'var(--text-dark-secondary)' }}
                  >
                    <span>ORCID: {profile.links.orcidId}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.86rem', color: 'var(--text-dark-secondary)' }}
                  >
                    <span>Google Scholar</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.googleSites}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.86rem', color: 'var(--text-dark-secondary)' }}
                  >
                    <span>Google Sites Profile</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li style={{ marginTop: '0.35rem' }}>
                  <a href="#cv" style={{ fontSize: '0.86rem', color: 'var(--gold-light)' }}>
                    Download Academic CV →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} {profile.shortName}. All academic records verified from supplied CV.</span>
            <a
              href="#home"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--gold-light)' }}
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {showTop ? (
        <button
          type="button"
          className="to-top"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      ) : null}
    </>
  );
}
