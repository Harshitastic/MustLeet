import React, { useMemo } from 'react';
import {
  Calendar,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Sparkles,
} from 'lucide-react';
import { MustLeetState } from '../types';
import { PROBLEMS, getLeetCodeUrl } from '../data/problems';
import { PATTERNS } from '../data/patterns';
import { DifficultyBadge } from '../components/Badges';
import { addDays, diffDays, formatRelativeDate, formatShortDate, getTodayStr } from '../utils/dates';

interface RevisionViewProps {
  state: MustLeetState;
  onScheduleRevision: (id: number, date: string | null) => void;
  onMarkReviewed: (id: number, nextDays: number) => void;
  onOpenDetail: (id: number) => void;
}

export const RevisionView: React.FC<RevisionViewProps> = ({
  state,
  onScheduleRevision,
  onMarkReviewed,
  onOpenDetail,
}) => {
  const today = getTodayStr();

  const buckets = useMemo(() => {
    const overdue: number[] = [];
    const dueToday: number[] = [];
    const upcoming7: number[] = [];
    const later: number[] = [];

    Object.entries(state.revisions).forEach(([idStr, entry]) => {
      const id = Number(idStr);
      if (!PROBLEMS[id]) return;
      const diff = diffDays(today, entry.nextDate);
      if (diff < 0) overdue.push(id);
      else if (diff === 0) dueToday.push(id);
      else if (diff <= 7) upcoming7.push(id);
      else later.push(id);
    });

    const sortByDate = (a: number, b: number) =>
      state.revisions[a].nextDate.localeCompare(state.revisions[b].nextDate);

    return {
      overdue: overdue.sort(sortByDate),
      dueToday: dueToday.sort(sortByDate),
      upcoming7: upcoming7.sort(sortByDate),
      later: later.sort(sortByDate),
    };
  }, [state.revisions, today]);

  const unscheduledCandidates = useMemo(() => {
    const ids = new Set<number>();
    Object.keys(state.completed).forEach((k) => ids.add(Number(k)));
    Object.entries(state.bookmarked).forEach(([k, v]) => {
      if (v) ids.add(Number(k));
    });
    return Array.from(ids)
      .filter((id) => !state.revisions[id] && PROBLEMS[id])
      .slice(0, 12);
  }, [state.completed, state.bookmarked, state.revisions]);

  const totalScheduled =
    buckets.overdue.length +
    buckets.dueToday.length +
    buckets.upcoming7.length +
    buckets.later.length;

  const renderBucket = (
    title: string,
    ids: number[],
    accent: 'rose' | 'violet' | 'sky' | 'zinc',
    icon: React.ReactNode,
    isActionable = false
  ) => {
    if (ids.length === 0) return null;
    const dotColors = {
      rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      violet: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
      sky: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
      zinc: 'text-zinc-400 bg-white/[0.04] border-white/[0.08]',
    };

    return (
      <section className="overflow-hidden rounded-2xl glass-panel">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${dotColors[accent]}`}>
              {icon}
            </span>
            <h3 className="text-sm font-medium text-zinc-100">{title}</h3>
          </div>
          <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-zinc-400 tabular">
            {ids.length}
          </span>
        </div>

        <div className="divide-y divide-white/[0.045]">
          {ids.map((id) => {
            const p = PROBLEMS[id];
            const rev = state.revisions[id];
            const pat = PATTERNS.find((x) => x.problemIds.includes(id));
            return (
              <div
                key={id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="w-10 shrink-0 font-mono text-[11px] text-zinc-500 tabular">
                    #{p.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <a
                        href={getLeetCodeUrl(p.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate text-sm font-medium text-zinc-100 hover:text-orange-300"
                      >
                        {p.title}
                      </a>
                      <a
                        href={getLeetCodeUrl(p.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-orange-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                      {pat && <span>{pat.name}</span>}
                      <span>·</span>
                      <span className="tabular">
                        {formatRelativeDate(rev.nextDate)} ({formatShortDate(rev.nextDate)})
                      </span>
                      {rev.count > 0 && (
                        <>
                          <span>·</span>
                          <span className="text-orange-400/90 tabular">Reviewed {rev.count}×</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <DifficultyBadge difficulty={p.difficulty} />
                  {isActionable ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onMarkReviewed(id, 3)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                      >
                        <RotateCcw className="h-3 w-3" />
                        +3d
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkReviewed(id, 7)}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-orange-500/35 hover:text-orange-200"
                      >
                        +7d
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkReviewed(id, 14)}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-orange-500/35 hover:text-orange-200"
                      >
                        +14d
                      </button>
                    </>
                  ) : (
                    <input
                      type="date"
                      value={rev.nextDate}
                      onChange={(e) => onScheduleRevision(id, e.target.value || null)}
                      className="rounded-lg border border-white/[0.08] bg-[#0C0A09] px-2.5 py-1 text-[11px] text-zinc-300 outline-none focus:border-orange-500/50 tabular"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenDetail(id)}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-[11px] text-zinc-400 hover:text-zinc-200"
                  >
                    Notes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header Summary */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-panel p-7">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
            Revision Tracker
          </h1>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-zinc-400">
            <Sparkles className="h-4 w-4 text-orange-400" />
            Revisit stuck patterns after 3–4 days. Spacing builds lasting pattern recall.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3.5 text-center">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-3">
            <div className="text-2xl font-semibold text-rose-400 tabular">
              {buckets.overdue.length}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Overdue</div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-3">
            <div className="text-2xl font-semibold text-orange-300 tabular">
              {buckets.dueToday.length}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Today</div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-3">
            <div className="text-2xl font-semibold text-sky-300 tabular">
              {buckets.upcoming7.length}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Next 7d</div>
          </div>
        </div>
      </section>

      {/* Queues */}
      <div className="space-y-4">
        {renderBucket(
          'Overdue',
          buckets.overdue,
          'rose',
          <AlertCircle className="h-3.5 w-3.5" />,
          true
        )}
        {renderBucket(
          'Due Today',
          buckets.dueToday,
          'violet',
          <CheckCircle2 className="h-3.5 w-3.5" />,
          true
        )}
        {renderBucket(
          'Upcoming (Next 7 Days)',
          buckets.upcoming7,
          'sky',
          <Clock className="h-3.5 w-3.5" />,
          false
        )}
        {renderBucket(
          'Scheduled Later',
          buckets.later,
          'zinc',
          <Calendar className="h-3.5 w-3.5" />,
          false
        )}
      </div>

      {/* Empty state */}
      {totalScheduled === 0 && (
        <div className="rounded-2xl glass-panel px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-300">
            <Calendar className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-sm font-medium text-zinc-100">
            No revisions scheduled yet
          </h3>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-zinc-500">
            Click the calendar icon on any problem in the Roadmap to schedule it 3–4 days out, or pick one below.
          </p>
        </div>
      )}

      {/* Quick schedule from solved / bookmarked */}
      {unscheduledCandidates.length > 0 && (
        <section className="rounded-2xl glass-panel p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-100">
              Quick-Schedule Solved & Saved Problems
            </h3>
            <span className="text-[11px] text-zinc-500">Adds +3 day spacing</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {unscheduledCandidates.map((id) => {
              const p = PROBLEMS[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onScheduleRevision(id, addDays(today, 3))}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-left transition hover:border-orange-500/30 hover:bg-orange-500/[0.06]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-zinc-200">
                      <span className="mr-1.5 font-mono text-zinc-500 tabular">#{p.id}</span>
                      {p.title}
                    </div>
                  </div>
                  <Plus className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
