import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profile, siteConfig } from '../data/profile';

export const navItems = [
  { id: 'home', label: 'Home', num: '01', theme: 'dark' },
  { id: 'about', label: 'About', num: '02', theme: 'light' },
  { id: 'education', label: 'Education', num: '03', theme: 'dark' },
  { id: 'research', label: 'Research', num: '04', theme: 'light' },
  { id: 'publications', label: 'Publications', num: '05', theme: 'light' },
  { id: 'patents', label: 'Patents', num: '06', theme: 'dark' },
  { id: 'conferences', label: 'Conferences', num: '07', theme: 'light' },
  { id: 'workshops', label: 'Workshops', num: '08', theme: 'light' },
  { id: 'skills', label: 'Skills', num: '09', theme: 'dark' },
  { id: 'achievements', label: 'Achievements', num: '10', theme: 'light' },
  { id: 'memberships', label: 'Memberships', num: '11', theme: 'light' },
  { id: 'gallery', label: 'Gallery', num: '12', theme: 'dark' },
  { id: 'cv', label: 'CV', num: '13', theme: 'light' },
  { id: 'contact', label: 'Contact', num: '14', theme: 'dark' },
];

const compactIds = new Set(['about', 'education', 'research', 'publications', 'patents', 'achievements', 'contact']);

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      const onKey = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, [menuOpen]);

  const activeTheme = navItems.find((n) => n.id === activeSection)?.theme || 'dark';

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#home" className="brand" aria-label="D. Harikesavan Home">
            <span className="brand__mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand__text">
              <span className="brand__name">{profile.shortName}</span>
              <span className="brand__role">Commerce Scholar</span>
            </span>
          </a>

          {/* Full 14-item desktop navigation on wide screens (>= 1380px) */}
          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'is-active' : ''}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Balanced 7-item navigation on medium laptops (960px–1379px) */}
            <ul className="nav-links--compact">
              {navItems
                .filter((item) => compactIds.has(item.id))
                .map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={activeSection === item.id ? 'is-active' : ''}
                      aria-current={activeSection === item.id ? 'true' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href={siteConfig.cvFilePath}
              download={siteConfig.cvFileName}
              className="btn btn--gold btn--sm nav-cv-btn"
            >
              <Download size={14} aria-hidden="true" />
              <span>CV</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="full-nav-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Left Chapter Progress Rail (desktop >= 1320px) */}
      <aside
        className={`chapter-rail ${activeTheme === 'light' ? 'is-light' : ''}`}
        aria-label="Page section progress"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`chapter-rail__dot ${activeSection === item.id ? 'is-active' : ''}`}
            aria-label={`Jump to ${item.label}`}
          >
            <span className="chapter-rail__tip">
              {item.num} · {item.label}
            </span>
          </a>
        ))}
      </aside>

      {/* Fullscreen Editorial Menu Overlay */}
      {menuOpen ? (
        <div
          id="full-nav-drawer"
          className="drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
        >
          <div className="drawer-top">
            <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
              <span className="brand__mark">{profile.monogram}</span>
              <span className="brand__text">
                <span className="brand__name">{profile.shortName}</span>
                <span className="brand__role">Presidency College, Chennai</span>
              </span>
            </a>
            <button
              type="button"
              className="drawer-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="drawer-grid" aria-label="Full Section Index">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-link__num">{item.num}</span>
                <span className="drawer-link__label">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="drawer-footer">
            <span>{profile.currentPosition} · {profile.institution}</span>
            <a
              href={siteConfig.cvFilePath}
              download={siteConfig.cvFileName}
              className="btn btn--gold btn--sm"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={14} aria-hidden="true" />
              Download Academic CV
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
