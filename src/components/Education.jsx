import { Check } from 'lucide-react';
import { education } from '../data';

const milestones = [
  {
    title: 'Computer Engineering Degree',
    organization: education.institution,
    period: 'Curriculum & core',
    desc: 'Coursework in operating systems, computer networks, algorithms, and relational database design.',
  },
  {
    title: 'Client-Side Systems Engineering',
    organization: 'Web architecture focus',
    period: 'Frameworks',
    desc: 'Real-time multi-user UI engineered with React, WebRTC media pipelines, and state isolation.',
  },
  {
    title: 'Production Delivery',
    organization: 'Independent & collaborative builds',
    period: 'Deployments',
    desc: 'Auth flows, WebSocket rooms, and cloud persistence deployed to live user-facing environments.',
  },
];

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <div className="font-mono text-[12px] text-[#7a8296]">
          <span className="text-[#38bdf8]">06</span> · Academics
        </div>
        <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
          Education and foundation
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[#7a8296]">
              <span>Degree program</span>
              <span className="tabular-nums">{education.period}</span>
            </div>

            <h3 className="mt-3 text-[24px] font-medium leading-tight tracking-[-0.015em] text-[#eef0f5]">
              {education.degree}
            </h3>
            <p className="mt-2 text-[14px] text-[#38bdf8]">{education.institution}</p>
            <p className="mt-1 font-mono text-[12px] text-[#7a8296]">
              Focus: {education.focus}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-[#eef0f5]/[0.08] pt-5">
              <div className="text-[13px] font-medium text-[#7a8296]">Core coursework & highlights</div>
              {education.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-[14px] text-[#a3a9b8]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#4cc38a]" strokeWidth={1.5} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#eef0f5]/[0.08] pt-4 font-mono text-[12px] text-[#7a8296]">
            <span>{education.location}</span>
            <span>{education.status}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {milestones.map((item) => (
            <div
              key={item.title}
              className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[12px] text-[#7a8296]">
                <span>{item.organization}</span>
                <span>{item.period}</span>
              </div>
              <h4 className="mt-2 text-[16px] font-medium text-[#eef0f5]">{item.title}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#a3a9b8]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
