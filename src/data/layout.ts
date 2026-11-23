// Single source for the navigation and the section pages. Mirrors LAYOUT.md.
// Descriptions and tech come from each project's README, DESIGN.md and manifests.
export interface Item {
  title: string;
  desc?: string;
  tech?: string[];
  children?: Item[];
}

export interface Section {
  slug: string;
  title: string;
  icon: string;
  items: Item[];
  note?: string;
}

export const home = { slug: 'home', title: 'Home', href: '/', icon: 'home.svg' };

export const sections: Section[] = [
  {
    slug: 'web',
    title: 'Web',
    icon: 'browser.svg',
    items: [
      {
        title: 'Integrigate',
        desc: 'Company website and client portal. Clients book assessments with prepaid tokens, and administrators issue invoices and allocate tokens once an invoice is paid.',
        tech: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Playwright'],
      },
      {
        title: 'LTM Solutions',
        desc: 'A certificate portal. Staff declare a batch from an on-screen attendance register, generate draft certificates, and a supervisor approves them before they are delivered as one PDF.',
        tech: ['Django'],
      },
      {
        title: 'Yieldworx',
        desc: 'A marketing site for a digital asset yield platform. It explains ETH staking, token vaults and stablecoin products to financial service providers, advisors and family offices.',
        tech: ['Astro', 'GSAP', 'anime.js', 'Cloudflare Pages'],
      },
    ],
  },
  {
    slug: 'desktop-applications',
    title: 'Desktop applications',
    icon: 'code.svg',
    items: [
      {
        title: 'Knipmes',
        desc: 'One window of small system tools: ping and traceroute, processes, network info, services, toolchains, and timers and cron.',
        tech: ['Tauri 2', 'Svelte 5', 'Rust'],
      },
      {
        title: 'Personal suite',
        tech: ['Tauri 2', 'Svelte 5', 'Tailwind', 'SQLite', 'CodeMirror', 'TypeScript'],
        children: [
          {
            title: 'Allies',
            desc: 'A private contact keeper for one person on one machine. It holds what you know about each person, what you did together, reminders and a journal. Nothing leaves the computer.',
          },
          {
            title: 'Shorui',
            desc: 'A minimal markdown editor with rich and code modes. It saves exactly what you typed.',
          },
          {
            title: 'Taskflow',
            desc: 'A time tracker with Todoist tasks, daily routines, a weekly tracker and reports. Work in progress.',
          },
          {
            title: 'Zaimu',
            desc: 'A personal money diary based on the Kakeibo method. Entries go into Need, Want, Saving or Surprise envelopes, and savings fund a wishlist.',
          },
        ],
      },
      {
        title: 'Toesig',
        desc: 'Uptime monitoring. A Worker checks up to 20 web addresses, pushes a phone alert when one goes down, and a desktop app shows uptime and response times.',
        tech: ['Tauri', 'Svelte', 'Cloudflare Workers', 'D1'],
      },
    ],
  },
  {
    slug: 'mobile',
    title: 'Mobile',
    icon: 'smartphone.svg',
    items: [
      {
        title: 'Asphalt',
        desc: 'A guided app for preparing a motor accident insurance claim. It captures the incident, the people and vehicles involved, evidence and a final review, then produces a PDF claim pack the driver submits through their insurer.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
      },
      { title: 'Fit Check' },
      {
        title: 'Tickly',
        desc: 'An API-first helpdesk ticketing system. Requesters submit tickets from a Flutter app, and a Go backend validates, routes and tracks each ticket through its lifecycle.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
      },
    ],
  },
  {
    slug: 'tools',
    title: 'Tools',
    icon: 'dns.svg',
    items: [
      {
        title: 'Caching proxy',
        desc: 'A caching server that forwards requests to an origin server and stores the responses in a file.',
        tech: ['Go'],
      },
      { title: 'Esque' },
      {
        title: 'Server utilities',
        desc: 'Scripts for benchmarking, testing and hardening Linux servers.',
        tech: ['Bash', 'Linux'],
      },
    ],
  },
  {
    slug: 'documentation',
    title: 'Documentation',
    icon: 'favorite.svg',
    // The page is built from src/content/documentation, not from items.
    items: [],
  },
];

export const navigation = [
  home,
  ...sections.map((s) => ({ slug: s.slug, title: s.title, href: `/${s.slug}`, icon: s.icon })),
];
