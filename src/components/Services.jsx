import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { services } from '../data/siteData';

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="section__bg-orb" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          eyebrow="03 / What we do"
          title="Services built around"
          accent="your ideas."
          description="Flexible, end-to-end help — pick exactly what you need, or let me handle the whole thing."
        />

        <div className="services__grid">
          {services.map((service, index) => (
            <article key={service.title} className="service-card reveal" style={{ '--delay': `${index * 60}ms` }}>
              <div className="service-card__icon"><Icon name={service.icon} size={24} /></div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>
              <div className="service-card__tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <span className="service-card__number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
