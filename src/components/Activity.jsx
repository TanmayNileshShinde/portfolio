import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, GitCommit } from 'lucide-react';
import { telemetryData } from '../data/portfolioData';
import { githubSnapshot } from '../data/githubSnapshot';

const HEATMAP_COLORS = [
  'bg-[#11141c] border-[#eef0f5]/[0.06]',
  'bg-[#132940] border-[#1d3b5c]',
  'bg-[#1b4a75] border-[#266094]',
  'bg-[#2574b5] border-[#3890d6]',
  'bg-[#38bdf8] border-[#7dd3fc]',
];

function computeStreaks(days) {
  let activeDays = 0;
  let maxStreak = 0;
  let run = 0;

  for (const d of days) {
    if (d.count > 0) {
      activeDays += 1;
      run += 1;
      if (run > maxStreak) maxStreak = run;
    } else {
      run = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return { activeDays, currentStreak, maxStreak };
}

function buildWeeksFromContributions(contributions) {
  if (!Array.isArray(contributions) || contributions.length === 0) return null;

  const firstDay = new Date(`${contributions[0].date}T00:00:00`).getDay();
  const padded = [];
  for (let i = 0; i < firstDay; i += 1) {
    padded.push({ date: '', count: 0, level: 0 });
  }
  for (const entry of contributions) {
    padded.push({ date: entry.date, count: entry.count, level: entry.level });
  }

  const weeks = [];
  const months = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    weeks.push(slice);
    const valid = slice.find((d) => d.date);
    if (valid) {
      const m = new Date(`${valid.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short' });
      if (months[months.length - 1] !== m) months.push(m);
    }
  }

  return { weeks, months };
}

function formatHoverDate(iso) {
  if (!iso) return '';
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Activity() {
  const [activeSubTab, setActiveSubTab] = useState('github');
  const [hoveredDay, setHoveredDay] = useState(null);
  const [githubData, setGithubData] = useState(githubSnapshot);
  const [leetcodeData, setLeetcodeData] = useState(telemetryData.leetcode);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [isLeetcodeSynced, setIsLeetcodeSynced] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function hydrateLiveStats() {
      try {
        const ghRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${telemetryData.github.username}?y=last`,
          { signal: controller.signal }
        );
        if (ghRes.ok) {
          const ghJson = await ghRes.json();
          const built = buildWeeksFromContributions(ghJson.contributions);
          if (built) {
            const { activeDays, currentStreak, maxStreak } = computeStreaks(ghJson.contributions);
            const total =
              typeof ghJson.total?.lastYear === 'number'
                ? ghJson.total.lastYear
                : ghJson.contributions.reduce((acc, d) => acc + d.count, 0);
            setGithubData({
              username: telemetryData.github.username,
              yearCommits: total,
              activeDays,
              currentStreak,
              maxStreak,
              months: built.months,
              weeks: built.weeks,
            });
            setIsLiveSynced(true);
          }
        }
      } catch {
        // Keep verified bundled snapshot silently if offline
      }

      try {
        const lcRes = await fetch(
          `https://leetcode-api-faisalshohag.vercel.app/${telemetryData.leetcode.username}`,
          { signal: controller.signal }
        );
        if (lcRes.ok) {
          const lcJson = await lcRes.json();
          if (typeof lcJson.totalSolved === 'number') {
            const acAll = lcJson.matchedUserStats?.acSubmissionNum?.find((x) => x.difficulty === 'All')?.submissions;
            const totAll = lcJson.matchedUserStats?.totalSubmissionNum?.find((x) => x.difficulty === 'All')?.submissions;
            const acceptance = acAll && totAll ? `${((acAll / totAll) * 100).toFixed(1)}%` : telemetryData.leetcode.acceptanceRate;
            setLeetcodeData((prev) => ({
              ...prev,
              totalSolved: lcJson.totalSolved,
              totalQuestions: lcJson.totalQuestions || prev.totalQuestions,
              easy: lcJson.easySolved ?? prev.easy,
              easyTotal: lcJson.totalEasy ?? prev.easyTotal,
              medium: lcJson.mediumSolved ?? prev.medium,
              mediumTotal: lcJson.totalMedium ?? prev.mediumTotal,
              hard: lcJson.hardSolved ?? prev.hard,
              hardTotal: lcJson.totalHard ?? prev.hardTotal,
              acceptanceRate: acceptance,
              ranking: lcJson.ranking ? `#${Number(lcJson.ranking).toLocaleString('en-US')}` : prev.ranking,
              contributionPoint:
                typeof lcJson.contributionPoint === 'number'
                  ? lcJson.contributionPoint
                  : prev.contributionPoint,
            }));
            setIsLeetcodeSynced(true);
          }
        }
      } catch {
        // Keep verified LeetCode fallback silently if API unavailable
      }
    }

    hydrateLiveStats();
    return () => controller.abort();
  }, []);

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
            Live commit history from GitHub and algorithmic problem metrics from LeetCode.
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
              <div className="text-[13px] text-[#7a8296]">Annual contributions</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {githubData.yearCommits}
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Trailing 12 months</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Active days</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#38bdf8]">
                {githubData.activeDays}
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Days with activity</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Current streak</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {githubData.currentStreak}d
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">Consecutive days</div>
            </div>

            <div className="rounded-[12px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-5">
              <div className="text-[13px] text-[#7a8296]">Longest streak</div>
              <div className="mt-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {githubData.maxStreak}d
              </div>
              <div className="mt-2 text-[12px] text-[#7a8296]">12-month peak</div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#eef0f5]/[0.08] pb-3">
              <a
                href={`https://github.com/${githubData.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ease-unslop inline-flex items-center gap-1.5 font-mono text-[13px] text-[#a3a9b8] transition-colors duration-150 hover:text-[#38bdf8]"
              >
                <span>github.com/{githubData.username}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7a8296]" strokeWidth={1.5} />
              </a>

              <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#7a8296]">
                <span>
                  {hoveredDay && hoveredDay.date
                    ? `${hoveredDay.count} contributions on ${formatHoverDate(hoveredDay.date)}`
                    : isLiveSynced
                      ? 'Synced live from GitHub'
                      : 'Verified snapshot'}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="min-w-[720px] space-y-2">
                <div className="flex justify-between pl-9 pr-1 font-mono text-[12px] text-[#7a8296]">
                  {githubData.months.map((m, idx) => (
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
                    {githubData.weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-1 flex-col gap-1">
                        {week.map((day, dIdx) =>
                          day.date ? (
                            <div
                              key={day.date}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              className={`aspect-square w-full cursor-pointer rounded-[2px] border transition-colors duration-150 ${HEATMAP_COLORS[day.level]}`}
                            />
                          ) : (
                            <div key={`pad-${wIdx}-${dIdx}`} className="aspect-square w-full" />
                          )
                        )}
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
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#7a8296]">Problems solved</span>
                <a
                  href={`https://leetcode.com/u/${leetcodeData.username}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12px] text-[#38bdf8] hover:underline"
                >
                  @{leetcodeData.username}
                </a>
              </div>
              <div className="mt-2 font-mono text-[32px] font-medium leading-none tabular-nums text-[#eef0f5]">
                {leetcodeData.totalSolved}
                <span className="ml-2 text-[14px] text-[#7a8296]">
                  / {leetcodeData.totalQuestions}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#eef0f5]/[0.08] pt-4 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Acceptance rate</span>
                <span className="font-mono tabular-nums text-[#eef0f5]">
                  {leetcodeData.acceptanceRate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Global rank</span>
                <span className="font-mono tabular-nums text-[#38bdf8]">
                  {leetcodeData.ranking}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7a8296]">Contribution points</span>
                <span className="font-mono tabular-nums text-[#eef0f5]">
                  {leetcodeData.contributionPoint}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[14px] border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 md:col-span-8">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-[#eef0f5]">Difficulty breakdown</span>
              <span className="font-mono text-[12px] text-[#7a8296]">
                {isLeetcodeSynced ? 'Synced live from LeetCode' : 'Verified profile snapshot'}
              </span>
            </div>

            <div className="my-6 space-y-5">
              {[
                {
                  label: 'Easy',
                  count: leetcodeData.easy,
                  total: leetcodeData.easyTotal,
                  color: 'bg-[#4cc38a]',
                },
                {
                  label: 'Medium',
                  count: leetcodeData.medium,
                  total: leetcodeData.mediumTotal,
                  color: 'bg-[#d99b43]',
                },
                {
                  label: 'Hard',
                  count: leetcodeData.hard,
                  total: leetcodeData.hardTotal,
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
                      style={{
                        width:
                          row.count > 0
                            ? `${Math.max(1.5, (row.count / row.total) * 100)}%`
                            : '0%',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eef0f5]/[0.08] pt-4 font-mono text-[12px] text-[#7a8296]">
              <span>leetcode.com/u/{leetcodeData.username}</span>
              <a
                href={`https://leetcode.com/u/${leetcodeData.username}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="ease-unslop inline-flex items-center gap-1 text-[#38bdf8] transition-colors duration-150 hover:text-[#eef0f5]"
              >
                <span>View profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
