import React from 'react';
import Icon from './Icon';
import { company } from '../data/siteData';

const nav = [
  { label: 'Start here', href: '#start' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <a href="#top" className="brand">
              <span className="brand__mark">{company.initials}</span>
              <span className="brand__text">{company.name}<span className="brand__dot">.</span></span>
            </a>
            <p>Independent technology consultancy. We plan, design and build web products for startups and businesses.</p>
            <div className="footer__socials">
              {company.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h3>Navigate</h3>
            {nav.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </div>

          <div className="footer__col">
            <h3>Get in touch</h3>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span className="footer__static">Proprietor: {company.proprietor}</span>
            <span className="footer__static">{company.address}</span>
            <span className="footer__static">{company.timezone}</span>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p className="footer__made">Built with care &amp; a lot of coffee.</p>
          <a href="#top" className="footer__top">Back to top <Icon name="arrowUp" size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
