import React, { useMemo, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { conferences, highlightedThemes } from '../data/conferences';

export default function Conferences() {
  const [selectedTheme, setSelectedTheme] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [query, setQuery] = useState('');

  const years = useMemo(
    () => Array.from(new Set(conferences.map((c) => c.year))).sort((a, b) => b.localeCompare(a)),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conferences.filter((item) => {
      const themeMatch = selectedTheme === 'all' || item.themes.includes(selectedTheme);
      const levelMatch = selectedLevel === 'all' || item.level === selectedLevel;
      const yearMatch = selectedYear === 'all' || item.year === selectedYear;
      const textMatch =
        !q ||
        [item.title, item.conference, item.institution, item.date, ...item.themes]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return themeMatch && levelMatch && yearMatch && textMatch;
    });
  }, [selectedTheme, selectedLevel, selectedYear, query]);

  return (
    <section id="conferences" className="section section--light">
      <div className="container">
        <SectionHeading
          number="07"
          label="Conferences & Research Papers"
          title="Paper Presentations"
          emphasis="Archive"
          subtitle="Searchable chronology of national and international conference, seminar, and e-conference presentations from 2021 to 2026."
          variant="light"
        />

        {/* Highlighted Research Theme Filter Chips */}
        <div className="theme-chips" aria-label="Filter by research theme">
          <button
            type="button"
            className={`theme-chip ${selectedTheme === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedTheme('all')}
          >
            All Themes
          </button>
          {highlightedThemes.map((theme) => (
            <button
              key={theme}
              type="button"
              className={`theme-chip ${selectedTheme === theme ? 'is-active' : ''}`}
              onClick={() => setSelectedTheme(theme)}
            >
              {theme}
            </button>
          ))}
        </div>

        {/* Search + Level + Year Controls */}
        <div className="filter-bar">
          <div className="filter-controls">
            <label className="search-box">
              <span className="sr-only">Search presentations</span>
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search paper title, conference name, or institution..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>

            <label>
              <span className="sr-only">Filter by level</span>
              <select
                className="select-box"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="all">All Levels</option>
                <option value="International">International</option>
                <option value="National">National</option>
              </select>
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
          Showing <strong>{filtered.length}</strong> of {conferences.length} itemized presentations
        </p>

        {filtered.length > 0 ? (
          <div className="archive-table">
            {filtered.map((item) => (
              <article className="archive-row" key={item.id}>
                <div className="archive-row__date">{item.date}</div>
                <div>
                  <h3 className="archive-row__title">{item.title}</h3>
                  <p className="archive-row__event">{item.conference}</p>
                  <p className="archive-row__inst">
                    <MapPin size={13} aria-hidden="true" />
                    <span>{item.institution}</span>
                  </p>
                  <div className="archive-row__tags">
                    {item.themes.map((t) => (
                      <span className="badge badge--outline" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="archive-row__side">
                  <span
                    className={`badge ${
                      item.level === 'International' ? 'badge--gold' : 'badge--royal'
                    }`}
                  >
                    {item.level}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No presentations match the selected filters. Try resetting the theme or year selector.
          </div>
        )}

        <p className="footnote-note">
          Record Note: The CV summary table lists <strong>20</strong> paper presentations (6 National
          and 14 International), while the itemized presentation table in the supplied CV contains{' '}
          <strong>21</strong> entries (including the 03 &amp; 04 December 2026 national seminar at
          NGM College, Pollachi). All 21 verified rows are displayed above.
        </p>
      </div>
    </section>
  );
}
