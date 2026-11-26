import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Info } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsList, projectCategories } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

function ProjectCard({ project, onOpenModal }) {
  return (
    <article className="ease-unslop flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 transition-colors duration-150 hover:border-[#eef0f5]/[0.16]">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2 text-[12px]">
          <div className="flex items-center gap-2 font-mono">
            <span className="tabular-nums text-[#38bdf8]">{project.num}</span>
            <span className="text-[#7a8296]">·</span>
            <span className="text-[#7a8296]">{project.type}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[#7a8296]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.live ? 'bg-[#4cc38a]' : 'bg-[#7a8296]'
              }`}
            />
            <span>{project.live ? 'Live' : project.badge}</span>
          </span>
        </div>

        <h3 className="text-[20px] font-medium tracking-[-0.01em] text-[#eef0f5]">
          {project.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#a3a9b8]">{project.description}</p>

        {project.features && (
          <ul className="mt-5 space-y-2 border-t border-[#eef0f5]/[0.08] pt-4 text-[13px] text-[#a3a9b8]">
            {project.features.slice(0, 3).map((feature, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6">
        <div className="mb-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-[6px] border border-[#eef0f5]/[0.06] bg-[#07080d] px-2.5 py-1 font-mono text-[12px] text-[#7a8296]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eef0f5]/[0.08] pt-4">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="ease-unslop inline-flex h-9 items-center gap-2 text-[13px] font-medium text-[#a3a9b8] transition-colors duration-150 hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38bdf8]"
          >
            <Info className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>Architecture spec</span>
          </button>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ease-unslop inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#1a1e28] px-3 text-[13px] text-[#eef0f5] transition-colors duration-150 hover:border-[#eef0f5]/[0.2]"
              >
                <GithubIcon className="h-4 w-4 text-[#a3a9b8]" />
                <span>Code</span>
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="ease-unslop inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[#eef0f5] px-3.5 text-[13px] font-medium text-[#07080d] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Live demo</span>
                <ArrowUpRight className="h-4 w-4 text-[#07080d]" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsList
      : projectsList.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-[12px] text-[#7a8296]">
            <FolderGit2 className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>
              <span className="text-[#38bdf8]">03</span> · Shipped systems
            </span>
          </div>
          <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
            Selected engineering work
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#a3a9b8]">
            Production systems, telemetry interfaces, and interactive platforms built end to end.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 rounded-[10px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-1">
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`ease-unslop h-8 rounded-[6px] px-3 text-[13px] transition-colors duration-150 ${
                  active
                    ? 'bg-[#1a1e28] font-medium text-[#38bdf8] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                    : 'text-[#7a8296] hover:text-[#eef0f5]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenModal={setActiveModalProject}
          />
        ))}
      </div>

      {activeModalProject && (
        <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />
      )}
    </section>
  );
}
