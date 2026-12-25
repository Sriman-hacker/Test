import React, { useMemo, useState } from 'react';
import { Building2, Clock, Search } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { activities, activityCategories, highlightTopics } from '../data/activities';

export default function Workshops() {
  const [category, setCategory] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [query, setQuery] = useState('');

  const years = useMemo(
    () => Array.from(new Set(activities.map((a) => a.year))).sort((a, b) => b.localeCompare(a)),
    []
  );

  const counts = useMemo(() => {
    const map = { all: activities.length };
    activityCategories.forEach((cat) => {
      if (cat.id !== 'all') {
        map[cat.id] = activities.filter((a) => a.category === cat.id).length;
      }
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities.filter((item) => {
      const catMatch = category === 'all' || item.category === category;
      const topicMatch = selectedTopic === 'all' || item.topics.includes(selectedTopic);
      const yearMatch = selectedYear === 'all' || item.year === selectedYear;
      const textMatch =
        !q ||
        [item.title, item.eventName, item.organizer, item.date, item.duration, ...item.topics]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return catMatch && topicMatch && yearMatch && textMatch;
    });
  }, [category, selectedTopic, selectedYear, query]);

  return (
    <section id="workshops" className="section section--grey">
      <div className="container">
        <SectionHeading
          number="08"
          label="Seminars, Workshops & FDPs"
          title="Professional Development &"
          emphasis="Training"
          subtitle="Continuous capacity building in research methodology, SPSS, JASP, Microsoft Excel, patent filing, academic writing, citation management, and generative AI."
          variant="light"
        />

        {/* Highlighted Topic Chips */}
        <div className="theme-chips" aria-label="Filter by focus topic">
          <button
            type="button"
            className={`theme-chip ${selectedTopic === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedTopic('all')}
          >
            All Topics
          </button>
          {highlightTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`theme-chip ${selectedTopic === topic ? 'is-active' : ''}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Category Tabs + Search + Year */}
        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Programme categories">
            {activityCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`filter-pill ${category === cat.id ? 'is-active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="filter-pill__count">{counts[cat.id]}</span>
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <label className="search-box">
              <span className="sr-only">Search workshops and programmes</span>
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search programme title, organizer, or tool (SPSS, JASP, AI...)"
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
          Showing <strong>{filtered.length}</strong> of {activities.length} itemized participation
          records
        </p>

        {filtered.length > 0 ? (
          <div className="archive-table">
            {filtered.map((item) => (
              <article className="archive-row" key={item.id}>
                <div className="archive-row__date">{item.date}</div>
                <div>
                  <h3 className="archive-row__title">{item.title}</h3>
                  <p className="archive-row__event">{item.eventName}</p>
                  <p className="archive-row__inst">
                    <Building2 size={13} aria-hidden="true" />
                    <span>{item.organizer}</span>
                  </p>
                  {item.topics.length > 0 ? (
                    <div className="archive-row__tags">
                      {item.topics.map((topic) => (
                        <span className="badge badge--outline" key={topic}>
                          {topic}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="archive-row__side">
                  <span className="badge badge--royal">
                    <Clock size={12} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </span>
                  <span
                    className={`badge ${
                      item.level === 'International' ? 'badge--gold' : 'badge--navy'
                    }`}
                  >
                    {item.category} · {item.level}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No workshops or programmes matched your filter. Try clearing the search or choosing
            &ldquo;All Programmes&rdquo;.
          </div>
        )}

        <p className="footnote-note">
          Record Note: The CV summary table lists <strong>28</strong> seminar, conference, and
          workshop participation records (19 National and 9 International), while <strong>25</strong>{' '}
          entries are itemized in the supplied CV table. Scanned certificates can be linked here
          once uploaded to <code>public/documents/</code> or <code>public/images/gallery/</code>.
        </p>
      </div>
    </section>
  );
}
