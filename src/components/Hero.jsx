import { ArrowDown, ArrowUpRight } from 'lucide-react';
import profileImg from '../assets/tanmay-profile.png';
import { personalInfo, stats, education } from '../data';

const coreStack = ['React 19', 'TypeScript', 'Node.js', 'WebRTC', 'Supabase', 'Firebase', 'Socket.io'];

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Editorial Intro Left */}
        <div className="space-y-6 lg:col-span-7">
          <div className="font-mono text-[13px] text-[#7a8296]">
            Full-stack software engineer · {personalInfo.location}
          </div>

          <h1 className="text-[40px] font-medium leading-[1.06] tracking-[-0.025em] text-[#eef0f5] sm:text-[56px]">
            Systems built for real-time collaboration
          </h1>

          <p className="max-w-[54ch] text-[16px] leading-[1.6] text-[#a3a9b8]">
            I'm {personalInfo.name}, a Computer Engineering undergraduate in Mumbai focused on React state architecture, WebRTC media pipelines, and cloud databases.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="ease-unslop inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#eef0f5] px-5 text-[14px] font-medium text-[#07080d] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <span>Explore projects</span>
              <ArrowDown className="h-4 w-4 text-[#07080d]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="ease-unslop inline-flex h-11 items-center rounded-[8px] border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-5 text-[14px] font-medium text-[#eef0f5] transition-colors duration-150 hover:border-[#eef0f5]/[0.2] active:scale-[0.98]"
            >
              Get in touch
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ease-unslop inline-flex h-11 items-center gap-1.5 px-3 text-[14px] text-[#a3a9b8] transition-colors duration-150 hover:text-[#38bdf8]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#eef0f5]/[0.08] pt-6 font-mono text-[12px] text-[#7a8296]">
            {coreStack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* Clean Portrait Card Right */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-3">
            <div className="aspect-[4/4.2] overflow-hidden rounded-[8px] bg-[#07080d]">
              <img
                src={profileImg}
                alt="Tanmay Nilesh Shinde"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[13px] text-[#7a8296]">
              <span className="font-comic text-[14px] text-[#eef0f5]">{personalInfo.shortName} Shinde</span>
              <span className="font-mono text-[12px]">BTech Computer Engineering · {education.period}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabular Summary Strip */}
      <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#eef0f5]/[0.08] pt-8 sm:grid-cols-4">
        {stats.map((stat, idx) => (
          <div key={idx}>
            <div className="font-mono text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#eef0f5]">
              {stat.value}
            </div>
            <div className="mt-2 text-[13px] leading-snug text-[#7a8296]">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
