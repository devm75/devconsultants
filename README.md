# Dev Consultants — Company Website

A responsive website for **Dev Consultants**, an independent technology
consultancy. Built with React (Create React App) and plain CSS — no external UI
or icon libraries required.

The design is a classical "cream paper & ink" editorial look: Playfair Display
headings, Lora body text, hairline rules, letterpress-style cards and a
black-on-cream palette. It also includes a gentle on-ramp for first-time
clients — a "Start here" three-step guide, a plain-English FAQ with a glossary,
and a beginner-friendly contact form.

> This is the **company** site. Your personal portfolio is a separate project.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000.

```bash
npm run build   # production bundle in /build
npm test        # run tests
```

## Customize everything from one file

Almost all visible content lives in **`src/data/siteData.js`**:

| What you want to change | Edit this export |
| --- | --- |
| Company name, intro, email, address, social links | `company` |
| Animated typing words in the hero | `company.roles` |
| "Start here" steps for newcomers | `startHere` |
| About Us text and bullet points | `about` |
| Why-work-with-us differentiators | `strengths` |
| Numbers in the stats row | `stats` |
| Service cards | `services` |
| **Engagements / case studies** | `engagements` |
| Tech marquee and skill groups | `marqueeItems`, `skillGroups` |
| "How we work" steps | `processSteps` |
| Beginner FAQ questions and answers | `faqs` |
| Plain-English glossary terms | `glossary` |
| Client testimonials | `testimonials` |

### Adding an engagement / case study

Append an object to the `engagements` array in `src/data/siteData.js`:

```js
{
  title: 'Client Project',
  category: 'Web App · Dashboard',
  description: 'The problem, what we built, and the result.',
  tags: ['React', 'Node.js', 'CSS'],
  year: '2026',
  accent: 'violet',        // violet | cyan | pink | amber | emerald | blue
  icon: 'layers',          // any icon name from src/components/Icon.jsx
  link: 'https://example.com',
  repo: 'https://github.com/you/repo', // optional
}
```

A new card appears automatically. If the array is empty, an "Engagements
coming soon" placeholder is shown instead.

> ⚠️ Entries with `demo: true` are **sample content** — demo engagements,
> stats and testimonials. Replace them with real information before publishing.

### Contact form

The form in `src/components/Contact.jsx` builds a `mailto:` link, so it works
without a backend. For a real form service (Formspree, Netlify Forms, etc.),
replace the `handleSubmit` function.

## Structure

```
src/
├── App.js                 # Page composition
├── App.css                # All styles + responsive rules
├── index.css              # Global resets, fonts, scrollbar
├── data/siteData.js       # ← all editable content
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── StartHere.jsx      # newcomer on-ramp (3 simple steps)
│   ├── About.jsx
│   ├── Strengths.jsx      # communication, ownership, problem solving, etc.
│   ├── Services.jsx
│   ├── Work.jsx           # engagements / case studies
│   ├── Skills.jsx
│   ├── Process.jsx
│   ├── Testimonials.jsx
│   ├── Faq.jsx            # beginner FAQ + plain-English glossary
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── SectionHeading.jsx
│   └── Icon.jsx           # inline SVG icon set
└── hooks/
    ├── useReveal.js       # scroll-reveal animation
    └── useTyping.js       # hero typing effect
```

## Notes

- Fonts (Playfair Display, Lora, JetBrains Mono) load from Google Fonts in
  `public/index.html`. The site falls back to system serif/mono fonts if
  offline.
- Animations respect `prefers-reduced-motion`.
- Update `public/index.html` meta tags and `public/manifest.json` when your
  branding is final.
- The footer includes the proprietor details from the original site
  (Mohan Dev, VPO Miani, Ward No. 2, Hoshiarpur, Punjab 144202).
