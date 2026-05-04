import { useState, useEffect } from 'react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  images: string[];
}

const PROJECTS: Project[] = [
  {
    title: 'Mercy-OS',
    description:
      'An immutable, declarative, AI-native operating system designed to turn natural language into real, local actions using Python. Built on top of NixOS with custom Flutter desktop applications.',
    tags: ['AI Agents', 'System Design', 'MCP', 'Linux', 'GTK', 'Flutter', 'Python', 'CI/CD'],
    link: 'https://github.com/petrusjohannesmaas/mercy-os',
    images: ['/mercyos_slide_1.png', '/mercyos_slide_2.png', '/mercyos_slide_3.png'],
  },
  {
    title: 'Bietjie Magrietjie',
    description:
      'A full-stack React e-commerce platform with checkout built for an author. Project includes a custom blog, sales funnels, lead capturing, marketing automations and cloud database.',
    tags: ['React', 'TypeScript', 'Cloudflare Workers', 'Tailwind CSS', 'MailerLite'],
    link: 'https://bietjie-magrietjie.pages.dev',
    images: [
      '/bietjiemagrietjie_slide_1.png',
      '/bietjiemagrietjie_slide_2.png',
      '/bietjiemagrietjie_slide_3.png',
    ],
  },
  {
    title: 'Voltura Solar',
    description:
      'Automated invoice reminder system integrated with customer database, detecting overdue invoices and sending escalating payment notices. Project also includes a sales funnel page with FAQ, lead capture and marketing automations.',
    tags: ['React', 'TypeScript', 'MariaDB', 'Tailwind CSS', 'n8n', 'MailerLite'],
    link: 'https://voltura-solar.pages.dev/',
    images: ['/voltura_slide_1.png', '/voltura_slide_2.png', '/voltura_slide_3.png'],
  },
];

function ProjectCarousel({ images, title, index }: { images: string[]; title: string; index: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Cascading start: each project waits an extra 1.5s * index before starting its cycle
    const startDelay = index * 1500;
    let interval: ReturnType<typeof setInterval>;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 5000);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [images.length, index]);

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 group aspect-[16/10]">
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#1d6bf3] z-10" />

      {/* Slide Container */}
      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, i) => (
          <img
            key={image}
            src={image}
            alt={`${title} screenshot ${i + 1}`}
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[#1d6bf3]/0 group-hover:bg-[#1d6bf3]/5 transition-colors duration-500 pointer-events-none" />

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-[#1d6bf3] w-4' : 'bg-white/40'
              }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0a1628]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div id="projects-heading" className="mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1d6bf3] mb-2">
            What I've Built
          </p>
          <h2 className="font-['Montserrat'] font-extrabold text-4xl sm:text-5xl text-[#0a1628] dark:text-white">
            Projects
          </h2>
          <p className="mt-3 text-[#475569] dark:text-slate-400 max-w-xl">
            A selection of personal and open-source projects I've shipped.
          </p>
        </div>

        {/* Project rows */}
        <div className="flex flex-col gap-32">
          {PROJECTS.map((p, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={p.title}
                className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}
              >
                {/* Screenshot */}
                <div className="w-full lg:w-1/2 shrink-0">
                  <ProjectCarousel images={p.images} title={p.title} index={i} />
                </div>

                {/* Text content */}
                <div className="w-full lg:w-1/2">
                  <h3 className="font-['Montserrat'] font-extrabold text-3xl sm:text-4xl text-[#0a1628] dark:text-white mb-4 leading-tight">
                    {p.title}
                  </h3>

                  <p className="text-[#475569] dark:text-slate-400 text-base leading-relaxed mb-7">
                    {p.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#e8f0fe] text-[#1d6bf3] text-xs font-bold px-3 py-1.5 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#1d6bf3] hover:bg-[#1558d6] text-white font-bold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
                  >
                    <i className="fa-solid fa-up-right-from-square" style={{ fontSize: '13px' }}></i>
                    View project
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
