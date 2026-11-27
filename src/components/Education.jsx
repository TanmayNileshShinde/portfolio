import { Check } from 'lucide-react';
import { education } from '../data';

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
          {education.priorAcademicHistory.map((item) => (
            <div
              key={item.institution}
              className="flex flex-1 flex-col justify-between rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[#7a8296]">
                  <span className="text-[#38bdf8]">{item.institution}</span>
                  <span className="tabular-nums">{item.period}</span>
                </div>
                <h4 className="mt-2 text-[16px] font-medium text-[#eef0f5]">{item.title}</h4>
                <p className="mt-2 text-[13px] leading-relaxed text-[#a3a9b8]">{item.summary}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#eef0f5]/[0.06] pt-3">
                <span className="font-mono text-[12px] tabular-nums text-[#4cc38a]">
                  {item.highlight}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-[4px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-2 py-0.5 font-mono text-[11px] text-[#7a8296]"
                    >
                      {s}
                    </span>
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
