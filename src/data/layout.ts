// Single source for the navigation and the section pages. Mirrors LAYOUT.md.
// Descriptions and tech come from each project's README, DESIGN.md and manifests.
export interface Item {
  title: string;
  desc?: string;
  // Where the section's action button goes: the live site, the latest release or the README.
  // An item without one shows no action button.
  href?: string;
  // A second "View README" button, left of the action, for items whose action is not the README.
  readme?: string;
  // Shown as a tooltip on the action button when the item has no href.
  note?: string;
  tech?: string[];
  screenshots?: string[];
  children?: Item[];
}

export interface SectionAction {
  label: string;
  icon: string;
}

export interface Section {
  slug: string;
  title: string;
  icon: string;
  items: Item[];
  note?: string;
  action?: SectionAction;
}

export const home = { slug: 'home', title: 'Home', href: '/', icon: 'home.svg' };

export const sections: Section[] = [
  {
    slug: 'web',
    title: 'Web',
    icon: 'globe.svg',
    action: { label: 'Go to site', icon: 'external-link.svg' },
    items: [
      {
        title: 'Integrigate',
        href: 'https://integrigate.com',
        desc: "A company website with a client portal and an admin portal. Administrators issue invoices and allocate assessment tokens once the client pays. Clients then use these prepaid tokens to book assessments. A custom booking interface connects to an external provider's API, so staff can manage scheduled assessments in one place.",
        tech: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Playwright'],
        screenshots: [
          '/assets/screenshots/integrigate/01-home-hero.webp',
          '/assets/screenshots/integrigate/15-portal-sign-in.webp',
          '/assets/screenshots/integrigate/23-admin-client-invoices.webp',
          '/assets/screenshots/integrigate/10-portal-home.webp',
        ],
      },
      {
        title: 'LTM Solutions',
        note: 'Internal tool on a private deployment',
        desc: 'A learner management system that generates certificates and controls who can approve and deliver them. Staff record a batch of learners on an on-screen attendance register and generate draft certificates. A supervisor approves the drafts, and the system then delivers them to the client in the required format. The project also moved the system from legacy hardware to cloud infrastructure. Sensitive data stays within the required data residency rules.',
        tech: ['Django'],
        screenshots: [
          '/assets/screenshots/ltm-solutions/01-sign-in.webp',
          '/assets/screenshots/ltm-solutions/13-clients.webp',
          '/assets/screenshots/ltm-solutions/14-batch-signed-register.webp',
        ],
      },
      {
        title: 'Yieldworx',
        href: 'https://yieldworx.xyz',
        desc: 'A marketing site for a digital asset yield platform. It explains Ethereum (ETH) staking, token vaults and stablecoin products to financial service providers, advisors and family offices. Animations show, step by step, how users interact with blockchain infrastructure. I am a co-founder of the company, and I build and provision the systems behind its projects.',
        tech: ['Astro', 'GSAP', 'anime.js', 'Cloudflare Pages'],
        screenshots: ['/assets/screenshots/yieldworx/01-hero-desktop.webp'],
      },
      {
        title: 'Mallen Agency',
        href: 'https://mallenagency.com',
        desc: 'A marketing site for a product marketing agency. The agency sells go-to-market planning, lead generation, automation and AI workflows. The site includes a password-protected CRM that tracks prospects, the services each prospect uses and monthly recurring revenue.',
        tech: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1'],
        screenshots: [
          '/assets/screenshots/mallen-agency/01-home-hero.webp',
          '/assets/screenshots/mallen-agency/03-home-highlight.webp',
        ],
      },
    ],
  },
  {
    slug: 'desktop-applications',
    title: 'Desktop applications',
    icon: 'code.svg',
    action: { label: 'Download for Linux (.deb)', icon: 'download.svg' },
    items: [
      {
        title: 'Knipmes',
        readme: 'https://github.com/petrusjohannesmaas/knipmes#readme',
        href: 'https://github.com/petrusjohannesmaas/knipmes/releases/latest',
        desc: 'A desktop toolkit for IT professionals who use Linux as their main operating system. It brings common system tools into one app: ping and traceroute, processes, network information, services, toolchains, and timers and cron jobs. Planned updates add system resource monitoring and container management.',
        tech: ['Tauri 2', 'Svelte 5', 'Rust'],
        screenshots: [
          '/assets/screenshots/knipmes/01-ping-light.webp',
          '/assets/screenshots/knipmes/02-network-info-light.webp',
          '/assets/screenshots/knipmes/03-process-inspect-dark.webp',
          '/assets/screenshots/knipmes/04-appearance-rose-pine-dark.webp',
        ],
      },
      {
        title: 'Freelance suite',
        tech: ['Tauri 2', 'Svelte 5', 'Tailwind', 'SQLite', 'CodeMirror', 'TypeScript'],
        children: [
          {
            title: 'Allies',
            readme: 'https://github.com/petrusjohannesmaas/allies#readme',
            href: 'https://github.com/petrusjohannesmaas/allies/releases/latest',
            desc: 'A private contact manager that helps freelancers keep track of the people they work with. For each person, it records what you know about them, the work you did together and the missions you plan with them. It also has reminders and a journal. All data stays on your computer.',
            screenshots: ['/assets/screenshots/allies/01-home-contacts.webp'],
          },
          {
            title: 'Shorui',
            readme: 'https://github.com/petrusjohannesmaas/shorui#readme',
            href: 'https://github.com/petrusjohannesmaas/shorui/releases/latest',
            desc: 'A rich Markdown editor with a raw code view, built to work alongside my AI coding agent. It has keyboard shortcuts, themes and clipboard management. It also keeps your unsaved work, so you do not lose anything when the app restarts.',
            screenshots: [
              '/assets/screenshots/shorui/01-mission-briefing-rich-light.webp',
              '/assets/screenshots/shorui/02-jedi-archives-notes-code-light.webp',
            ],
          },
          {
            title: 'Taskflow',
            readme: 'https://github.com/petrusjohannesmaas/taskflow#readme',
            href: 'https://github.com/petrusjohannesmaas/taskflow/releases/latest',
            desc: 'A Linux-native time tracker. I first built it as a Toggl clone with only the features I needed. It now connects to Todoist with your API key to manage tasks, and adds daily routines, a weekly tracker and reports saved directly to your file system. You can export your data in several formats, which makes it easy to use with AI tools when you prepare reports.',
            screenshots: [
              '/assets/screenshots/taskflow/03-tracker-week-light.webp',
              '/assets/screenshots/taskflow/05-reports-light.webp',
            ],
          },
          {
            title: 'Zaimu',
            readme: 'https://github.com/petrusjohannesmaas/zaimu#readme',
            href: 'https://github.com/petrusjohannesmaas/zaimu/releases/latest',
            desc: 'A personal money diary based on Kakeibo, a Japanese budgeting method. You sort each entry into one of four envelopes: Need, Want, Saving or Surprise. Your savings fund a wishlist, so each amount you save brings you closer to something you want. This helps you set priorities and see where your money goes.',
            screenshots: [
              '/assets/screenshots/zaimu/01-home-light.webp',
              '/assets/screenshots/zaimu/09-wishlist.webp',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'mobile',
    title: 'Mobile',
    icon: 'smartphone.svg',
    action: { label: 'View README', icon: 'book-open.svg' },
    items: [
      {
        title: 'Asphalt',
        href: 'https://github.com/Drage-Maas-Holdings/asphalt#readme',
        desc: 'A guided app that helps drivers prepare a motor accident insurance claim. The driver records the incident, the people and vehicles involved and the evidence, and then reviews everything. The app produces a PDF claim pack, which the driver submits to their insurer.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
        screenshots: [
          '/assets/screenshots/asphalt/10-step3-evidence.webp',
          '/assets/screenshots/asphalt/19-ready-to-submit.webp',
          '/assets/screenshots/asphalt/22-pdf-preview.webp',
          '/assets/screenshots/asphalt/01-home-claims.webp',
        ],
      },
      {
        title: 'Toesig',
        href: 'https://github.com/Drage-Maas-Holdings/toesig#readme',
        desc: 'An uptime monitor for cloud services and servers. A Cloudflare Worker checks up to 20 web addresses and sends an alert to your phone when one goes down. A desktop app shows uptime and response times. Toesighouer, a companion server, deploys each new GitHub release to a production machine when continuous integration (CI) calls its webhook.',
        tech: ['Tauri', 'Svelte', 'Cloudflare Workers', 'D1'],
        screenshots: [
          '/assets/screenshots/toesig/06-search-dark.webp',
          '/assets/screenshots/toesig/05-add-monitor-form-dark.webp',
        ],
      },
      {
        title: 'Tickly',
        href: 'https://github.com/Drage-Maas-Holdings/tickly#readme',
        desc: 'An extensible, API-first helpdesk ticketing system. Requesters submit tickets from a mobile app. The backend validates each ticket, routes it and tracks it through its lifecycle. Staff move tickets through a secured API. A staff web interface is in development, and planned updates add AI triage and deployment options for developers.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
        screenshots: [
          '/assets/screenshots/tickly/01-my-tickets-open.webp',
          '/assets/screenshots/tickly/08-new-ticket-step2-category.webp',
          '/assets/screenshots/tickly/web-01-ticket-list.webp',
          '/assets/screenshots/tickly/web-04-ticket-in-progress.webp',
        ],
      },
    ],
  },
  {
    slug: 'tools',
    title: 'Tools',
    icon: 'dns.svg',
    action: { label: 'View README', icon: 'book-open.svg' },
    items: [
      {
        title: 'Caching proxy',
        href: 'https://github.com/petrusjohannesmaas/caching-proxy#readme',
        desc: 'A caching proxy server. It forwards requests to an origin server and saves the responses to a file, so it can answer repeat requests from the cache.',
        tech: ['Go'],
        screenshots: [
          '/assets/screenshots/caching-proxy/05-cache-on-disk.webp',
          '/assets/screenshots/caching-proxy/03-cache-hit.webp',
        ],
      },
      {
        title: 'Esque',
        href: 'https://github.com/petrusjohannesmaas/esque#readme',
        desc: 'A tool that backs up SQLite databases to S3 with AES-256 encryption. It copies live databases safely and manages several app projects from one binary. Each restore includes an integrity check.',
        screenshots: [
          '/assets/screenshots/esque/13-keys-help.webp',
          '/assets/screenshots/esque/04-backup-uploaded.webp',
          '/assets/screenshots/esque/09-s3-setup.webp',
        ],
      },
      {
        title: 'Server utilities',
        href: 'https://github.com/petrusjohannesmaas/server-utilities#readme',
        desc: 'Scripts for benchmarking, testing and hardening Linux servers.',
        tech: ['Bash', 'Linux'],
        screenshots: [
          '/assets/screenshots/server-utilities/01-command-list.webp',
          '/assets/screenshots/server-utilities/02-server-stats.webp',
          '/assets/screenshots/server-utilities/03-disk-and-resources.webp',
        ],
      },
    ],
  },
  {
    slug: 'documentation',
    title: 'Documentation',
    icon: 'book-text.svg',
    // The page is built from src/content/documentation, not from items.
    items: [],
  },
];

export const navigation = [
  home,
  ...sections.map((s) => ({ slug: s.slug, title: s.title, href: `/${s.slug}`, icon: s.icon })),
];
