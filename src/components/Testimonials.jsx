import React from 'react';
import SectionHeading from './SectionHeading';
import { testimonials } from '../data/siteData';

export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="07 / Kind words"
          title="What clients"
          accent="have said."
        />

        <div className="testimonials__grid">
          {testimonials.map((item, index) => (
            <figure key={item.name} className="testimonial reveal" style={{ '--delay': `${index * 80}ms` }}>
              <span className="testimonial__mark" aria-hidden="true">“</span>
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <figcaption className="testimonial__author">
                <span className="testimonial__avatar">{item.name.charAt(0)}</span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </span>
                {item.demo && <span className="testimonial__badge">Sample</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
