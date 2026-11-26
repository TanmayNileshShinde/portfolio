import { useMemo, useState } from 'react';
import { Code2, GitCommit } from 'lucide-react';
import { telemetryData } from '../data/portfolioData';

function generateContributions() {
  const weeks = 52;
  const daysPerWeek = 7;
  const grid = [];
  const today = new Date();

  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const daysAgo = (weeks - 1 - w) * 7 + (6 - d);
      const date = new Date(today);
      date.setDate(today.getDate() - daysAgo);

      const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      const isWeekend = d === 0 || d === 6;
      const seed = Math.sin(w * 13 + d * 7) * 10000;
      const rand = seed - Math.floor(seed);

      let count = 0;
      if (w > 46) {
        count = Math.floor(rand * 5) + 1;
      } else if (!isWeekend && rand > 0.42) {
        count = Math.floor(rand * 6) + 1;
      } else if (isWeekend && rand > 0.75) {
        count = Math.floor(rand * 4) + 1;
      }

      const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 6 ? 3 : 4;
      week.push({ date: dateStr, count, level });
    }
    grid.push(week);
  }
  return grid;
}

const HEATMAP_COLORS = [
  'bg-[#11141c] border-[#eef0f5]/[0.06]',
  'bg-[#132940] border-[#1d3b5c]',
  'bg-[#1b4a75] border-[#266094]',
  'bg-[#2574b5] border-[#3890d6]',
  'bg-[#38bdf8] border-[#7dd3fc]',
];

export default function Activity() {
  const [activeSubTab, setActiveSubTab] = useState('github');
  const [hoveredDay, setHoveredDay] = useState(null);

  const contributionGrid = useMemo(() => generateContributions(), []);

  return (
    <section id="activity" className="mx-auto max-w-6xl border-t border-[#eef0f5]/[0.08] px-6 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[12px] text-[#7a8296]">
            <span className="text-[#38bdf8]">04</span> · Engineering cadence
          </div>
          <h2 className="mt-2 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
            Activity and problem solving
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#a3a9b8]">
            Commit distribution and algorithmic practice across data structures and graph problems.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-[10px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-1">
          <button
            type="button"
            onClick={() => setActiveSubTab('github')}
            className={`ease-unslop inline-flex h-8 items-center gap-2 rounded-[6px] px-3 text-[13px] transition-colors duration-150 ${
              activeSubTab === 'github'
                ? 'bg-[#1a1e28] font-medium text-[#eef0f5]'
                : 'text-[#7a8296] hover:text-[#eef0f5]'
            }`}
          >
            <GitCommit className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>GitHub activity</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('leetcode')}
            className={`ease-unslop inline-flex h-8 items-center gap-2 rounded-[6px] px-3 text-[13px] transition-colors duration-150 ${
              activeSubTab === 'leetcode'
                ? 'bg-[#1a1e28] font-medium text-[#eef0f5]'
                : 'text-[#7a8296] hover:text-[#eef0f5]'
            }`}
          >
            <Code2 className="h-4 w-4 text-[#7a8296]" strokeWidth={1.5} />
            <span>LeetCode stats</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'github' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Annual commits</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {telemetryData.github.yearCommits}
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Trailing 12 months</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Active days</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#38bdf8]">
                {telemetryData.github.activeDays}
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Days with commits</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Current streak</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {telemetryData.github.currentStreak}d
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Consecutive days</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Longest streak</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {telemetryData.github.maxStreak}d
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Personal peak</div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#eef0f5]/[0.08] pb-3">
              <span className="font-mono text-[13px] text-[#a3a9b8]">
                github.com/{telemetryData.github.username}
              </span>
              <span className="font-mono text-[12px] tabular-nums text-[#7a8296]">
                {hoveredDay
                  ? `${hoveredDay.count} commits on ${hoveredDay.date}`
                  : 'Select or hover a day cell'}
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="min-w-[720px] space-y-2">
                <div className="flex justify-between pl-9 pr-1 font-mono text-[12px] text-[#7a8296]">
                  {telemetryData.github.months.map((m, idx) => (
                    <span key={idx}>{m}</span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <div className="flex shrink-0 select-none flex-col justify-between py-0.5 font-mono text-[11px] text-[#7a8296]">
                    <span>Sun</span>
                    <span>Wed</span>
                    <span>Sat</span>
                  </div>

                  <div className="flex flex-1 gap-1">
                    {contributionGrid.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-1 flex-col gap-1">
                        {week.map((day, dIdx) => (
                          <div
                            key={dIdx}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`aspect-square w-full cursor-pointer rounded-[2px] border transition-colors duration-150 ${HEATMAP_COLORS[day.level]}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 font-mono text-[12px] text-[#7a8296]">
                  <span>Less</span>
                  {HEATMAP_COLORS.map((cls, i) => (
                    <span key={i} className={`h-3 w-3 rounded-[2px] border ${cls}`} />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 md:col-span-4">
            <div>
              <div className="text-[13px] text-[#7a8296]">Problems solved</div>
              <div className="mt-2 font-mono text-[32px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {telemetryData.leetcode.totalSolved}
                <span className="ml-2 text-[14px] text-[#7a8296]">
                  / {telemetryData.leetcode.totalQuestions}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#eef0f5]/[0.08] pt-4 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Acceptance rate</span>
                <span className="font-mono tabular-nums text-[#eef0f5]">
                  {telemetryData.leetcode.acceptanceRate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Percentile</span>
                <span className="font-mono tabular-nums text-[#38bdf8]">
                  {telemetryData.leetcode.ranking}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Active streak</span>
                <span className="font-mono tabular-nums text-[#eef0f5]">
                  {telemetryData.leetcode.streak}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 md:col-span-8">
            <div className="text-[14px] font-medium text-[#eef0f5]">Difficulty breakdown</div>

            <div className="my-6 space-y-5">
              {[
                {
                  label: 'Easy',
                  count: telemetryData.leetcode.easy,
                  total: telemetryData.leetcode.easyTotal,
                  color: 'bg-[#4cc38a]',
                },
                {
                  label: 'Medium',
                  count: telemetryData.leetcode.medium,
                  total: telemetryData.leetcode.mediumTotal,
                  color: 'bg-[#d99b43]',
                },
                {
                  label: 'Hard',
                  count: telemetryData.leetcode.hard,
                  total: telemetryData.leetcode.hardTotal,
                  color: 'bg-[#e5484d]',
                },
              ].map((row) => (
                <div key={row.label} className="space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#a3a9b8]">{row.label}</span>
                    <span className="font-mono tabular-nums text-[#eef0f5]">
                      {row.count}{' '}
                      <span className="text-[#7a8296]">/ {row.total}</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-[4px] bg-[#07080d]">
                    <div
                      className={`h-full ${row.color}`}
                      style={{ width: `${(row.count / row.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#eef0f5]/[0.08] pt-4 font-mono text-[12px] text-[#7a8296]">
              <span>Milestones:</span>
              {telemetryData.leetcode.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-[6px] border border-[#eef0f5]/[0.08] bg-[#07080d] px-2.5 py-1 text-[#a3a9b8]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
