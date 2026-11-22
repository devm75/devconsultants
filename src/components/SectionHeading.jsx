import React from 'react';

export default function SectionHeading({ eyebrow, title, accent, description, align = 'center' }) {
  return (
    <div className={`section-heading section-heading--${align} reveal`}>
      {eyebrow && (
        <span className="section-heading__eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-heading__title">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}
