import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { marqueeItems, skillGroups } from '../data/siteData';

export default function Skills() {
  const strip = [...marqueeItems, ...marqueeItems];

  return (
    <section className="section skills" id="skills">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {strip.map((item, index) => (
            <span key={`${item}-${index}`} className="marquee__item">
              {item} <span className="marquee__star">✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <SectionHeading
          eyebrow="05 / Expertise"
          title="The tools we"
          accent="work with."
          description="A stack we know well — chosen for speed, reliability and developer happiness."
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <div key={group.title} className="skill-group reveal" style={{ '--delay': `${index * 80}ms` }}>
              <div className="skill-group__header">
                <span className="skill-group__icon"><Icon name={group.icon} size={19} /></span>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-group__items">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
