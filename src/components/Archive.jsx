import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Check, Search, X } from 'lucide-react';
import { archiveRecords } from '../data/portfolioData';

const categories = ['All', 'Certificate', 'Hackathon', 'Publication'];

export default function Archive() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activeModalRecord, setActiveModalRecord] = useState(null);

  useEffect(() => {
    if (!activeModalRecord) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalRecord(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalRecord]);

  const filteredRecords = archiveRecords.filter((rec) => {
    const matchesCategory =
      categoryFilter === 'All' || rec.category.toLowerCase() === categoryFilter.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      rec.title.toLowerCase().includes(q) ||
      rec.issuer.toLowerCase().includes(q) ||
      rec.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="archive" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-10 space-y-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[12px] text-[#7a8296]">
            <span className="text-[#38bdf8]">05</span> · Credentials and papers
          </div>
          <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
            Archive and milestones
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#a3a9b8]">
            Verified hackathon placements, published research, and technical certifications.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-[10px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`ease-unslop h-8 rounded-[6px] px-3 text-[13px] transition-colors duration-150 ${
                  categoryFilter === cat
                    ? 'bg-[#1a1e28] font-medium text-[#38bdf8]'
                    : 'text-[#7a8296] hover:text-[#eef0f5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#7a8296]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#11141c] pl-9 pr-3 text-[13px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#38bdf8]/50 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="divide-y divide-[#eef0f5]/[0.06] overflow-hidden rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c]">
        {filteredRecords.length === 0 ? (
          <div className="p-8 text-center font-mono text-[13px] text-[#7a8296]">
            No matching records found
          </div>
        ) : (
          filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="ease-unslop flex flex-col justify-between gap-4 p-5 transition-colors duration-150 hover:bg-[#1a1e28]/60 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="pt-0.5 font-mono text-[12px] tabular-nums text-[#7a8296]">
                  {rec.num}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-medium text-[#eef0f5]">{rec.title}</h3>
                    <span className="rounded-[4px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-2 py-0.5 font-mono text-[11px] text-[#7a8296]">
                      {rec.category}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[#7a8296]">
                    {rec.issuer} · <span className="tabular-nums">{rec.date}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#a3a9b8]">
                    {rec.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalRecord(rec)}
                className="ease-unslop inline-flex h-9 shrink-0 items-center gap-2 rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#1a1e28] px-3 text-[13px] text-[#eef0f5] transition-colors duration-150 hover:border-[#eef0f5]/[0.2]"
              >
                <Award className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
                <span>Inspect</span>
              </button>
            </div>
          ))
        )}
      </div>

      {activeModalRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080d]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveModalRecord(null)}
        >
          <div
            className="w-full max-w-lg space-y-5 rounded-[16px] border border-[#eef0f5]/[0.12] bg-[#11141c] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4">
              <div>
                <div className="font-mono text-[12px] text-[#38bdf8]">
                  {activeModalRecord.category}
                </div>
                <h3 className="mt-1 text-[18px] font-medium text-[#eef0f5]">
                  {activeModalRecord.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalRecord(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#eef0f5]/[0.08] bg-[#1a1e28] text-[#a3a9b8] hover:text-[#eef0f5]"
                aria-label="Close credential dialog"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="divide-y divide-[#eef0f5]/[0.06] text-[13px]">
              <div className="flex justify-between py-2">
                <span className="text-[#7a8296]">Issuer</span>
                <span className="text-[#eef0f5]">{activeModalRecord.issuer}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#7a8296]">Year</span>
                <span className="font-mono tabular-nums text-[#eef0f5]">
                  {activeModalRecord.date}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#7a8296]">Status</span>
                <span className="inline-flex items-center gap-1.5 text-[#4cc38a]">
                  <Check className="h-4 w-4" strokeWidth={1.5} />
                  Verified
                </span>
              </div>
            </div>

            <p className="text-[14px] leading-relaxed text-[#a3a9b8]">
              {activeModalRecord.description}
            </p>

            <div className="flex justify-end border-t border-[#eef0f5]/[0.08] pt-4">
              <a
                href={activeModalRecord.link}
                target="_blank"
                rel="noopener noreferrer"
                className="ease-unslop inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#eef0f5] px-4 text-[13px] font-medium text-[#07080d] transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Open reference</span>
                <ArrowUpRight className="h-4 w-4 text-[#07080d]" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
