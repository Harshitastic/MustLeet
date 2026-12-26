import React, { useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  Flame,
  Target,
  Code2,
  X,
} from 'lucide-react';
import { Difficulty, MustLeetState, PatternDef, RoadmapFilters } from '../types';
import { PATTERNS } from '../data/patterns';
import { ALL_COMPANIES, ALL_PROBLEM_IDS, PROBLEMS } from '../data/problems';
import { ActivityHeatmap } from '../components/ActivityHeatmap';
import { ProblemRow } from '../components/ProblemRow';
import { getTodayStr } from '../utils/dates';
import { computeStreaks } from '../utils/storage';

interface RoadmapViewProps {
  state: MustLeetState;
  filters: RoadmapFilters;
  onChangeFilters: (next: Partial<RoadmapFilters>) => void;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onOpenDetail: (id: number) => void;
  onToggleExpandPattern: (num: number) => void;
  onOpenTemplate: (pattern: PatternDef) => void;
  onOpenSettings: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  state,
  filters,
  onChangeFilters,
  onToggleComplete,
  onToggleBookmark,
  onOpenDetail,
  onToggleExpandPattern,
  onOpenTemplate,
  onOpenSettings,
}) => {
  const today = getTodayStr();
  const streaks = useMemo(() => computeStreaks(state.activity), [state.activity]);

  const solvedCount = useMemo(
    () => ALL_PROBLEM_IDS.filter((id) => Boolean(state.completed[id])).length,
    [state.completed]
  );
  const totalUnique = ALL_PROBLEM_IDS.length;
  const pct = totalUnique > 0 ? Math.round((solvedCount / totalUnique) * 100) : 0;

  const matchesFilter = (id: number): boolean => {
    const p = PROBLEMS[id];
    if (!p) return false;
    if (filters.difficulty !== 'All' && p.difficulty !== filters.difficulty) return false;
    if (filters.company !== 'All' && !p.companies.includes(filters.company)) return false;

    const isDone = Boolean(state.completed[id]);
    const isBm = Boolean(state.bookmarked[id]);
    const isDue = Boolean(state.revisions[id] && state.revisions[id].nextDate <= today);
    if (filters.status === 'Todo' && isDone) return false;
    if (filters.status === 'Done' && !isDone) return false;
    if (filters.status === 'Bookmarked' && !isBm) return false;
    if (filters.status === 'Due' && !isDue) return false;

    const q = filters.search.trim().toLowerCase();
    if (q) {
      const hitId = String(p.id).includes(q);
      const hitTitle = p.title.toLowerCase().includes(q);
      const hitCompany = p.companies.some((c) => c.toLowerCase().includes(q));
      if (!hitId && !hitTitle && !hitCompany) {
        const hitPat = PATTERNS.some(
          (pat) =>
            pat.problemIds.includes(id) &&
            pat.name.toLowerCase().includes(q)
        );
        if (!hitPat) return false;
      }
    }
    return true;
  };

  const filteredPatterns = useMemo(() => {
    return PATTERNS.filter((pat) => pat.problemIds.some(matchesFilter));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, state.completed, state.bookmarked, state.revisions]);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.difficulty !== 'All' ||
    filters.status !== 'All' ||
    filters.company !== 'All';

  const resetFilters = () =>
    onChangeFilters({
      search: '',
      difficulty: 'All',
      status: 'All',
      company: 'All',
    });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* One Calm Unified Liquid Glass Overview Card */}
      <section className="glass-panel flex flex-col justify-between gap-7 rounded-2xl p-7 lg:flex-row lg:items-center">
        <div className="min-w-[260px] flex-1 max-w-sm">
          <div className="flex items-baseline gap-2.5">
            <span className="text-4xl font-semibold tracking-tight text-zinc-50 tabular">
              {solvedCount}
            </span>
            <span className="text-lg text-zinc-400 tabular">/ {totalUnique} solved</span>
            <span className="ml-auto text-sm font-semibold text-orange-400 tabular">{pct}%</span>
          </div>

          <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 transition-all duration-500 shadow-[0_0_12px_rgba(249,115,22,0.45)]"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-zinc-400 tabular">
            <span className="inline-flex items-center gap-1.5">
              <Flame className={`h-4 w-4 ${streaks.current > 0 ? 'text-orange-400' : 'text-zinc-500'}`} />
              <strong className="font-medium text-zinc-100">{streaks.current}d</strong> streak
            </span>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 transition hover:text-zinc-100"
              title="Change daily goal"
            >
              <Target className="h-4 w-4 text-orange-400" />
              <strong className="font-medium text-zinc-100">
                {streaks.todayCount}/{state.dailyGoal}
              </strong>{' '}
              today
            </button>
          </div>
        </div>

        {/* Clean compact orange heatmap */}
        <div className="min-w-0 flex-1 overflow-x-auto lg:flex lg:justify-end">
          <ActivityHeatmap
            activity={state.activity}
            externalCalendar={state.leetcode?.submissionCalendar}
            weeks={22}
            compact
          />
        </div>
      </section>

      {/* Single Clean Filter Row */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChangeFilters({ search: e.target.value })}
            placeholder="Search problem, #ID, pattern, or company..."
            className="w-full rounded-xl glass-panel py-3 pl-11 pr-9 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-orange-500/55"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChangeFilters({ search: '' })}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={filters.difficulty}
            onChange={(e) => onChangeFilters({ difficulty: e.target.value as 'All' | Difficulty })}
            aria-label="Difficulty filter"
            className="rounded-xl glass-panel px-3.5 py-3 text-sm text-zinc-200 outline-none focus:border-orange-500/55"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) =>
              onChangeFilters({
                status: e.target.value as RoadmapFilters['status'],
              })
            }
            aria-label="Status filter"
            className="rounded-xl glass-panel px-3.5 py-3 text-sm text-zinc-200 outline-none focus:border-orange-500/55"
          >
            <option value="All">All Status</option>
            <option value="Todo">Todo</option>
            <option value="Done">Completed</option>
            <option value="Bookmarked">Bookmarked</option>
            <option value="Due">Due Revision</option>
          </select>

          <select
            value={filters.company}
            onChange={(e) => onChangeFilters({ company: e.target.value })}
            aria-label="Company filter"
            className="rounded-xl glass-panel px-3.5 py-3 text-sm text-zinc-200 outline-none focus:border-orange-500/55"
          >
            <option value="All">All Companies</option>
            {ALL_COMPANIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl px-3 py-3 text-sm font-medium text-orange-400 hover:text-orange-300"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Clean Pattern Accordions */}
      <section className="space-y-3">
        {filteredPatterns.map((pat) => {
          const visibleIds = pat.problemIds.filter(matchesFilter);
          const totalDone = pat.problemIds.filter((id) => Boolean(state.completed[id])).length;
          const isExpanded = hasActiveFilters || state.expandedPatterns.includes(pat.number);
          const hasTemplate = Boolean(state.patternNotes[pat.id]?.template?.trim());

          return (
            <div
              key={pat.id}
              id={`pattern-${pat.number}`}
              className="overflow-hidden rounded-2xl glass-panel"
            >
              {/* Pattern Row Header */}
              <button
                type="button"
                onClick={() => onToggleExpandPattern(pat.number)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="text-zinc-500">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </span>
                  <span className="w-7 shrink-0 font-mono text-sm text-orange-400 tabular">
                    {String(pat.number).padStart(2, '0')}
                  </span>
                  <h3 className="truncate text-[16px] font-medium text-zinc-100">{pat.name}</h3>
                </div>

                <div className="flex shrink-0 items-center gap-3.5">
                  <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-white/[0.07] sm:block">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        totalDone === 6 ? 'bg-emerald-400' : 'bg-orange-500'
                      }`}
                      style={{ width: `${(totalDone / 6) * 100}%` }}
                    />
                  </div>
                  <span
                    className={`w-9 text-right text-sm font-medium tabular ${
                      totalDone === 6 ? 'text-emerald-400' : 'text-zinc-400'
                    }`}
                  >
                    {totalDone}/6
                  </span>
                </div>
              </button>

              {/* Expanded Problem List */}
              {isExpanded && (
                <div className="border-t border-white/[0.06]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.05] bg-white/[0.015] px-5 py-3 text-sm text-zinc-400">
                    <span className="max-w-3xl">{pat.signal}</span>
                    <button
                      type="button"
                      onClick={() => onOpenTemplate(pat)}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-orange-400 transition hover:text-orange-300"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      {hasTemplate ? 'View Template ✓' : 'Write Template'}
                    </button>
                  </div>

                  <div>
                    {visibleIds.map((pid) => (
                      <ProblemRow
                        key={`${pat.id}-${pid}`}
                        problemId={pid}
                        completedDate={state.completed[pid]}
                        isBookmarked={Boolean(state.bookmarked[pid])}
                        hasNote={Boolean(state.notes[pid]?.trim())}
                        revision={state.revisions[pid]}
                        onToggleComplete={onToggleComplete}
                        onToggleBookmark={onToggleBookmark}
                        onOpenDetail={onOpenDetail}
                        onCompanyClick={(company) => onChangeFilters({ company })}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredPatterns.length === 0 && (
          <div className="rounded-2xl glass-panel py-16 text-center">
            <p className="text-sm text-zinc-400">No problems match your filters.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 rounded-xl bg-orange-600/20 px-4 py-2 text-sm font-medium text-orange-300 hover:bg-orange-600/30"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
