import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { strengths } from '../data/siteData';

export default function Strengths() {
  return (
    <section className="section strengths" id="strengths">
      <div className="container">
        <SectionHeading
          eyebrow="02 / Why work with us"
          title="What sets us"
          accent="apart."
          description="It’s not only about writing code. It’s about understanding people, owning the outcome and solving the right problem."
        />

        <div className="strengths__grid">
          {strengths.map((strength, index) => (
            <article
              key={strength.title}
              className="strength-card reveal"
              style={{ '--delay': `${index * 60}ms` }}
            >
              <div className="strength-card__top">
                <span className="strength-card__icon"><Icon name={strength.icon} size={23} /></span>
                <span className="strength-card__number">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="strength-card__title">{strength.title}</h3>
              <p className="strength-card__description">{strength.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
