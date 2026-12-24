import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { startHere } from '../data/siteData';

/**
 * "Start here" — a gentle three-step on-ramp for visitors who are new to
 * websites and technology. All copy lives in siteData.js (`startHere`).
 */
export default function StartHere() {
  return (
    <section className="section start-here" id="start">
      <div className="container">
        <SectionHeading
          eyebrow={startHere.eyebrow}
          title={startHere.titleStart}
          accent={startHere.titleAccent}
          description={startHere.lead}
        />

        <ol className="start-here__steps">
          {startHere.steps.map((step, index) => (
            <li
              key={step.title}
              className="start-step reveal"
              style={{ '--delay': `${index * 70}ms` }}
            >
              <div className="start-step__top">
                <span className="start-step__number">{step.number}</span>
                <span className="start-step__icon">
                  <Icon name={step.icon} size={20} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>

        <ul className="start-here__promise reveal">
          {startHere.reassurance.map((item) => (
            <li key={item}>
              <Icon name="check" size={15} /> {item}
            </li>
          ))}
        </ul>

        <div className="start-here__cta reveal">
          <a href="#contact" className="btn btn--gradient">
            {startHere.ctaLabel} <Icon name="arrowRight" size={17} />
          </a>
          <span>{startHere.ctaNote}</span>
        </div>
      </div>
    </section>
  );
}
