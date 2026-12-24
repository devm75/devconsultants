/**
 * ---------------------------------------------------------------------------
 * DEV CONSULTANTS — ALL SITE CONTENT LIVES HERE
 * ---------------------------------------------------------------------------
 * Change the company details, services, expertise or contact information by
 * editing the values below — no component code changes needed.
 *
 * 👉 TO ADD AN ENGAGEMENT / CASE STUDY: append an object to the `engagements`
 *    array near the bottom. Copy an existing entry and change the fields.
 *    Cards are generated automatically from that array.
 *
 * ⚠️  Items marked with `demo: true` are SAMPLE content. Replace or remove
 *    them with real information before publishing the site.
 */

export const company = {
  name: 'Dev Consultants',
  initials: 'DC',
  role: 'Technology Consultancy & Development',
  // Shown in the animated typing effect in the hero
  roles: [
    'Web Development Partner',
    'Technology Consultancy',
    'Frontend Specialists',
    'Problem Solvers',
  ],
  eyebrow: 'Independent consultancy · Open to new engagements',
  headlineStart: 'We build',
  headlineAccent: 'digital solutions',
  headlineEnd: 'that move businesses forward.',
  summary:
    'Dev Consultants is an independent technology consultancy. We help startups and businesses plan, design and ship web products — taking ownership from the first conversation to the final deploy.',
  location: 'Hoshiarpur, Punjab, India',
  address: 'VPO Miani, Ward No. 2, Hoshiarpur, Punjab 144202',
  timezone: 'IST (UTC +5:30)',
  proprietor: 'Mohan Dev',
  email: 'hello@example.com', // TODO: replace with the company email address
  socials: [
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/', demo: true },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/', demo: true },
    { label: 'X / Twitter', icon: 'twitter', href: 'https://x.com/', demo: true },
    { label: 'Email', icon: 'mail', href: 'mailto:hello@example.com', demo: true },
  ],
  availability: 'Open to new engagements',
};

export const about = {
  titleStart: 'A consultancy built on',
  titleAccent: 'clarity and ownership.',
  lead: 'Dev Consultants is an independent technology consultancy led by Mohan Dev.',
  paragraphs: [
    'We work with founders, startups and established businesses to plan, design and build web products. From a single landing page to a full application, we take on the whole problem — understanding what you actually need before we write a line of code.',
    'Our approach is simple: communicate clearly, take responsibility for the outcome, and break complex work into steps you can follow. We care about clean code, thoughtful interactions and performance, because those details are what make a product last.',
  ],
  points: [
    'Clear, frequent communication — you always know where things stand',
    'End-to-end ownership, from discovery to delivery',
    'Complex problems broken into simple, manageable steps',
  ],
  signature: 'Dev Consultants',
};

/**
 * A gentle on-ramp for visitors who are new to websites and technology.
 * Rendered by src/components/StartHere.jsx right after the hero.
 */
export const startHere = {
  eyebrow: 'Start here / New to all this?',
  titleStart: 'New to websites?',
  titleAccent: 'Start with three simple steps.',
  lead: 'You don’t need a technical background, a finished plan or the right words. Tell us what you’re trying to do in your own words — we’ll ask a few friendly questions and explain everything in plain English along the way.',
  steps: [
    {
      number: '1',
      icon: 'message',
      title: 'Tell us the problem',
      description:
        'Describe what you want in everyday language. A rough idea, a goal, or even a “I think I need a website” is a perfectly good start. No technical terms needed.',
    },
    {
      number: '2',
      icon: 'layers',
      title: 'Get a plain-English plan',
      description:
        'We explain what we recommend, how it works, how long it will take and what it will cost — in writing, before any code is written.',
    },
    {
      number: '3',
      icon: 'zap',
      title: 'Watch it go live',
      description:
        'We build it, test it and put it online, then show you how to look after it. You can ask as many questions as you like at every step.',
    },
  ],
  reassurance: [
    'No jargon — ever',
    'A clear plan and price before we start',
    'There’s no such thing as a silly question',
  ],
  ctaLabel: 'Ask a question — no obligation',
  ctaNote: 'A short, friendly reply in plain English. No sales pitch.',
};

/**
 * FAQ for first-time clients. Shown as a native <details> accordion in
 * src/components/Faq.jsx. Add or remove items freely.
 */
export const faqs = [
  {
    q: 'I don’t know exactly what I want yet. Can you still help?',
    a: 'Absolutely. Most projects start as a rough idea or a problem that needs solving. We’ll talk it through, suggest a few sensible options and help you choose — you don’t need a finished brief to get in touch.',
  },
  {
    q: 'I’m not technical. Will I understand what’s going on?',
    a: 'Yes — that’s the whole point. We explain things in plain English, avoid jargon and keep you updated at each stage. If anything is unclear, just ask; questions are always welcome.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the size. A simple website or landing page might take one to two weeks; a larger web application can take several weeks to a few months. You’ll get a realistic timeline before we begin, and regular progress updates along the way.',
  },
  {
    q: 'How much will it cost?',
    a: 'Every project is different, so we don’t use one-size-fits-all prices. After a short conversation we give you a clear written estimate — what’s included, how long it will take and what it costs. No surprises or hidden fees.',
  },
  {
    q: 'What do I need before we start?',
    a: 'Just an idea of what you’re trying to achieve. We can help you sort out everything else — a domain name, hosting, email addresses and the content for your pages. If you already have some of these, even better.',
  },
  {
    q: 'What happens after the site goes live?',
    a: 'We test everything, hand over the finished work and show you how to make simple updates yourself. Ongoing support is available if you’d like us to look after it, and we’re still happy to answer questions after launch.',
  },
];

/** Plain-English definitions for common web words. Rendered beside the FAQ. */
export const glossary = [
  {
    term: 'Domain',
    meaning: 'Your website’s address — the part people type in, like example.com.',
  },
  {
    term: 'Hosting',
    meaning: 'The service that keeps your website online and reachable, day and night.',
  },
  {
    term: 'Landing page',
    meaning: 'A single, focused page designed to turn visitors into customers or enquiries.',
  },
  {
    term: 'CMS',
    meaning: 'A simple editing panel that lets you change your own text and images without touching code.',
  },
  {
    term: 'Responsive',
    meaning: 'A website that automatically fits phones, tablets and computers.',
  },
  {
    term: 'SEO',
    meaning: 'Small improvements that help search engines like Google understand and rank your site.',
  },
];

/**
 * Why clients choose us. Edit these to match how you want the consultancy
 * to be positioned — they appear in their own section after About.
 */
export const strengths = [
  {
    icon: 'message',
    title: 'Clear communication',
    description:
      'We keep things simple and transparent. Regular updates, plain-language explanations and no surprises — you always know what’s happening and why.',
  },
  {
    icon: 'shield',
    title: 'End-to-end ownership',
    description:
      'If we say we’ll do it, it gets done. We own the outcome from start to finish and stay accountable when things need to change.',
  },
  {
    icon: 'layers',
    title: 'Complex work, simplified',
    description:
      'Big, tangled problems become clear, bite-sized steps. That means faster progress, fewer mistakes and a plan you can actually follow.',
  },
  {
    icon: 'target',
    title: 'Problem-solving first',
    description:
      'We enjoy the hard part. We dig past the symptoms to find the real cause, then choose the simplest solution that actually holds up.',
  },
  {
    icon: 'users',
    title: 'Client-facing by design',
    description:
      'We talk directly with clients and stakeholders. Business goals become technical decisions — and technical decisions become plain answers.',
  },
];

export const stats = [
  { value: '5+', label: 'Years in business', demo: true },
  { value: '20+', label: 'Projects delivered', demo: true },
  { value: '10+', label: 'Clients served', demo: true },
  { value: '100%', label: 'Owner commitment', demo: true },
];

export const services = [
  {
    icon: 'layout',
    title: 'Frontend Development',
    description:
      'Pixel-accurate, responsive interfaces built with modern React and clean, maintainable CSS.',
    tags: ['React', 'TypeScript', 'CSS'],
  },
  {
    icon: 'code',
    title: 'Full-Stack Engineering',
    description:
      'End-to-end products — APIs, databases, authentication and dashboards that just work.',
    tags: ['Node.js', 'REST APIs', 'Databases'],
  },
  {
    icon: 'globe',
    title: 'Websites & Landing Pages',
    description:
      'Fast, SEO-friendly marketing sites designed to turn visitors into customers.',
    tags: ['HTML/CSS', 'CMS', 'Performance'],
  },
  {
    icon: 'zap',
    title: 'Performance & Optimization',
    description:
      'Audit, debug and speed up slow applications. Core Web Vitals, bundle size and polish.',
    tags: ['Audits', 'Speed', 'SEO'],
  },
  {
    icon: 'sparkles',
    title: 'UI Design & Prototyping',
    description:
      'From wireframes to polished design systems that look great on every screen size.',
    tags: ['UI/UX', 'Figma', 'Design Systems'],
  },
  {
    icon: 'briefcase',
    title: 'Technical Consulting',
    description:
      'Architecture advice, code reviews and ongoing support for teams that need an extra hand.',
    tags: ['Strategy', 'Reviews', 'Mentoring'],
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind', 'Next.js', 'Redux'],
  },
  {
    title: 'Backend & Data',
    icon: 'server',
    items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'Tools & Craft',
    icon: 'terminal',
    items: ['Git', 'Figma', 'Webpack', 'Vitest', 'CI/CD', 'Responsive Design', 'Accessibility'],
  },
];

// Used by the infinite marquee strip
export const marqueeItems = [
  'React', 'JavaScript', 'TypeScript', 'Next.js', 'Node.js', 'CSS', 'HTML',
  'Tailwind', 'Figma', 'Git', 'PostgreSQL', 'MongoDB', 'REST APIs', 'UI/UX',
];

export const processSteps = [
  {
    number: '01',
    title: 'Discovery call',
    description:
      'We start with a conversation about your idea, goals, timeline and budget. No jargon — just a clear picture of what you need.',
    icon: 'mail',
  },
  {
    number: '02',
    title: 'Plan & design',
    description:
      'We map out the structure, pick the right stack and create a visual direction before writing code.',
    icon: 'layers',
  },
  {
    number: '03',
    title: 'Build & iterate',
    description:
      'We develop in short cycles with regular previews, so you can see progress and give feedback early.',
    icon: 'code',
  },
  {
    number: '04',
    title: 'Launch & support',
    description:
      'We handle final testing, deployment and a smooth handover — plus support whenever you need it.',
    icon: 'zap',
  },
];

/**
 * ENGAGEMENTS / CASE STUDIES — extend this later.
 * ------------------------------------------------
 * Each entry supports:
 *   title, category, description, tags, year, accent, icon, link, repo, demo
 *
 * `accent` → violet, cyan, pink, amber, emerald or blue
 * `icon`   → any icon name from src/components/Icon.jsx
 * `link`   → case study / live URL ('#' until you have one)
 * `repo`   → source URL (optional — omit to hide the button)
 * `demo`   → true means sample content; remove it for a real engagement
 */
export const engagements = [
  {
    title: 'Nova Analytics',
    category: 'Dashboard · Web App',
    description:
      'A clean analytics dashboard with charts, filters and real-time insights — built for speed and clarity.',
    tags: ['React', 'TypeScript', 'Charts'],
    year: '2025',
    accent: 'violet',
    icon: 'layers',
    link: '#',
    demo: true,
  },
  {
    title: 'Studio North',
    category: 'Brand Site · CMS',
    description:
      'A bold, responsive brand site with smooth animations and a content system the client can actually enjoy using.',
    tags: ['Next.js', 'CSS', 'SEO'],
    year: '2025',
    accent: 'cyan',
    icon: 'globe',
    link: '#',
    demo: true,
  },
  {
    title: 'Cartly Commerce',
    category: 'E-commerce Platform',
    description:
      'A modern storefront with smooth product browsing, a reliable cart flow and a checkout that converts.',
    tags: ['React', 'Node.js', 'Payments'],
    year: '2024',
    accent: 'pink',
    icon: 'briefcase',
    link: '#',
    demo: true,
  },
];

/** Demo client feedback — replace with real ones, or delete the array to hide the section. */
export const testimonials = [
  {
    quote:
      'Dev Consultants turned a rough idea into a polished product faster than we expected. Communication was clear and the quality was excellent.',
    name: 'Alex Morgan',
    role: 'Founder, Startup',
    demo: true,
  },
  {
    quote:
      'Reliable, detail-oriented and genuinely invested in the result. It felt like having a senior team on our side.',
    name: 'Priya Sharma',
    role: 'Product Lead',
    demo: true,
  },
];
