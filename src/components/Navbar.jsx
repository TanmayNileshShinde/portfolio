import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Activity', id: 'activity' },
  { name: 'Archive', id: 'archive' },
  { name: 'Education', id: 'education' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#eef0f5]/[0.08] bg-[#07080d]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="ease-unslop flex items-center gap-2.5 text-[16px] font-medium tracking-[-0.01em] text-[#eef0f5] transition-colors duration-150 hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38bdf8]"
          aria-label="Tanmay Shinde home"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="text-[#a3a9b8]"
          >
            <path d="M2 3H14V5H9V13H7V5H2V3Z" fill="currentColor" />
            <circle cx="13" cy="12" r="1.5" fill="#38bdf8" />
          </svg>
          <span>Tanmay Shinde</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`ease-unslop h-9 rounded-[8px] px-3 text-[14px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38bdf8] ${
                  isActive
                    ? 'bg-[#1a1e28] font-medium text-[#eef0f5]'
                    : 'text-[#a3a9b8] hover:text-[#eef0f5]'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 sm:flex">
          <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#7a8296]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" />
            <span>Open to work</span>
          </span>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="ease-unslop h-9 rounded-[8px] bg-[#eef0f5] px-4 text-[13px] font-medium text-[#07080d] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            Contact
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#11141c] text-[#a3a9b8] hover:text-[#eef0f5] md:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#eef0f5]/[0.08] bg-[#07080d] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`h-9 rounded-[8px] px-3 text-left text-[14px] transition-colors duration-150 ${
                  activeSection === link.id
                    ? 'bg-[#1a1e28] font-medium text-[#eef0f5]'
                    : 'text-[#a3a9b8] hover:text-[#eef0f5]'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="mt-3 flex items-center justify-between border-t border-[#eef0f5]/[0.08] pt-3">
              <span className="font-mono text-[12px] text-[#7a8296]">{personalInfo.location}</span>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="h-9 rounded-[8px] bg-[#eef0f5] px-4 text-[13px] font-medium text-[#07080d]"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
