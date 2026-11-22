import React from 'react';
import Icon from './Icon';
import { company } from '../data/siteData';
import { useTyping } from '../hooks/useTyping';

export default function Hero() {
  const typedRole = useTyping(company.roles);

  return (
    <section className="hero" id="top">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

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
            <a href="#work" className="btn btn--gradient">
              Explore our work <Icon name="arrowRight" size={18} />
            </a>
            <a href="#contact" className="btn btn--outline">
              Start a project <Icon name="arrowUpRight" size={17} />
            </a>
          </div>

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
          <div className="hero__visual-orbit" />
          <div className="hero__avatar">
            <span>{company.initials}</span>
            <div className="hero__avatar-ring" />
          </div>

          <div className="code-card">
            <div className="code-card__bar">
              <span className="code-card__dots">
                <i /> <i /> <i />
              </span>
              <span className="code-card__file">about-dev-consultants.js</span>
              <Icon name="terminal" size={14} />
            </div>
            <div className="code-card__body">
              <div className="code-line"><span className="tk-key">const</span> <span className="tk-var">devConsultants</span> = {'{'}</div>
              <div className="code-line code-line--indent">
                <span className="tk-prop">role</span>: <span className="tk-str">'Technology Consultancy'</span>,
              </div>
              <div className="code-line code-line--indent">
                <span className="tk-prop">focus</span>: <span className="tk-str">'Web &amp; Product'</span>,
              </div>
              <div className="code-line code-line--indent">
                <span className="tk-prop">founder</span>: <span className="tk-str">'Mohan Dev'</span>,
              </div>
              <div className="code-line code-line--indent">
                <span className="tk-prop">available</span>: <span className="tk-bool">true</span>,
              </div>
              <div className="code-line">{'}'};</div>
              <div className="code-line code-line--gap">
                <span className="tk-comment">{'// Let’s build something great ✨'}</span>
              </div>
            </div>
          </div>

          <div className="float-badge float-badge--top">
            <span className="float-badge__icon"><Icon name="zap" size={16} /></span>
            Fast delivery
          </div>
          <div className="float-badge float-badge--bottom">
            <span className="float-badge__icon float-badge__icon--green"><Icon name="check" size={16} /></span>
            Detail obsessed
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <Icon name="chevronDown" size={18} />
      </a>
    </section>
  );
}
