import React from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { about, company, stats } from '../data/siteData';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__left">
          <SectionHeading
            eyebrow="01 / About us"
            title={about.titleStart}
            accent={about.titleAccent}
            align="left"
          />
          <p className="about__lead reveal">{about.lead}</p>
          <ul className="about__points">
            {about.points.map((point) => (
              <li key={point} className="reveal">
                <span className="about__check"><Icon name="check" size={14} /></span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__right">
          <div className="about__card reveal">
            <div className="about__card-top">
              <span className="about__monogram">{company.initials}</span>
              <span className="about__availability">
                <span className="availability__dot" /> {company.availability}
              </span>
            </div>
            <p className="about__card-role">{company.role}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about__card-text">{paragraph}</p>
            ))}
            <div className="about__signature">
              <span className="about__signature-line" />
              <span>{about.signature}</span>
            </div>
          </div>

          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat reveal">
                <strong className="stat__value text-gradient">{stat.value}</strong>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
