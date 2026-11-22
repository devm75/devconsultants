import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { engagements } from '../data/siteData';

export default function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Selected work"
          title="Engagements that"
          accent="deliver."
          description="A few examples of the problems we solve for clients — from the first idea to the final launch."
        />

        {engagements.length > 0 ? (
          <div className="work__grid">
            {engagements.map((engagement, index) => (
              <article
                key={engagement.title}
                className={`project-card project-card--${engagement.accent || 'violet'} reveal`}
                style={{ '--delay': `${index * 80}ms` }}
              >
                <div className="project-card__visual">
                  <div className="project-card__shape project-card__shape--one" />
                  <div className="project-card__shape project-card__shape--two" />
                  <span className="project-card__icon"><Icon name={engagement.icon} size={46} strokeWidth={1.2} /></span>
                  {engagement.demo && <span className="project-card__badge">Sample</span>}
                  <span className="project-card__year">{engagement.year}</span>
                </div>

                <div className="project-card__content">
                  <span className="project-card__category">{engagement.category}</span>
                  <h3 className="project-card__title">{engagement.title}</h3>
                  <p className="project-card__description">{engagement.description}</p>
                  <div className="project-card__tags">
                    {engagement.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-card__links">
                    <a href={engagement.link || '#'} target="_blank" rel="noopener noreferrer">
                      View engagement <Icon name="arrowUpRight" size={16} />
                    </a>
                    {engagement.repo && (
                      <a href={engagement.repo} target="_blank" rel="noopener noreferrer" aria-label="Source code">
                        <Icon name="github" size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="work__empty reveal">
            <Icon name="layers" size={34} />
            <h3>Engagements coming soon</h3>
            <p>Add your first engagement to <code>src/data/siteData.js</code> and it will appear here.</p>
          </div>
        )}

        <div className="work__footer reveal">
          <p>Want to see what we can do for your team? Let’s talk about your next project.</p>
          <a href="#contact" className="link-arrow">Start a project <Icon name="arrowRight" size={17} /></a>
        </div>
      </div>
    </section>
  );
}
