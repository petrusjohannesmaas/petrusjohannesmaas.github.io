// Single source for the navigation and the section pages. Mirrors LAYOUT.md.
// Descriptions and tech come from each project's README, DESIGN.md and manifests.
export interface Item {
  title: string;
  desc?: string;
  tech?: string[];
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
    icon: 'browser.svg',
    action: { label: 'Go to site', icon: 'external-link.svg' },
    items: [
      {
        title: 'Integrigate',
        desc: "Company website, client and admin portal. Clients book assessments with prepaid tokens, and administrators issue invoices and allocate tokens once an invoice is paid. This further integrates with external provider's API with custom booking interface for managing scheduled assessments",
        tech: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Playwright'],
      },
      {
        title: 'LTM Solutions',
        desc: 'Learner management system with certificate generation, delivery and authorization policies. Staff declare a batch from an on-screen attendance register, generate draft certificates, and a supervisor approves them before they are delivered to the client in specified format. The project also required a migration from legacy hardware to cloud infrastructure while maintaining compliance for the data residency requirements of sensitive data.',
        tech: ['Django'],
      },
      {
        title: 'Yieldworx',
        desc: 'A marketing site for a digital asset yield platform. It explains ETH staking, token vaults and stablecoin products to financial service providers, advisors and family offices and uses animations to clearly explain the process of interacting with blockchain infrastructure. I am also co founder of this company where I implement and provision the systems behind the projects.',
        tech: ['Astro', 'GSAP', 'anime.js', 'Cloudflare Pages'],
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
        desc: 'System tools commonly used by IT professionals when working on a Linux system as their daily driver. Ping and traceroute, processes, network info, services, toolchains, and timers and cron. Future development planned to integrate system resources monitoring and container management.',
        tech: ['Tauri 2', 'Svelte 5', 'Rust'],
      },
      {
        title: 'Freelance suite',
        tech: ['Tauri 2', 'Svelte 5', 'Tailwind', 'SQLite', 'CodeMirror', 'TypeScript'],
        children: [
          {
            title: 'Allies',
            desc: 'Private contact keeper to help freelancers keep track of their interactions and obligations. It holds what you know about each person, what you did together, missions you have planned with them as well as reminders and a journal. Nothing leaves the computer.',
          },
          {
            title: 'Shorui',
            desc: 'Rich markdown editor with raw code mode view, built to work alongside my agent harness. It also has shortcuts, themes and modern clipboard management so that you do not lose unsaved work across restarts.',
          },
          {
            title: 'Taskflow',
            desc: 'Originally built as a Linux native Toggl clone with only the functionality I need, the application now has Todoist API key integration for tasks, daily routines, a weekly tracker and reports with direct file system integration. You can export your data in multiple formats for flexibility when using AI for delivering reports.',
          },
          {
            title: 'Zaimu',
            desc: 'Personal money diary inspired by the Kakeibo method. Entries go into Need, Want, Saving or Surprise envelopes, and savings fund a wishlist. This provides a sense of reward and personalization not found in other products and helps you prioritize and visualize your spending naturally.',
          },
        ],
      },
      {
        title: 'Toesig',
        desc: 'Uptime monitoring for cloud services and servers. A Worker checks up to 20 web addresses, pushes a phone alert when one goes down, and a desktop app shows uptime and response times. Extendible with a runner binary to integrate with CI and logging without the overhead of Prometheus + Grafana.',
        tech: ['Tauri', 'Svelte', 'Cloudflare Workers', 'D1'],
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
        desc: 'A guided app for preparing a motor accident insurance claim. It captures the incident, the people and vehicles involved, evidence and a final review, then produces a PDF claim pack the driver submits through their insurer.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
      },
      { title: 'Fit Check' },
      {
        title: 'Tickly',
        desc: 'An extendible API-first helpdesk ticketing system. Requesters submit tickets from a mobile app, and the backend validates, routes and tracks each ticket through its lifecycle. The project includes a starter web UI for managing tickets. Future development planned for AI triage and developer specific deployments.',
        tech: ['Flutter', 'Go', 'Kubernetes'],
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
