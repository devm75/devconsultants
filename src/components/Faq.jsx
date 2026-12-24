import React from 'react';
import SectionHeading from './SectionHeading';
import { faqs, glossary } from '../data/siteData';

/**
 * Beginner-friendly FAQ using native <details>/<summary> elements (keyboard
 * accessible with no JavaScript) beside a small plain-English glossary.
 * Questions live in siteData.js (`faqs`, `glossary`).
 */
export default function Faq() {
  if (!faqs.length) return null;

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <SectionHeading
          eyebrow="08 / Common questions"
          title="Questions beginners"
          accent="often ask."
          description="Straight answers in plain language. If yours isn’t here, just ask — there’s no such thing as a silly question."
        />

        <div className="faq__grid">
          <div className="faq__list">
            {faqs.map((item, index) => (
              <details
                key={item.q}
                className="faq-item reveal"
                style={{ '--delay': `${index * 50}ms` }}
              >
                <summary>
                  {item.q}
                  <span className="faq-item__mark" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>

          <aside className="glossary reveal" aria-label="Plain-English glossary">
            <h3>Plain-English glossary</h3>
            <p className="glossary__lead">
              A few words you’ll hear us use — explained simply.
            </p>
            <dl>
              {glossary.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
