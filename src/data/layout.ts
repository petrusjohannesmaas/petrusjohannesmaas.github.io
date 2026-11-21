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
    slug: 'corporate',
    title: 'Corporate',
    icon: 'browser.svg',
    items: [
      {
        title: 'Integrigate',
        desc: 'Company website and client portal. Clients book assessments with prepaid tokens, and administrators issue invoices and allocate tokens once an invoice is paid.',
        tech: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Playwright'],
      },
      {
        title: 'Mercy OS',
        desc: 'A framework that lets an organisation give employees AI agents on company data and infrastructure. It controls who can use each agent, what it can reach, and records every request and action. Under active development.',
      },
      {
        title: 'LTM Solutions',
        desc: 'A certificate portal. Staff declare a batch from an on-screen attendance register, generate draft certificates, and a supervisor approves them before they are delivered as one PDF.',
        tech: ['Django'],
      },
      {
        title: 'Basis suite',
        desc: 'Five small REST APIs for CRM, HR, project management, help desk and inventory, kept as building blocks for client work.',
        tech: ['Rust', 'axum', 'SQLite', 'OpenAPI'],
      },
    ],
  },
  {
    slug: 'desktop-applications',
    title: 'Desktop applications',
    icon: 'code.svg',
    items: [
      {
        title: 'Toesig',
        desc: 'Uptime monitoring. A Worker checks up to 20 web addresses, pushes a phone alert when one goes down, and a desktop app shows uptime and response times.',
        tech: ['Tauri', 'Svelte', 'Cloudflare Workers', 'D1'],
      },
      {
        title: 'Freelance suite',
        children: [
          {
            title: 'Zaimu',
            desc: 'A personal money diary based on the Kakeibo method. Entries go into Need, Want, Saving or Surprise envelopes, and savings fund a wishlist.',
            tech: ['Tauri 2', 'Svelte 5', 'Tailwind'],
          },
          {
            title: 'Taskflow',
            desc: 'A time tracker with Todoist tasks, daily routines, a weekly tracker and reports. Work in progress.',
            tech: ['Tauri 2', 'Svelte 5', 'Tailwind'],
          },
          {
            title: 'Allies',
            desc: 'A private contact keeper for one person on one machine. It holds what you know about each person, what you did together, reminders and a journal. Nothing leaves the computer.',
            tech: ['Tauri 2', 'Svelte 5', 'Tailwind', 'SQLite'],
          },
        ],
      },
      {
        title: 'Knipmes',
        desc: 'One window of small system tools: ping and traceroute, processes, network info, services, toolchains, and timers and cron.',
        tech: ['Tauri 2', 'Svelte 5', 'Rust'],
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
      {
        title: 'Encrypted DB Scripts',
        desc: 'A Bash script that backs up a SQLite database with AES-256 encryption, ready to automate with cron.',
        tech: ['Bash', 'OpenSSL', 'SQLite', 'cron'],
      },
      {
        title: 'Shorui',
        desc: 'A minimal markdown editor with rich and code modes. It saves exactly what you typed.',
        tech: ['Tauri 2', 'Svelte 5', 'CodeMirror', 'TypeScript'],
      },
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
