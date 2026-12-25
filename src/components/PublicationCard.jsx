import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Quote,
} from 'lucide-react';

function buildCitation(pub) {
  const parts = [`${pub.author}. (${pub.monthYear || pub.year}). ${pub.title}.`];
  if (pub.venue) {
    let venueStr = pub.venue;
    if (pub.volume) venueStr += `, ${pub.volume}`;
    if (pub.issue) venueStr += ` (${pub.issue})`;
    if (pub.pages) venueStr += `, pp. ${pub.pages}`;
    parts.push(`${venueStr}.`);
  }
  if (pub.publisher && pub.publisher !== pub.venue) {
    parts.push(`${pub.publisher}.`);
  }
  if (pub.issn) parts.push(`ISSN: ${pub.issn}.`);
  if (pub.isbn) parts.push(`ISBN: ${pub.isbn}.`);
  if (pub.doi) parts.push(`DOI: ${pub.doi}`);
  return parts.join(' ');
}

export default function PublicationCard({ pub }) {
  const [showDetails, setShowDetails] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const citation = buildCitation(pub);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <article className={`pub-card ${pub.featured ? 'pub-card--featured' : ''}`}>
      <div className="pub-card__badges">
        <span className="badge badge--navy">{pub.categoryLabel}</span>
        {pub.scope ? (
          <span className={`badge ${pub.featured ? 'badge--gold' : 'badge--royal'}`}>
            {pub.scope}
          </span>
        ) : null}
        {pub.yearQualifier ? (
          <span className="badge badge--outline">{pub.yearQualifier}</span>
        ) : (
          <span className="badge badge--outline">{pub.monthYear || pub.year}</span>
        )}
      </div>

      <h3 className="pub-card__title">{pub.title}</h3>
      <p className="pub-card__author">{pub.author}</p>
      <p className="pub-card__venue">
        <strong>{pub.venue}</strong>
        {pub.publisher && pub.publisher !== pub.venue ? ` · ${pub.publisher}` : ''}
      </p>

      <div className="pub-card__facts">
        {pub.volume ? (
          <span>
            <strong>Vol.:</strong> {pub.volume}
          </span>
        ) : null}
        {pub.issue ? (
          <span>
            <strong>Issue:</strong> {pub.issue}
          </span>
        ) : null}
        {pub.pages ? (
          <span>
            <strong>Pages:</strong> {pub.pages}
          </span>
        ) : null}
        {pub.issn ? (
          <span>
            <strong>ISSN:</strong> {pub.issn}
          </span>
        ) : null}
        {pub.isbn ? (
          <span>
            <strong>ISBN:</strong> {pub.isbn}
          </span>
        ) : null}
        <span>
          <strong>Date:</strong> {pub.monthYear || pub.year}
        </span>
      </div>

      <div className="pub-card__actions">
        <button
          type="button"
          className="btn btn--outline-navy btn--sm"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((prev) => !prev)}
        >
          {showDetails ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          <span>{showDetails ? 'Hide Details & Citation' : 'Research Focus & Citation'}</span>
        </button>

        <button
          type="button"
          className="btn btn--outline-navy btn--sm"
          onClick={handleCopyCitation}
        >
          {copiedId ? <Check size={15} /> : <Copy size={15} />}
          <span>{copiedId ? 'Citation Copied' : 'Copy Citation'}</span>
        </button>

        {pub.doi ? (
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--navy btn--sm"
          >
            <ExternalLink size={14} />
            <span>DOI</span>
          </a>
        ) : null}

        {pub.externalUrl ? (
          <a
            href={pub.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--navy btn--sm"
          >
            <ExternalLink size={14} />
            <span>Publisher Link</span>
          </a>
        ) : null}

        {pub.pdfUrl ? (
          <a href={pub.pdfUrl} download className="btn btn--gold btn--sm">
            <Download size={14} />
            <span>PDF</span>
          </a>
        ) : null}
      </div>

      {showDetails ? (
        <div className="pub-card__note">
          <p>
            <strong>Research Focus (Editorial Summary):</strong> {pub.scopeNote}
          </p>
          <p className="pub-card__cite">
            <Quote
              size={13}
              aria-hidden="true"
              style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }}
            />
            {citation}
          </p>
          {!pub.doi && !pub.externalUrl ? (
            <p style={{ marginTop: '0.55rem', fontSize: '0.78rem', opacity: 0.85 }}>
              DOI / publisher URL and full-text PDF are not included in the source CV. Contact the
              author for reprint requests or update <code>src/data/publications.js</code> once
              verified links are available.
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
