export interface Entry {
  id: string;
  name: string;
  role: string;
  dates?: string;
  /** The one thing worth showing at full size: a result, or a picture of the work. */
  figure: string | { src: string; alt: string; width: number; height: number };
  figureLabel?: string;
  /** How the figure arrives, when its meaning suggests something better than the plain rise. */
  motion?: 'lines' | 'fill' | 'timer' | 'slices' | 'spell';
  summary: string;
  details?: string[];
  tools?: string[];
  logo?: string;
  links?: { href: string; label: string }[];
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
  linkedin: 'https://www.linkedin.com/in/harshfalsegenius/',
};

/** What the music player switches to in each section, by section id. */
export const TRACKS: Record<string, string> = {
  work: 'spotify:track:4IO2X2YoXoUMv0M2rwomLC', // Long Time (Intro)
  projects: 'spotify:track:08dz3ygXyFur6bL7Au8u8J', // Over
  leadership: 'spotify:track:2cjhSZd6uZIrp4ddxvvBdn', // BACKR00MS
};

export const GROUPS: Group[] = [
  {
    id: 'work',
    title: 'Work',
    entries: [
      {
        id: 'atlas',
        name: 'Atlas',
        role: 'Founding growth intern',
        dates: 'November 2026 to now',
        figure: '9K+',
        figureLabel: 'stars on GitHub',
        summary:
          'An open-source dev tool that records what every coding agent did and links it to the commits it made. I work on getting it in front of developers.',
        details: [
          'Drive go-to-market and acquisition through LinkedIn outreach and short-form video.',
          'Turn open-source attention into real use through 5+ hackathon sponsorships and developer partnerships.',
        ],
        tools: ['Go-to-market', 'LinkedIn outreach', 'short-form video', 'developer partnerships'],
        logo: './atlas-logo.png',
        links: [
          { href: 'https://www.tryatlas.cc/', label: 'Atlas website' },
          { href: 'https://github.com/tryatlas/atlas', label: 'Atlas on GitHub' },
        ],
      },
      {
        id: 'chyral',
        name: 'Chyral',
        role: 'Had a hand in the design',
        figure: {
          src: './chyral.webp',
          alt: 'The Chyral home page: “Hand it to a bot”, with furry, brightly colored bots on a grassy hill',
          width: 1200,
          height: 630,
        },
        summary:
          'Free personal AI bots for everyday jobs, like reminders, receipts and research. It started under Atlas and is now a completely separate project.',
        links: [{ href: 'https://chyral.ai/', label: 'Chyral website' }],
      },
      {
        id: 'iim',
        name: 'IIM Tiruchirappalli',
        role: 'Research intern, supply chain and data',
        dates: 'November 2026 to now',
        figure: '3K+',
        motion: 'lines',
        figureLabel: 'lines of Python in one pipeline',
        summary:
          'Built the pipeline that pulls clean data out of messy SEBI filings, for a paper on supply chain resilience.',
        details: [
          'Wrote a 3,000+ line extraction pipeline with PyMuPDF and regex to scrape and clean unstructured filings.',
          'Co-developing a research paper on supply chain resilience across Indian aerospace and defense firms.',
        ],
        tools: ['Python', 'PyMuPDF', 'regex', 'research'],
      },
      {
        id: 'iit',
        name: 'IIT Roorkee and IIT Kanpur',
        role: 'Research intern, product strategy and go-to-market',
        dates: 'June to July 2026',
        figure: '5+',
        figureLabel: 'vendors managed in Delhi',
        summary:
          'Worked out how to turn traditional Etikoppaka lacquer-wood craft into retail goods, and tested real demand at Karigari 5.0.',
        details: [
          'Developed the consumer commercialization strategy and the unit economics model behind it.',
          'Managed 5+ Delhi vendors to map the supply chain logistics.',
          'Checked live consumer demand at Karigari 5.0.',
        ],
        tools: ['Unit economics', 'vendor management', 'supply chain mapping', 'retail testing'],
        logo: './iitr-logo.webp',
      },
      {
        id: 'hiredue',
        name: 'hireDue',
        role: 'Founder’s Office intern',
        dates: 'April to August 2026',
        figure: '500+',
        figureLabel: 'early sign-ups in two months',
        summary:
          'Took the product to market from zero across 400+ target customer profiles, with outreach that got a 15% response rate.',
        details: [
          'Secured 500+ early user registrations in the first two months.',
          'Ran the outbound campaigns behind the 15% response rate.',
          'Built a network of 10 campus ambassadors.',
          'Logged 20+ UX fixes.',
        ],
        tools: ['Go-to-market', 'user discovery', 'cold outreach', 'product QA'],
        logo: './hiredue-logo.jpeg',
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    entries: [
      {
        id: 'potashback',
        name: 'PotashBack',
        role: 'Research project and interactive website',
        dates: 'In progress, lab testing planned for January 2027',
        figure: {
          src: './potashback.webp',
          alt: 'PotashBack project preview',
          width: 840,
          height: 600,
        },
        summary:
          'Mushroom growers soak rice straw, then drain it. The water they drain holds potash, a fertiliser. PotashBack studies a simple two-tub way to save it.',
        details: [
          'Straw soaks first in used water, then in clean water. The used water goes on a field and the straw goes to the mushrooms.',
          'Predicts that two 3-hour soaks save about 75% of the potash, against about 56% for one 12-hour soak with the same water. Not lab tested yet.',
          'Set the formula with 15 published washes of wheat straw. It came within 7 percentage points on three published results it was not set with.',
          'Built a website where visitors can try the formula and turn a salt meter reading into an estimate of the potash in a tub.',
          'Selected by my university for the AIU Anveshan East Zone research convention, February 2027.',
        ],
        tools: ['JavaScript', 'Python', 'NumPy', 'SciPy', 'pandas', 'Blender', 'AI assistance (Claude)'],
        links: [{ href: 'https://github.com/niger-u/PotashBack', label: 'PotashBack on GitHub' }],
      },
      {
        id: 'inventory',
        name: 'Predictive inventory engine',
        role: 'Creator',
        dates: '2026',
        figure: '93.75%',
        motion: 'fill',
        figureLabel: 'target service level',
        summary:
          'Works out how much stock to hold across 27 regions, using 100,000+ e-commerce records to weigh the cost of running out against the cost of storage.',
        details: [
          'Processed 100,000+ e-commerce logs into weekly demand across 70+ product categories.',
          'Used the Newsvendor model and SciPy Z-scores to set reorder points, balancing a 30% stockout penalty against a 2% holding cost.',
          'Wrapped it all in an interactive Streamlit app.',
        ],
        tools: ['Python', 'SciPy', 'Pandas', 'Streamlit', 'Newsvendor model'],
      },
      {
        id: 'risk',
        name: 'Transit risk alerts',
        role: 'Creator',
        dates: '2026',
        figure: '<800ms',
        motion: 'timer',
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
          'Co-founded a student learning community on Telegram and grew it to 40,000+ members through study cohorts and students bringing in other students.',
        details: [
          'Used data on what brought students in, and kept them, to guide the growth.',
          'Ran daily accountability challenges and group study sprints.',
          'Mentored students who went on to top national finishes, including AIR 16 and AIR 17 in JEE Mains 2026.',
        ],
        tools: ['Community growth', 'cohort retention', 'peer mentorship'],
        logo: './unboxed-logo.jpeg',
        feature: true,
      },
      {
        id: 'juds',
        name: 'JU Debating Society',
        role: 'Treasurer',
        dates: 'July 2025 to now',
        figure: '7',
        motion: 'slices',
        figureLabel: 'sponsors closed for JUMUN',
        summary:
          'I look after the society’s money: budgets of up to ₹10,00,000, plus ₹30,000+ in brand sponsorship for JUMUN.',
        details: [
          'Manage treasury operations and financial strategy across the society’s flagship events.',
          'Closed 7 brand sponsorships worth ₹30,000+ as officer in charge for JUMUN.',
          'Set up clear reconciliation, and vendor payouts tied to milestones.',
        ],
        tools: ['Treasury', 'sponsorship', 'financial modeling', 'event governance'],
        logo: './juds-logo.jpeg',
        links: [{ href: 'https://www.instagram.com/judebatingsociety/', label: 'JUDS on Instagram' }],
      },
      {
        id: 'ieee',
        name: 'IEEE Jadavpur University',
        role: 'Design and strategy lead',
        dates: 'March 2025 to now',
        figure: '15+',
        figureLabel: 'flagship events',
        summary:
          'I work on design and co-manage campaigns for the student branch’s flagship events, including DoubleSlash 4.0.',
        details: [
          'Co-managed campaigns across 15+ flagship events, tracking digital metrics to raise attendance.',
          'Tested different creative angles to bring in sign-ups from other campuses in the region.',
          'Set shared design assets and brand guidelines for social channels and live stages.',
        ],
        tools: ['Creative direction', 'campaign design', 'event branding'],
        logo: './ieee-logo.jpeg',
        links: [{ href: 'https://www.instagram.com/_ieeeju/', label: 'IEEE JU on Instagram' }],
      },
      {
        id: 'pukaar',
        name: 'Pukaar Charitable Trust',
        role: 'Educator',
        dates: 'September 2026 to now',
        figure: 'ENGLISH',
        motion: 'spell',
        figureLabel: 'taught to rural students',
        summary:
          'Selected for a competitive fellowship to teach rural students spoken English and the basics of communication.',
      },
    ],
  },
];

export const TOOLKIT = [
  {
    title: 'Business and retail operations',
    items: 'Go-to-market, demand forecasting, unit economics, vendor management, market research',
  },
  {
    title: 'Data and programming',
    items:
      'Python (Pandas, NumPy, SciPy, PyMuPDF), statistical modeling, time-series analysis, ETL, NLP',
  },
  {
    title: 'Tools',
    items: 'Excel, Power BI, Streamlit, Docker, n8n, REST APIs, Figma',
  },
];

export const EDUCATION = {
  school: 'Jadavpur University',
  degree: 'B.E. in Chemical Engineering, 2024 to 2028',
  awards: [
    { place: 'Selected for AIU Anveshan, East Zone', what: 'Research convention, February 2027' },
    { place: '2nd place, AICSSYC 2025', what: 'National Student Tech Congress startup pitch' },
    { place: '2nd place, SRIJAN 2025', what: 'Entropy technical competition' },
  ],
};
