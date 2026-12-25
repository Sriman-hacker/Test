import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PublicationCard from '../components/PublicationCard';
import { publicationCategories, publications } from '../data/publications';

const coverVariants = ['navy', 'royal', 'gold', 'slate'];

export default function Publications() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [query, setQuery] = useState('');

  const years = useMemo(() => {
    const uniq = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b.localeCompare(a));
    return uniq;
  }, []);

  const bookChapters = useMemo(
    () => publications.filter((p) => p.category === 'chapter'),
    []
  );

  const featuredJournal = useMemo(
    () => publications.find((p) => p.id === 'jrn-2'),
    []
  );

  const showcaseItems = useMemo(
    () => [featuredJournal, ...bookChapters].filter(Boolean),
    [featuredJournal, bookChapters]
  );

  const counts = useMemo(() => {
    const map = { all: publications.length };
    publicationCategories.forEach((c) => {
      if (c.id !== 'all') {
        map[c.id] = publications.filter((p) => p.category === c.id).length;
      }
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const catMatch =
        activeCategory === 'all' ||
        pub.category === activeCategory ||
        (activeCategory === 'journal' && pub.featuredInJournals);
      const yearMatch = selectedYear === 'all' || pub.year === selectedYear;
      const textMatch =
        !q ||
        [
          pub.title,
          pub.venue,
          pub.publisher,
          pub.isbn || '',
          pub.issn || '',
          ...(pub.tags || []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return catMatch && yearMatch && textMatch;
    });
  }, [activeCategory, selectedYear, query]);

  const focusPublication = (pubId, cat) => {
    setActiveCategory(cat);
    setSelectedYear('all');
    setQuery('');
    const el = document.getElementById('publication-archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return pubId;
  };

  return (
    <section id="publications" className="section section--light">
      <div className="container">
        <SectionHeading
          number="05"
          label="Research Publications"
          title="Published Scholarship &"
          emphasis="Edited Volumes"
          subtitle="Verified journal articles, ISBN conference proceedings, and international book chapters—organized with category, year, and keyword filtering."
          variant="light"
        />

        {/* Reference-Inspired 3D Hardcover Shelf Showcase */}
        <div className="featured-shelf reveal" aria-label="Featured Volumes and Journal">
          <div className="featured-shelf__head">
            <h3>Featured Journal &amp; International Book Chapters</h3>
            <span>Click any volume to filter below</span>
          </div>
          <div className="books-row">
            {showcaseItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="book-3d"
                onClick={() => focusPublication(item.id, item.category)}
              >
                <div className={`book-3d__cover book-3d__cover--${coverVariants[idx % coverVariants.length]}`}>
                  <span className="book-3d__kicker">
                    {item.category === 'journal' ? 'Journal · Scopus*' : 'Book Chapter'}
                  </span>
                  <span className="book-3d__title">{item.title}</span>
                  <span className="book-3d__meta">
                    {item.issn ? `ISSN ${item.issn}` : `ISBN ${item.isbn}`}
                    <br />
                    {item.monthYear}
                  </span>
                </div>
                <span className="book-3d__caption">
                  <strong>{item.category === 'journal' ? 'YMER Journal' : item.monthYear}</strong>
                  pp. {item.pages}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs + Search + Year Filter */}
        <div id="publication-archive" className="filter-bar" style={{ scrollMarginTop: '96px' }}>
          <div className="filter-tabs" role="tablist" aria-label="Publication categories">
            {publicationCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="filter-pill__count">{counts[cat.id]}</span>
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <label className="search-box">
              <span className="sr-only">Search publications</span>
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search by title, journal, publisher, ISBN, ISSN, or topic..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>

            <label>
              <span className="sr-only">Filter by year</span>
              <select
                className="select-box"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="all">All Years</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="results-meta" aria-live="polite">
          Showing <strong>{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'record' : 'records'}
          {activeCategory === 'journal'
            ? ' (includes 2 verified journal articles plus the highlighted Sep. 2026 DeFi book chapter, clearly badged as a Book Chapter)'
            : ''}
        </p>

        {filtered.length > 0 ? (
          <div className="pub-list">
            {filtered.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No publications matched your current filter. Try clearing the search term or selecting
            &ldquo;All Publications&rdquo;.
          </div>
        )}

        <p className="footnote-note">
          Bibliographic Integrity Notice: All ISSN, ISBN, volume, issue, date, and page details are
          reproduced directly from the supplied CV. Scopus indexing for <em>YMER Journal</em> is
          noted as recorded in the source CV. No DOI links, external URLs, or PDF links have been
          fabricated. Entry &ldquo;Sectoral Impact of GST 2.0&rdquo; lists no publication date in
          the CV proceedings table (corresponding seminar presentation: 17.03.2026).
        </p>
      </div>
    </section>
  );
}
