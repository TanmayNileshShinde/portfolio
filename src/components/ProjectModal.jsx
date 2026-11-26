import { useEffect } from 'react';
import { ArrowUpRight, Check, Cpu, X } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080d]/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl space-y-6 overflow-y-auto rounded-[16px] border border-[#eef0f5]/[0.12] bg-[#11141c] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[#7a8296]">
              <span className="tabular-nums text-[#38bdf8]">{project.num}</span>
              <span>·</span>
              <span>{project.badge}</span>
              <span>·</span>
              <span>{project.type}</span>
            </div>
            <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[#eef0f5]">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="ease-unslop inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#1a1e28] text-[#a3a9b8] transition-colors duration-150 hover:text-[#eef0f5]"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-[13px] font-medium text-[#7a8296]">Overview</h3>
          <p className="text-[15px] leading-relaxed text-[#a3a9b8]">{project.description}</p>
        </div>

        {project.architecture && (
          <div className="space-y-2 rounded-[10px] border border-[#eef0f5]/[0.08] border-l-2 border-l-[#38bdf8] bg-[#07080d] p-4">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#eef0f5]">
              <Cpu className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
              <span>Architecture and runtime pipeline</span>
            </div>
            <p className="font-mono text-[13px] leading-relaxed text-[#a3a9b8]">
              {project.architecture}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="text-[13px] font-medium text-[#7a8296]">Capabilities</h3>
          <ul className="space-y-2 text-[14px] text-[#a3a9b8]">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#4cc38a]" strokeWidth={1.5} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-[13px] font-medium text-[#7a8296]">Tech stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-[6px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-2.5 py-1 font-mono text-[12px] text-[#a3a9b8]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#eef0f5]/[0.08] pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="ease-unslop inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#eef0f5] px-4 text-[13px] font-medium text-[#07080d] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <span>Open live deployment</span>
              <ArrowUpRight className="h-4 w-4 text-[#07080d]" strokeWidth={1.5} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ease-unslop inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-4 text-[13px] font-medium text-[#eef0f5] transition-colors duration-150 hover:border-[#eef0f5]/[0.2]"
            >
              <GithubIcon className="h-4 w-4 text-[#a3a9b8]" />
              <span>Source repository</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
