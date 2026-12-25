import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Landmark,
  Mic2,
  Presentation,
  ShieldCheck,
  X,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { galleryCategories, galleryItems } from '../data/activities';

const iconMap = {
  Mic2,
  Presentation,
  Award,
  BookOpen,
  Landmark,
  ShieldCheck,
  BarChart3,
  BadgeCheck,
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % filtered.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;
  const ActiveIcon = activeItem ? iconMap[activeItem.icon] || ImagePlus : ImagePlus;

  return (
    <section id="gallery" className="section section--dark">
      <div className="container">
        <SectionHeading
          number="12"
          label="Academic Gallery"
          title="Milestones, Events &"
          emphasis="Certificates Archive"
          subtitle="Structured gallery with lightbox view reserved for genuine conference photographs, workshop moments, and certificate scans."
          variant="dark"
        />

        <div className="gallery-filters" role="tablist" aria-label="Gallery categories">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`gallery-filter-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setLightboxIdx(null);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid reveal">
          {filtered.map((item, idx) => {
            const Icon = iconMap[item.icon] || ImagePlus;
            return (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open gallery record: ${item.title}`}
              >
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="gallery-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="gallery-card__plate">
                    <span className="gallery-card__plate-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="gallery-card__slot">Archival Slot · Pending Photo</span>
                  </div>
                )}

                <div>
                  <div className="gallery-card__cat">{item.category}</div>
                  <h4>{item.title}</h4>
                  <p className="gallery-card__sub">{item.subtitle}</p>
                </div>

                <div className="gallery-card__foot">
                  <span>{item.date}</span>
                  <span style={{ color: 'var(--gold-light)' }}>Inspect →</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="disclaimer-box reveal" role="note">
          <ImagePlus size={18} aria-hidden="true" />
          <span>
            Authenticity Notice: Only the portrait photograph was supplied in the source CV, so no
            synthetic or stock conference images are presented as genuine events. Drop authentic
            photographs or certificate scans into <code>public/images/gallery/</code> and set{' '}
            <code>imageSrc</code> in <code>src/data/activities.js</code> to display them directly
            in this grid and lightbox.
          </span>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="lightbox__dialog">
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
            >
              <X size={18} />
            </button>

            <div className="lightbox__preview">
              {activeItem.imageSrc ? (
                <img src={activeItem.imageSrc} alt={activeItem.title} />
              ) : (
                <div>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 16,
                      border: '1px solid rgba(214,173,102,0.45)',
                      background: 'rgba(214,173,102,0.12)',
                      color: 'var(--gold)',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 1rem',
                    }}
                  >
                    <ActiveIcon size={30} />
                  </div>
                  <p style={{ color: 'var(--gold-light)', fontSize: '0.84rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Verified Milestone · Photo Upload Slot
                  </p>
                </div>
              )}
            </div>

            <div className="lightbox__body">
              <span className="badge badge--dark-gold">
                {activeItem.category} · {activeItem.date}
              </span>
              <h3>{activeItem.title}</h3>
              <p style={{ color: 'var(--gold-light)', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                {activeItem.subtitle}
              </p>
              <p>{activeItem.caption}</p>

              <div className="lightbox__nav">
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={() =>
                    setLightboxIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
                  }
                >
                  <ChevronLeft size={15} />
                  <span>Previous</span>
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)' }}>
                  {lightboxIdx + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={() => setLightboxIdx((prev) => (prev + 1) % filtered.length)}
                >
                  <span>Next</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
