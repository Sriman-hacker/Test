import React from 'react';

export default function SectionHeading({
  number,
  label,
  title,
  emphasis,
  subtitle,
  variant = 'dark',
  center = false,
}) {
  return (
    <div
      className={`section-head ${variant === 'light' ? 'section-head--light' : ''} ${
        center ? 'section-head--center' : ''
      } reveal`}
    >
      <div className="section-tag">
        <span className="section-tag__num">{number}</span>
        <span className="section-tag__line" aria-hidden="true" />
        <span className="section-tag__label">{label}</span>
      </div>
      <h2 className="section-title">
        {title}
        {emphasis ? (
          <>
            {' '}
            <em>{emphasis}</em>
          </>
        ) : null}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
