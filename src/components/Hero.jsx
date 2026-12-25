import React, { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Download,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { profile, siteConfig } from '../data/profile';

const tickerMetrics = [
  'Ph.D. Research Scholar (Full Time) · Presidency College, Chennai',
  '02 Journal Publications',
  '05 Conference Proceedings (ISBN)',
  '04 International Book Chapters',
  '20 Research Paper Presentations (CV Summary)',
  '28 Seminar, Conference & Workshop Records',
  '02 Published Patent Applications',
  'Life Member · SSRA, Chennai',
];

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = 0;
    let height = 0;
    const particles = [];

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
      particles.length = 0;
      const count = Math.min(58, Math.floor((width * height) / 21000));
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.55 + 0.45,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          a: Math.random() * 0.55 + 0.2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 173, 102, ${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(214, 173, 102, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
      <div className="hero__ghost" aria-hidden="true">
        COMMERCE
      </div>

      <div className="container hero__grid">
        {/* Left Editorial Introduction */}
        <div>
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>Academic &amp; Research Portfolio</span>
          </div>

          <h1 className="hero__title">{profile.fullName}</h1>

          <p className="hero__roles">{profile.identityLine}</p>
          <p className="hero__creds">{profile.qualificationsLine}</p>
          <p className="hero__inst">
            <MapPin size={16} aria-hidden="true" />
            <span>{profile.institution}</span>
          </p>

          <p className="hero__tagline">&ldquo;{profile.tagline}&rdquo;</p>
          <p className="hero__intro">{profile.heroIntro}</p>

          <div className="hero__cta-row">
            <a
              href={siteConfig.cvFilePath}
              download={siteConfig.cvFileName}
              className="btn btn--gold"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Academic CV</span>
            </a>
            <a href="#research" className="btn btn--outline-gold">
              <Compass size={17} aria-hidden="true" />
              <span>Explore Research</span>
            </a>
            <a href="#publications" className="btn btn--ghost-light">
              <BookOpen size={16} aria-hidden="true" />
              <span>View Publications</span>
            </a>
          </div>

          <div className="hero__profiles">
            <span className="hero__profiles-label">Research Profiles</span>
            <a
              href={profile.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-chip"
            >
              <span>ORCID</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={profile.links.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-chip"
            >
              <span>Google Scholar</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={profile.links.googleSites}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-chip"
            >
              <span>Google Sites</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Portrait Stage with Antique Gold Orbital Rings */}
        <div className="hero__stage">
          <svg
            className="hero__orbit-svg"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="250"
              cy="250"
              rx="222"
              ry="194"
              transform="rotate(-18 250 250)"
              stroke="rgba(214, 173, 102, 0.28)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="250"
              cy="250"
              rx="238"
              ry="165"
              transform="rotate(24 250 250)"
              stroke="rgba(214, 173, 102, 0.2)"
              strokeWidth="1"
            />
            <circle cx="445" cy="182" r="4.5" fill="#D6AD66" />
            <circle cx="58" cy="316" r="3.5" fill="#ECD39E" />
          </svg>

          <figure className="portrait-frame">
            <div className="portrait-frame__inner">
              <picture>
                <source srcSet={siteConfig.portraitWebp} type="image/webp" />
                <img
                  src={siteConfig.portraitJpg}
                  alt="Portrait of D. Harikesavan, Ph.D. Research Scholar in Commerce at Presidency College, Chennai"
                  width="610"
                  height="850"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
            <figcaption className="portrait-badge">
              <GraduationCap size={15} aria-hidden="true" />
              <span>Ph.D. Scholar · Pursuing</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Bottom Antique Gold Marquee Ticker */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...tickerMetrics, ...tickerMetrics].map((item, idx) => (
            <span className="ticker__item" key={`${item}-${idx}`}>
              <span>{item}</span>
              <span className="ticker__dot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
