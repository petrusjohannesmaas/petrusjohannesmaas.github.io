
interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  techIcons: { class: string; name: string }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Front-End Development',
    icon: <i className="fa-solid fa-globe" style={{ fontSize: '20px' }}></i>,
    skills: [
      'Responsive Design',
      'State Management',
      'Accessibility (WCAG)',
      'Cross-Browser Compatibility',
      'Performance Optimization',
      'UI/UX Principles',
    ],
    techIcons: [
      { class: 'devicon-react-original colored', name: 'React' },
      { class: 'devicon-typescript-plain colored', name: 'TypeScript' },
      { class: 'devicon-html5-plain colored', name: 'HTML5' },
      { class: 'devicon-css3-plain colored', name: 'CSS3' },
      { class: 'devicon-tailwindcss-plain colored', name: 'Tailwind CSS' },
      { class: 'devicon-flutter-plain colored', name: 'Flutter' },
    ],
  },
  {
    title: 'Back-End Development',
    icon: <i className="fa-solid fa-database" style={{ fontSize: '20px' }}></i>,
    skills: [
      'API Design (REST/GraphQL)',
      'Database Schema Design',
      'Authentication & Authorization',
      'Error Handling & Logging',
      'Scalability Concepts',
      'Data Modeling',
    ],
    techIcons: [
      { class: 'devicon-nodejs-plain colored', name: 'Node.js' },
      { class: 'devicon-express-original', name: 'Express' },
      { class: 'devicon-python-plain colored', name: 'Python' },
      { class: 'devicon-flask-plain', name: 'Flask' },
      { class: 'devicon-mongoose-original colored', name: 'Mongoose' },
      { class: 'devicon-sqlalchemy-plain', name: 'SQLAlchemy' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: <i className="fa-solid fa-cloud" style={{ fontSize: '20px' }}></i>,
    skills: [
      'CI/CD Pipelines',
      'Infrastructure as Code',
      'Monitoring & Observability',
      'Container Orchestration',
      'Cloud Cost Optimization',
      'Reverse Proxy Management',
    ],
    techIcons: [
      { class: 'devicon-docker-plain colored', name: 'Docker' },
      { class: 'devicon-jenkins-plain colored', name: 'Jenkins' },
      { class: 'devicon-github-plain colored', name: 'GitHub' },
      { class: 'devicon-digitalocean-original colored', name: 'DigitalOcean' },
      { class: 'devicon-k3os-original colored', name: 'K3S' },
      { class: 'devicon-kubernetes-plain colored', name: 'Kubernetes' },
      { class: 'devicon-cloudflare-plain colored', name: 'Cloudflare' },
      { class: 'devicon-nginx-original colored', name: 'NGINX' },
    ],
  },
  {
    title: 'Automation & Scripting',
    icon: <i className="fa-solid fa-terminal" style={{ fontSize: '20px' }}></i>,
    skills: [
      'Task Automation',
      'Workflow Orchestration',
      'Data Parsing & Transformation',
      'Error Recovery Logic',
      'Configuration Management',
    ],
    techIcons: [
      { class: 'devicon-bash-plain', name: 'Bash' },
      { class: 'devicon-python-plain colored', name: 'Python' },
      { class: 'devicon-ansible-plain', name: 'Ansible' },
      { class: 'devicon-vagrant-plain colored', name: 'Vagrant' },
    ],
  },
  {
    title: 'SysAdmin',
    icon: <i className="fa-solid fa-server" style={{ fontSize: '20px' }}></i>,
    skills: [
      'User & Permission Management',
      'Network Troubleshooting',
      'Backup & Disaster Recovery',
      'Log Analysis',
      'Security Hardening',
      'Virtualization Management',
    ],
    techIcons: [
      { class: 'devicon-prometheus-original colored', name: 'Prometheus' },
      { class: 'devicon-proxmox-plain-wordmark', name: 'Proxmox' },
      { class: 'devicon-debian-plain colored', name: 'Debian' },
      { class: 'devicon-ubuntu-plain', name: 'Ubuntu' },
      { class: 'devicon-opensuse-original colored', name: 'OpenSUSE' },
    ],
  },
  {
    title: 'Artificial Intelligence',
    icon: <i className="fa-solid fa-robot" style={{ fontSize: '20px' }}></i>,
    skills: [
      'Agentic Workflow Design',
      'MCP Tool Integration',
      'Local LLM Deployment (llama.cpp)',
      'Declarative AI Infrastructure',
      'Intent Routing & Dispatch',
      'System-Level AI Integration',
     ],
     techIcons: [
      { class: 'devicon-firebase-plain colored', name: 'Firebase AI Logic' },
      { class: 'devicon-dart-plain colored', name: 'Dart MCP' },
      { class: 'devicon-nixos-plain colored', name: 'NixOS' },
      { class: 'devicon-google-plain colored', name: 'Google Gemini' },
      { class: 'devicon-sqlite-plain colored', name: 'SQLite Vec' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#f1f5f9] dark:bg-[#0d1f3c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1d6bf3] mb-2">What I Do</p>
          <h2 className="font-['Montserrat'] font-extrabold text-4xl sm:text-5xl text-[#0a1628] dark:text-white">
            Skills & Stack
          </h2>
          <p className="mt-3 text-[#475569] dark:text-slate-400 max-w-xl">
            A broad toolkit spanning frontend, backend, infrastructure, and AI — built to deliver
            end-to-end solutions.
          </p>
        </div>

        {/* 3-column grid for better balance */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="group flex flex-col bg-[#f1f5f9] dark:bg-[#0d1f3c] border border-slate-100 dark:border-slate-800 rounded-2xl p-6 hover:border-[#1d6bf3] transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#e8f0fe] text-[#1d6bf3] flex items-center justify-center group-hover:bg-[#1d6bf3] group-hover:text-white transition-colors">
                  {cat.icon}
                </div>
                <h3 className="font-['Montserrat'] font-bold text-[#0a1628] dark:text-white text-sm">
                  {cat.title}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap items-start content-start gap-2 mb-8 flex-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white dark:bg-[#0a1628] border border-slate-200 dark:border-slate-700 text-[#475569] dark:text-slate-300 text-[11px] font-medium px-2.5 py-1 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Tech Footer */}
              <div className="pt-5 border-t border-slate-200/60 dark:border-slate-800/60">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-3">
                  {cat.techIcons.map((tech, idx) => (
                    <div key={idx} className="group/icon relative flex items-center justify-center">
                      <i className={`${tech.class} text-xl opacity-70 hover:opacity-100 transition-opacity`} />
                      <span className="absolute bottom-full mb-2 hidden group-hover/icon:block bg-[#0a1628] text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap z-20 shadow-lg border border-slate-700">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
