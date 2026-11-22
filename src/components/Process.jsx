import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { processSteps } from '../data/siteData';

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeading
          eyebrow="06 / How we work"
          title="Simple process,"
          accent="great results."
          description="No mystery, no overhead. Here’s how we go from an idea to something live."
        />

        <div className="process__grid">
          {processSteps.map((step, index) => (
            <article key={step.number} className="process-step reveal" style={{ '--delay': `${index * 70}ms` }}>
              <div className="process-step__line" aria-hidden="true" />
              <div className="process-step__top">
                <span className="process-step__icon"><Icon name={step.icon} size={21} /></span>
                <span className="process-step__number">{step.number}</span>
              </div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__description">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
