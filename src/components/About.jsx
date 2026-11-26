import { Cloud, Layers, LayoutGrid, MapPin, Zap } from 'lucide-react';
import aboutImg from '../assets/workspace.jpg';
import { personalInfo } from '../data';

const principles = [
  {
    title: 'Modular state flow',
    desc: 'Decoupled component state machines designed for predictable updates.',
    Icon: Layers,
  },
  {
    title: 'Low-latency transport',
    desc: 'WebSockets and WebRTC media pipelines tuned for shared live sessions.',
    Icon: Zap,
  },
  {
    title: 'Composed interfaces',
    desc: 'Structured hierarchy, accessible contrast, and quiet interaction motion.',
    Icon: LayoutGrid,
  },
  {
    title: 'Cloud persistence',
    desc: 'PostgreSQL row-level security, transactions, and authenticated streams.',
    Icon: Cloud,
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <div className="font-mono text-[12px] text-[#7a8296]">
          <span className="text-[#38bdf8]">01</span> · Background
        </div>
        <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
          Engineering focus and principles
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-5 text-[15px] leading-[1.65] text-[#a3a9b8]">
            <p>
              I am <span className="font-medium text-[#eef0f5]">{personalInfo.name}</span>, a
              software engineer focused on turning multi-user distributed workflows into fast,
              dependable web products.
            </p>
            <p>
              Studying Computer Engineering shaped how I think about memory budgets, state
              synchronization, and resilient API boundaries before touching visual polish.
            </p>
            <p>
              Across projects like{' '}
              <span className="font-medium text-[#eef0f5]">CollabClass</span> (peer-to-peer WebRTC
              video alongside synchronized whiteboards) and{' '}
              <span className="font-medium text-[#eef0f5]">React Nexus</span> (eight canvas mini-games
              driven by isolated state machines), my priority is predictable frame pacing and clean
              data ownership.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 border-t border-[#eef0f5]/[0.08] pt-4 text-[13px] text-[#7a8296]">
            <MapPin className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span className="font-comic">
              {personalInfo.locationFull} · Available for software engineering roles
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-3">
            <div className="aspect-[16/10] overflow-hidden rounded-[8px] bg-[#07080d]">
              <img
                src={aboutImg}
                alt="Software engineering workstation"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[12px] text-[#7a8296]">
              <span className="font-comic text-[13px] text-[#a3a9b8]">Engineering workstation</span>
              <span className="font-mono">Linux · VS Code</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-4"
                >
                  <div className="flex items-center gap-2 text-[14px] font-medium text-[#eef0f5]">
                    <Icon className="h-4 w-4 shrink-0 text-[#7a8296]" strokeWidth={1.5} />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-snug text-[#7a8296]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
