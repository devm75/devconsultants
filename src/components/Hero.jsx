import React from 'react';
import Icon from './Icon';
import { company } from '../data/siteData';
import { useTyping } from '../hooks/useTyping';

export default function Hero() {
  const typedRole = useTyping(company.roles);

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="availability reveal">
            <span className="availability__dot" />
            {company.availability}
          </div>

          <h1 className="hero__title reveal">
            {company.headlineStart}{' '}
            <span className="text-gradient">{company.headlineAccent}</span>
            <br />
            {company.headlineEnd}
          </h1>

          <div className="hero__typing reveal">
            <span className="hero__typing-label">We are a</span>
            <span className="hero__typing-word">
              {typedRole}
              <span className="typing-cursor" aria-hidden="true" />
            </span>
          </div>

          <p className="hero__summary reveal">{company.summary}</p>

          <div className="hero__actions reveal">
            <a href="#contact" className="btn btn--gradient">
              Start a project <Icon name="arrowRight" size={18} />
            </a>
            <a href="#process" className="btn btn--outline">
              See how we work <Icon name="arrowUpRight" size={17} />
            </a>
          </div>

          <p className="hero__beginner reveal">
            New to websites and not sure where to begin?{' '}
            <a href="#start">Start here — no jargon, no pressure.</a>
          </p>

          <div className="hero__meta reveal">
            <span className="hero__location">
              <Icon name="mapPin" size={16} /> {company.location}
            </span>
            <span className="hero__meta-divider" />
            <span className="hero__socials">
              {company.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </span>
          </div>
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <div className="glance-card">
            <div className="glance-card__crest">{company.initials}</div>
            <p className="glance-card__kicker">{company.name}</p>
            <p className="glance-card__title">At a glance</p>
            <div className="glance-card__rule" />
            <ul className="glance-card__list">
              <li>
                <span>What we do</span>
                <strong>Websites &amp; web apps</strong>
              </li>
              <li>
                <span>Who we help</span>
                <strong>Startups &amp; small businesses</strong>
              </li>
              <li>
                <span>How we talk</span>
                <strong>Plain English, no jargon</strong>
              </li>
              <li>
                <span>What you get</span>
                <strong>A clear plan &amp; quote</strong>
              </li>
            </ul>
            <div className="glance-card__foot">
              <span>Est. Hoshiarpur, Punjab</span>
              <span className="glance-card__stamp">Open to projects</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#start" className="scroll-hint" aria-label="Scroll to the start here section">
        <span>Scroll to explore</span>
        <Icon name="chevronDown" size={18} />
      </a>
    </section>
  );
}
