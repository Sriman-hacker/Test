import React, { useEffect, useState } from 'react';
import Navbar, { navItems } from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import About from './sections/About';
import Education from './sections/Education';
import Research from './sections/Research';
import Publications from './sections/Publications';
import Patents from './sections/Patents';
import Conferences from './sections/Conferences';
import Workshops from './sections/Workshops';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Memberships from './sections/Memberships';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Active navigation highlight via IntersectionObserver
    const sectionEls = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionEls.forEach((el) => navObserver.observe(el));

    // Subtle scroll-triggered editorial reveal animations
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.reveal');

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return () => navObserver.disconnect();
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Research />
        <Publications />
        <Patents />
        <Conferences />
        <Workshops />
        <Skills />
        <Achievements />
        <Memberships />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
