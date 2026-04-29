import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/95 backdrop-blur-sm shadow-sm dark:bg-[#0a1628]/95'
        : 'bg-transparent'
        }`}
    >
      <nav className="max-w-[1440px] mx-auto w-full px-6 lg:px-16 flex items-center justify-between h-20 relative">
        {/* Mobile: Brand (Absolute left) */}
        <a
          href="#home"
          className="md:hidden absolute left-6 flex items-center gap-3 font-['Montserrat'] font-extrabold text-xl tracking-tight text-[#0a1628] dark:text-white"
        >
          <img src="/logo-favicon.svg" alt="Logo" className="w-8 h-8" />
          <span>
            PJ<span className="text-[#1d6bf3]"> MAAS</span>
          </span>
        </a>

        {/* Desktop: Brand (Natural flow) */}
        <a
          href="#home"
          className="hidden md:flex items-center gap-4 font-['Montserrat'] font-extrabold text-xl tracking-tight text-[#0a1628] dark:text-white shrink-0"
        >
          <img src="/logo-favicon.svg" alt="Logo" className="w-9 h-9" />
          <span>
            PJ<span className="text-[#1d6bf3]"> MAAS</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center md:gap-8 lg:gap-12">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-2 py-1 text-sm lg:text-base font-bold text-[#475569] hover:text-[#1d6bf3] transition-colors dark:text-slate-300 dark:hover:text-[#4f8ef7]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions & Mobile Toggle wrapper */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0 md:static w-full md:w-auto justify-center">
          {/* Theme toggle pill (Desktop & Mobile centered) */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="flex items-center gap-0.5 rounded-full px-1 py-1 transition-all duration-300 bg-white border border-slate-200 shadow-sm dark:bg-[#0d1f3c] dark:border-slate-700 hover:border-[#1d6bf3] z-10"
          >
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 ${theme === 'light' ? 'bg-[#1d6bf3] text-white' : 'text-slate-400'
                }`}
            >
              <i className="fa-solid fa-sun" style={{ fontSize: '13px' }}></i>
            </span>
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 ${theme === 'dark' ? 'bg-[#1d6bf3] text-white' : 'text-slate-400'
                }`}
            >
              <i className="fa-solid fa-moon" style={{ fontSize: '13px' }}></i>
            </span>
          </button>

          {/* Desktop Proposals */}
          <a
            href="#proposals"
            className="hidden md:flex items-center gap-2 bg-[#1d6bf3] text-white text-sm lg:text-base font-bold px-6 py-3 rounded-xl hover:bg-[#1558d6] transition-all hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
          >
            <i className="fa-brands fa-square-upwork" style={{ fontSize: '15px' }}></i>
            Proposals
          </a>
        </div>

        {/* Mobile: Hamburger (Absolute right) */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden absolute right-6 p-2 rounded-md text-[#0a1628] dark:text-white"
          aria-label="Toggle menu"
        >
          {open ? <i className="fa-solid fa-xmark" style={{ fontSize: '22px' }}></i> : <i className="fa-solid fa-bars" style={{ fontSize: '22px' }}></i>}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white dark:bg-[#0a1628] border-t border-slate-100 dark:border-slate-800 px-4 pb-6 pt-2 shadow-lg">
          <ul className="flex flex-col gap-1 mb-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  className="block px-3 py-2.5 text-sm font-medium text-[#475569] hover:text-[#1d6bf3] hover:bg-[#e8f0fe] rounded-md transition-colors dark:text-slate-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-3">
            <a
              href="#proposals"
              onClick={close}
              className="flex items-center justify-center gap-2 bg-[#1d6bf3] text-white text-sm font-medium px-3 py-2.5 rounded-lg active:bg-[#1558d6] transition-colors"
            >
              <i className="fa-brands fa-square-upwork" style={{ fontSize: '14px' }}></i>
              Proposals
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
