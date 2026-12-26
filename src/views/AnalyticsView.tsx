import React, { useMemo, useState } from 'react';
import { Flame, CheckCircle2, Calendar, Award, Building2, RefreshCw, ExternalLink } from 'lucide-react';
import { MustLeetState } from '../types';
import { ALL_COMPANIES, ALL_PROBLEM_IDS, PROBLEMS, getLeetCodeUrl } from '../data/problems';
import { PATTERNS } from '../data/patterns';
import { ActivityHeatmap } from '../components/ActivityHeatmap';
import { CompanyLogo } from '../components/CompanyLogo';
import { computeStreaks } from '../utils/storage';
import { formatShortDate } from '../utils/dates';

interface AnalyticsViewProps {
  state: MustLeetState;
  onJumpToPattern: (patternNumber: number) => void;
  onJumpToCompany: (company: string) => void;
  onOpenLeetCodeSync: () => void;
  onOpenProblem: (id: number) => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  state,
  onJumpToPattern,
  onJumpToCompany,
  onOpenLeetCodeSync,
  onOpenProblem,
}) => {
  const [sortBy, setSortBy] = useState<'roadmap' | 'lowest' | 'highest'>('roadmap');

  const streaks = useMemo(() => computeStreaks(state.activity), [state.activity]);

  const diffStats = useMemo(() => {
    const res = {
      Easy: { done: 0, total: 0 },
      Medium: { done: 0, total: 0 },
      Hard: { done: 0, total: 0 },
    };
    ALL_PROBLEM_IDS.forEach((id) => {
      const p = PROBLEMS[id];
      res[p.difficulty].total++;
      if (state.completed[id]) res[p.difficulty].done++;
    });
    return res;
  }, [state.completed]);

  const totalSolved = diffStats.Easy.done + diffStats.Medium.done + diffStats.Hard.done;
  const totalProblems = ALL_PROBLEM_IDS.length;
  const overallPct = totalProblems > 0 ? Math.round((totalSolved / totalProblems) * 100) : 0;

  const totalRevisionsCompleted = useMemo(
    () => Object.values(state.revisions).reduce((acc, r) => acc + r.count, 0),
    [state.revisions]
  );

  const masteredPatterns = useMemo(
    () =>
      PATTERNS.filter((pat) => pat.problemIds.every((id) => Boolean(state.completed[id]))).length,
    [state.completed]
  );

  const patternRows = useMemo(() => {
    const rows = PATTERNS.map((pat) => {
      const done = pat.problemIds.filter((id) => Boolean(state.completed[id])).length;
      return { pat, done, total: pat.problemIds.length, pct: (done / pat.problemIds.length) * 100 };
    });
    if (sortBy === 'lowest') return [...rows].sort((a, b) => a.done - b.done || a.pat.number - b.pat.number);
    if (sortBy === 'highest') return [...rows].sort((a, b) => b.done - a.done || a.pat.number - b.pat.number);
    return rows;
  }, [state.completed, sortBy]);

  const topCompanies = useMemo(() => {
    return ALL_COMPANIES.slice(0, 10).map((c) => {
      const ids = ALL_PROBLEM_IDS.filter((id) => PROBLEMS[id].companies.includes(c.name));
      const done = ids.filter((id) => Boolean(state.completed[id])).length;
      return { name: c.name, done, total: ids.length, pct: ids.length ? Math.round((done / ids.length) * 100) : 0 };
    });
  }, [state.completed]);

  // SVG donut geometry
  const radius = 68;
  const circ = 2 * Math.PI * radius;
  const easyArc = totalProblems > 0 ? (diffStats.Easy.done / totalProblems) * circ : 0;
  const medArc = totalProblems > 0 ? (diffStats.Medium.done / totalProblems) * circ : 0;
  const hardArc = totalProblems > 0 ? (diffStats.Hard.done / totalProblems) * circ : 0;

  return (
    <div className="space-y-7 animate-fade-in">
      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Problems Solved',
            value: `${totalSolved}/${totalProblems}`,
            sub: `${overallPct}% of roadmap`,
            icon: <CheckCircle2 className="h-5 w-5 text-emerald-400" />,
          },
          {
            label: 'Current / Best Streak',
            value: `${streaks.current}d / ${streaks.longest}d`,
            sub: `Daily goal: ${state.dailyGoal}`,
            icon: <Flame className="h-5 w-5 text-orange-400" />,
          },
          {
            label: 'Patterns Completed',
            value: `${masteredPatterns}/30`,
            sub: 'All 6 problems done',
            icon: <Award className="h-5 w-5 text-orange-400" />,
          },
          {
            label: 'Revisions Logged',
            value: String(totalRevisionsCompleted),
            sub: `${Object.keys(state.revisions).length} scheduled`,
            icon: <Calendar className="h-5 w-5 text-sky-400" />,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl glass-panel p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {kpi.label}
              </span>
              {kpi.icon}
            </div>
            <div className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 tabular">
              {kpi.value}
            </div>
            <div className="mt-1.5 text-sm text-zinc-500">{kpi.sub}</div>
          </div>
        ))}
      </section>

      {/* Difficulty Breakdown + Full Heatmap */}
      <section className="grid gap-5 lg:grid-cols-[400px_1fr]">
        <div className="rounded-2xl glass-panel p-7">
          <h2 className="text-base font-semibold text-zinc-100">Difficulty Breakdown</h2>
          <p className="mt-0.5 text-sm text-zinc-500">Solved vs total unique problems</p>

          <div className="mt-7 flex items-center justify-center">
            <div className="relative h-[180px] w-[180px]">
              <svg viewBox="0 0 180 180" className="-rotate-90 h-full w-full">
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="14"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="14"
                  strokeDasharray={`${easyArc} ${circ}`}
                  strokeDashoffset={0}
                  strokeLinecap="butt"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="14"
                  strokeDasharray={`${medArc} ${circ}`}
                  strokeDashoffset={-easyArc}
                  strokeLinecap="butt"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#F87171"
                  strokeWidth="14"
                  strokeDasharray={`${hardArc} ${circ}`}
                  strokeDashoffset={-(easyArc + medArc)}
                  strokeLinecap="butt"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-semibold text-zinc-50 tabular">{overallPct}%</span>
                <span className="text-xs text-zinc-500">complete</span>
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            {(
              [
                { label: 'Easy', color: 'bg-emerald-400', text: 'text-emerald-400', data: diffStats.Easy },
                { label: 'Medium', color: 'bg-amber-300', text: 'text-amber-300', data: diffStats.Medium },
                { label: 'Hard', color: 'bg-rose-400', text: 'text-rose-400', data: diffStats.Hard },
              ] as const
            ).map((row) => {
              const p = row.data.total ? Math.round((row.data.done / row.data.total) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className={`font-medium ${row.text}`}>{row.label}</span>
                    <span className="text-zinc-400 tabular">
                      {row.data.done} / {row.data.total} ({p}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className={`h-full rounded-full ${row.color} transition-all duration-300`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Heatmap + Company OA Readiness */}
        <div className="flex min-w-0 flex-col gap-5">
          <div className="min-w-0 rounded-2xl glass-panel p-7">
            <h2 className="text-base font-semibold text-zinc-100">Activity Heatmap</h2>
            <p className="mb-4 mt-0.5 text-sm text-zinc-500">
              Orange intensity shows daily solves, revisions, and synced LeetCode submissions
            </p>
            <ActivityHeatmap
              activity={state.activity}
              externalCalendar={state.leetcode?.submissionCalendar}
              weeks={28}
            />
          </div>

          <div className="flex-1 rounded-2xl glass-panel p-7">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-orange-400" />
                <h2 className="text-base font-semibold text-zinc-100">Top Company OA Readiness</h2>
              </div>
              <span className="text-xs text-zinc-500">Click to inspect</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {topCompanies.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => onJumpToCompany(c.name)}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-left transition hover:border-orange-500/35 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                      <CompanyLogo name={c.name} size="sm" />
                      {c.name}
                    </span>
                    <span className="text-xs text-zinc-400 tabular">
                      {c.done}/{c.total} ({c.pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full bg-orange-500 transition-all duration-300"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Synced LeetCode Profile & Submissions */}
      <section className="rounded-2xl glass-panel p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-100">
              {state.leetcode ? `LeetCode Sync · @${state.leetcode.username}` : 'Connect Your LeetCode Account'}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-500">
              {state.leetcode
                ? `${state.leetcode.solvedProblem} total solved (${state.leetcode.easySolved}E · ${state.leetcode.mediumSolved}M · ${state.leetcode.hardSolved}H) via alfa-leetcode-api`
                : 'Fetch your solved counts, submission calendar, and recent accepted submissions directly from LeetCode.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLeetCodeSync}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-500"
          >
            <RefreshCw className="h-4 w-4" />
            {state.leetcode ? 'Sync Now' : 'Connect LeetCode'}
          </button>
        </div>

        {state.leetcode && state.leetcode.recentSubmissions.length > 0 && (
          <div className="mt-5 grid gap-2.5 md:grid-cols-2">
            {state.leetcode.recentSubmissions.slice(0, 8).map((sub, i) => (
              <div
                key={`${sub.titleSlug}-${sub.timestamp}-${i}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={getLeetCodeUrl(sub.titleSlug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate font-medium text-zinc-200 hover:text-orange-300"
                    >
                      {sub.title}
                    </a>
                    <ExternalLink className="h-3 w-3 shrink-0 text-zinc-600" />
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {formatShortDate(sub.date)}
                    {sub.lang ? ` · ${sub.lang}` : ''}
                  </div>
                </div>
                {sub.matchedProblemId !== undefined ? (
                  <button
                    type="button"
                    onClick={() => onOpenProblem(sub.matchedProblemId!)}
                    className="shrink-0 rounded-lg border border-orange-500/30 bg-orange-500/15 px-2.5 py-1 text-xs font-medium text-orange-300 hover:bg-orange-500/25 tabular"
                  >
                    #{sub.matchedProblemId}
                  </button>
                ) : (
                  <span className="shrink-0 rounded-full bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 text-xs text-emerald-300">
                    AC
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pattern-wise Analytics */}
      <section className="rounded-2xl glass-panel p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-zinc-100">Pattern-Wise Progress</h2>
            <p className="mt-0.5 text-sm text-zinc-500">
              Identify weak spots and jump straight into any pattern
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0C0A09] p-1">
            {(
              [
                { id: 'roadmap', label: 'Order' },
                { id: 'lowest', label: 'Weakest' },
                { id: 'highest', label: 'Strongest' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSortBy(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  sortBy === opt.id
                    ? 'bg-white/[0.1] text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {patternRows.map(({ pat, done, total, pct }) => (
            <button
              key={pat.id}
              type="button"
              onClick={() => onJumpToPattern(pat.number)}
              className="group flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-left transition hover:border-orange-500/35 hover:bg-white/[0.04]"
            >
              <span className="w-7 shrink-0 font-mono text-xs text-orange-400 tabular">
                {String(pat.number).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-medium text-zinc-200 group-hover:text-orange-200">
                    {pat.name}
                  </span>
                  <span
                    className={`shrink-0 text-xs tabular ${
                      done === total ? 'text-emerald-400 font-semibold' : 'text-zinc-400'
                    }`}
                  >
                    {done}/{total}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      done === total ? 'bg-emerald-400' : 'bg-orange-500/90'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
