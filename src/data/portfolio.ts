export interface Entry {
  id: string;
  /** Organisation or project name. Omitted when it can't be made public. */
  name?: string;
  role: string;
  dates: string;
  /** The one result worth showing at full size, and what it measures. */
  figure?: string;
  figureLabel: string;
  summary: string;
  details: string[];
  tools: string[];
  logo?: string;
  link?: { href: string; label: string };
  /** Gives the entry the oversized layout. */
  feature?: boolean;
}

export interface Group {
  id: string;
  title: string;
  entries: Entry[];
}

export const PROFILE = {
  name: 'Harsh Verma',
  email: 'harshfalsegenius@gmail.com',
  phone: '+91 97492 52757',
  phoneHref: 'tel:+919749252757',
  location: 'Kolkata, West Bengal',
};

export const GROUPS: Group[] = [
  {
    id: 'work',
    title: 'Work',
    entries: [
      {
        id: 'stealth',
        role: 'Founding team',
        dates: '2026 to now',
        figureLabel: 'so the name stays covered',
        summary:
          'A consumer product, built from zero. I work on early distribution, quick prototypes and how people actually use the thing.',
        details: [
          'Designing and engineering the first version of the product.',
          'Reworking early prototypes after closed feedback sessions with users.',
          'Heads down building. Ask me and I’ll talk through the architecture and roadmap.',
        ],
        tools: ['Zero to one', 'consumer tech', 'distribution loops', 'fast prototyping'],
      },
      {
        id: 'hiredue',
        name: 'hireDue',
        role: 'Founder’s Office intern',
        dates: 'April to August 2026',
        figure: '15%',
        figureLabel: 'of cold outreach converted',
        summary:
          'Ran customer discovery with 400+ prospects, built the outreach that converted at 15%, and caught 20+ product bugs before the public launch.',
        details: [
          'Researched and qualified 400+ targeted industry profiles.',
          'Built the automated outreach sequences behind the 15% conversion rate.',
          'Started the national campus ambassador program and onboarded 10 regional representatives.',
          'Tested the product and worked through 20+ UX problems with the engineering team before rollout.',
        ],
        tools: ['User discovery', 'cold outreach', 'product QA', 'growth operations'],
        logo: './hiredue-logo.jpeg',
      },
      {
        id: 'iit',
        name: 'IIT Roorkee and IIT Kanpur',
        role: 'Research intern, commercialization and go-to-market',
        dates: 'June to July 2026',
        figure: '5+',
        figureLabel: 'artisan vendors brought on',
        summary:
          'Turned Etikoppaka lacquer-wood craft into premium board games, and got them placed in live retail at Karigari 5.0.',
        details: [
          'Worked out unit economics, pricing and manufacturing contracts with 5+ artisan vendors.',
          'Ran consumer demand tests at Karigari 5.0 (KCC) to check appeal and pricing.',
          'Wrote the rollout plan that connects craftspeople with modern retail.',
        ],
        tools: ['Market feasibility', 'unit economics', 'vendor negotiation', 'retail testing'],
        logo: './iitr-logo.webp',
      },
    ],
  },
  {
    id: 'builds',
    title: 'Builds',
    entries: [
      {
        id: 'inventory',
        name: 'Predictive inventory engine',
        role: 'Creator',
        dates: '2026',
        figure: '93.75%',
        figureLabel: 'optimal service level',
        summary:
          'Works out how much stock to hold across 27 regions, using 100,000+ e-commerce records to weigh the cost of running out against the cost of storage.',
        details: [
          'Cleaned and modeled 100,000+ transaction records across 70 product categories.',
          'Used the Newsvendor formula to balance a 30% stockout penalty against a 2% holding cost.',
          'Wrapped the SciPy reorder calculations in an interactive Streamlit app.',
        ],
        tools: ['Python', 'SciPy', 'Pandas', 'Streamlit', 'Newsvendor model'],
      },
      {
        id: 'risk',
        name: 'Transit risk alerts',
        role: 'Creator',
        dates: '2026',
        figure: '<800ms',
        figureLabel: 'to send a Slack alert',
        summary:
          'Reads 120+ live weather and route feeds a day, and sends a warning on Slack before bad weather turns into empty shelves.',
        details: [
          'Self-hosted n8n in Docker to track transit disruption across 27 logistics nodes.',
          'Checked live OpenWeatherMap warnings against warehouse stock thresholds.',
          'Sent Slack alerts whenever safety stock fell below 15% in bad weather.',
        ],
        tools: ['Docker', 'n8n', 'REST APIs', 'Slack webhooks', 'OpenWeatherMap'],
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Leadership',
    entries: [
      {
        id: 'unboxed',
        name: 'Unboxed',
        role: 'Co-founder and growth lead',
        dates: 'August 2022 to June 2025',
        figure: '40K+',
        figureLabel: 'members, starting from none',
        summary:
          'Co-founded a nationwide student learning community and grew it to 40,000+ members through study cohorts and students bringing in other students.',
        details: [
          'Grew the community to 40,000+ student members through organic channels.',
          'Ran daily accountability challenges and group study sprints.',
          'Mentored students to top national finishes, including AIR 16 and AIR 17 in JEE Mains 2026.',
        ],
        tools: ['Community growth', 'cohort retention', 'peer mentorship'],
        logo: './unboxed-logo.jpeg',
        feature: true,
      },
      {
        id: 'juds',
        name: 'JU Debating Society',
        role: 'Treasurer and officer in charge',
        dates: 'July 2025 to now',
        figure: '7',
        figureLabel: 'sponsors closed for JUMUN',
        summary:
          'I look after the society’s money: budgets of more than ₹1,00,000, plus ₹30,000+ in brand sponsorship for JUMUN.',
        details: [
          'Manage finances, budget allocation and compliance across the society.',
          'Closed 7 brand sponsorships worth ₹30,000+ as officer in charge for JUMUN.',
          'Set up clear reconciliation, and vendor payouts tied to milestones.',
        ],
        tools: ['Treasury', 'sponsorship', 'financial modeling', 'event governance'],
        logo: './juds-logo.jpeg',
        link: { href: 'https://www.instagram.com/judebatingsociety/', label: 'JUDS on Instagram' },
      },
      {
        id: 'ieee',
        name: 'IEEE Jadavpur University',
        role: 'Design and creative director',
        dates: 'March 2025 to now',
        figure: '15+',
        figureLabel: 'tech events given a look',
        summary:
          'I lead visual identity and campaigns for the student branch’s tech events, including DoubleSlash 4.0.',
        details: [
          'Led branding and digital campaigns for DoubleSlash 4.0 and 15+ student tech events.',
          'Tested different creative angles to bring in sign-ups from other campuses in the region.',
          'Set shared design assets and brand guidelines for social channels and live stages.',
        ],
        tools: ['Creative direction', 'campaign design', 'event branding'],
        logo: './ieee-logo.jpeg',
        link: { href: 'https://www.instagram.com/_ieeeju/', label: 'IEEE JU on Instagram' },
      },
    ],
  },
];

export const TOOLKIT = [
  { title: 'Engineering', items: 'Python, Pandas, NumPy, SciPy, Docker, n8n, REST APIs, Streamlit' },
  {
    title: 'Growth and product',
    items: 'User discovery, cold outreach, unit economics, rapid prototyping, Figma',
  },
  {
    title: 'Finance and operations',
    items: 'Treasury, sponsor negotiation, vendor contracts, event operations',
  },
];

export const EDUCATION = {
  school: 'Jadavpur University',
  degree: 'B.E. in Chemical Engineering, 2024 to 2028',
  awards: [
    { place: '2nd place, AICSSYC 2024', what: 'National Student Tech Congress startup pitch' },
    { place: '2nd place, SRIJAN 2025', what: 'Entropy technical competition' },
  ],
};
