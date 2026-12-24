import React, { useState } from 'react';
import Icon from './Icon';
import { company } from '../data/siteData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(company.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${company.email}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name');
    const email = data.get('email');
    const help = data.get('help');
    const message = data.get('message');
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nWhat they need help with: ${help}\n\n— ${name}\n${email}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact__panel reveal">
          <div className="contact__glow" aria-hidden="true" />

          <div className="contact__intro">
            <span className="section-heading__eyebrow">
              <span className="eyebrow-line" /> 09 / Contact
            </span>
            <h2 className="contact__title">
              Have a project <span className="text-gradient">in mind?</span>
            </h2>
            <p className="contact__description">
              Tell us what you’re working on — in your own words. You don’t need a
              technical brief or a finished plan; a sentence or two is plenty.
              We’ll reply within a day or two with a friendly, plain-English
              response.
            </p>

            <div className="contact__details">
              <a href={`mailto:${company.email}`} className="contact__email">
                <Icon name="mail" size={18} /> {company.email}
              </a>
              <button
                type="button"
                className="contact__copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="contact__extras">
              <span>
                <Icon name="mapPin" size={15} /> {company.address}
              </span>
              <span>
                <Icon name="globe" size={15} /> {company.timezone}
              </span>
            </div>

            <ol className="contact__next">
              <li>
                <span className="contact__next-num">1</span>
                <span>
                  <strong>We reply within a day or two</strong> — a friendly note,
                  not a sales pitch.
                </span>
              </li>
              <li>
                <span className="contact__next-num">2</span>
                <span>
                  <strong>A short, plain-English conversation</strong> about what
                  you need and what it might involve.
                </span>
              </li>
              <li>
                <span className="contact__next-num">3</span>
                <span>
                  <strong>A clear written plan</strong> — scope, timeline and cost
                  — before any work begins.
                </span>
              </li>
            </ol>

            <div className="contact__socials">
              {company.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  <Icon name={social.icon} size={18} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="contact__field">
              <label htmlFor="help">What do you need help with?</label>
              <select id="help" name="help" defaultValue="not-sure">
                <option value="not-sure">I’m not sure yet — help me decide</option>
                <option value="website">A new website or landing page</option>
                <option value="webapp">A web application or dashboard</option>
                <option value="improve">Improve or fix an existing site</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div className="contact__field">
              <label htmlFor="message">Tell us about your project</label>
              <span className="contact__hint">
                No technical terms needed — plain English is perfect. What are you
                trying to build or fix, and what would success look like?
              </span>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="A few lines about what you have in mind..."
                required
              />
            </div>
            <button type="submit" className="btn contact__submit">
              Send message <Icon name="send" size={17} />
            </button>
            <p className="contact__note">
              This opens your email app with the message ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
