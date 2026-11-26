import { Cloud, Code2, Database, Server, Wrench } from 'lucide-react';
import { techStackCategories } from '../data/portfolioData';

const categoryIcons = [Code2, Server, Database, Wrench, Cloud];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <div className="font-mono text-[12px] text-[#7a8296]">
          <span className="text-[#38bdf8]">02</span> · Stack
        </div>
        <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
          Languages, frameworks, and runtime tooling
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#a3a9b8]">
          Core technologies used across shipped real-time web applications, backend APIs, and database schemas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {techStackCategories.map((category, idx) => {
          const Icon = categoryIcons[idx] || Code2;
          return (
            <div
              key={category.num}
              className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#eef0f5]/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
                    <h3 className="text-[15px] font-medium text-[#eef0f5]">{category.title}</h3>
                  </div>
                  <span className="font-mono text-[12px] tabular-nums text-[#7a8296]">
                    {category.num}
                  </span>
                </div>

                <div className="space-y-4">
                  {category.groups.map((group, gIdx) => (
                    <div key={gIdx}>
                      <div className="mb-2 text-[12px] text-[#7a8296]">{group.label}</div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-[6px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-2.5 py-1 font-mono text-[12px] text-[#a3a9b8]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
