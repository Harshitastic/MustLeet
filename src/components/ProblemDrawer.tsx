import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Check,
  Bookmark,
  Calendar,
  FolderPlus,
  Plus,
  RotateCcw,
  Lock,
  Sparkles,
} from 'lucide-react';
import { CustomList, RevisionEntry } from '../types';
import { PROBLEMS, getLeetCodeUrl } from '../data/problems';
import { PATTERNS, ROLE_LABELS } from '../data/patterns';
import { DifficultyBadge, RolePill } from './Badges';
import { CompanyLogo } from './CompanyLogo';
import { addDays, formatRelativeDate, getTodayStr } from '../utils/dates';

interface ProblemDrawerProps {
  problemId: number | null;
  onClose: () => void;
  completedDate?: string;
  isBookmarked: boolean;
  note: string;
  revision?: RevisionEntry;
  customLists: CustomList[];
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onSaveNote: (id: number, note: string) => void;
  onScheduleRevision: (id: number, date: string | null) => void;
  onMarkReviewed: (id: number, nextDays: number) => void;
  onToggleInList: (listId: string, problemId: number) => void;
  onCreateList: (name: string, description: string, color: string, initialProblemId?: number) => void;
}

export const ProblemDrawer: React.FC<ProblemDrawerProps> = ({
  problemId,
  onClose,
  completedDate,
  isBookmarked,
  note,
  revision,
  customLists,
  onToggleComplete,
  onToggleBookmark,
  onSaveNote,
  onScheduleRevision,
  onMarkReviewed,
  onToggleInList,
  onCreateList,
}) => {
  const [draftNote, setDraftNote] = useState(note);
  const [savedFlag, setSavedFlag] = useState(false);
  const [showNewList, setShowNewList] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    setDraftNote(note);
    setSavedFlag(false);
  }, [problemId, note]);

  useEffect(() => {
    if (problemId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [problemId, onClose]);

  if (problemId === null) return null;
  const problem = PROBLEMS[problemId];
  if (!problem) return null;

  const appearances = PATTERNS.flatMap((pat) => {
    const idx = pat.problemIds.indexOf(problemId);
    if (idx === -1) return [];
    return [{ pattern: pat, role: ROLE_LABELS[idx] }];
  });

  const today = getTodayStr();
  const isDue = revision && revision.nextDate <= today;

  const handleNoteChange = (val: string) => {
    setDraftNote(val);
    onSaveNote(problemId, val);
    setSavedFlag(true);
  };

  const handleAddList = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newListName.trim();
    if (!trimmed) return;
    onCreateList(trimmed, '', '#F97316', problemId);
    setNewListName('');
    setShowNewList(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <aside className="glass-panel-strong relative z-10 flex h-full w-full max-w-[540px] flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-7 py-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-sm text-zinc-400">
              <span className="font-mono tabular text-zinc-500">#{problem.id}</span>
              <DifficultyBadge difficulty={problem.difficulty} />
              {problem.premium && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                  <Lock className="h-3 w-3" />
                  Premium
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-xl font-semibold leading-snug text-zinc-100">
              {problem.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-zinc-200"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-7 py-6">
          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={getLeetCodeUrl(problem.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-500"
            >
              Solve on LeetCode
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onToggleComplete(problemId)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                completedDate
                  ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-white/[0.09] bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]'
              }`}
            >
              <Check className="h-4 w-4" />
              {completedDate ? 'Done' : 'Mark Done'}
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(problemId)}
              className={`inline-flex items-center justify-center rounded-xl border p-2.5 transition ${
                isBookmarked
                  ? 'border-amber-500/30 bg-amber-500/15 text-amber-300'
                  : 'border-white/[0.09] bg-white/[0.03] text-zinc-400 hover:bg-white/[0.07] hover:text-zinc-200'
              }`}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark problem'}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Patterns & Signal */}
          <div className="space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Pattern Signal
            </h3>
            {appearances.map(({ pattern, role }) => (
              <div
                key={pattern.id}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                    <span className="font-mono text-xs text-orange-400 tabular">
                      {String(pattern.number).padStart(2, '0')}
                    </span>
                    {pattern.name}
                  </div>
                  <RolePill role={role} />
                </div>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-zinc-400">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-orange-400/80" />
                  {pattern.signal}
                </p>
              </div>
            ))}
          </div>

          {/* Spaced Revision Tracker */}
          <div className="space-y-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <Calendar className="h-3.5 w-3.5 text-orange-400" />
                Spaced Revision
              </div>
              {revision && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium tabular ${
                    isDue
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-500/25'
                      : 'bg-orange-500/15 text-orange-300 border border-orange-500/25'
                  }`}
                >
                  {formatRelativeDate(revision.nextDate)}
                  {revision.count > 0 ? ` · ${revision.count}x` : ''}
                </span>
              )}
            </div>

            {isDue && (
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => onMarkReviewed(problemId, 3)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reviewed · +3d
                </button>
                <button
                  type="button"
                  onClick={() => onMarkReviewed(problemId, 7)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  Reviewed · +7d
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Tomorrow', days: 1 },
                { label: '+3 days', days: 3 },
                { label: '+4 days', days: 4 },
                { label: '+7 days', days: 7 },
                { label: '+14 days', days: 14 },
                { label: '+30 days', days: 30 },
              ].map((opt) => {
                const target = addDays(today, opt.days);
                const active = revision?.nextDate === target;
                return (
                  <button
                    key={opt.days}
                    type="button"
                    onClick={() => onScheduleRevision(problemId, target)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? 'border-orange-500/50 bg-orange-500/20 text-orange-200'
                        : 'border-white/[0.07] bg-white/[0.03] text-zinc-400 hover:border-white/[0.14] hover:text-zinc-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="date"
                value={revision?.nextDate || ''}
                onChange={(e) => onScheduleRevision(problemId, e.target.value || null)}
                className="flex-1 rounded-lg border border-white/[0.08] bg-[#0D0B09] px-3 py-1.5 text-xs text-zinc-200 outline-none focus:border-orange-500/60 tabular"
              />
              {revision && (
                <button
                  type="button"
                  onClick={() => onScheduleRevision(problemId, null)}
                  className="rounded-lg border border-white/[0.07] px-2.5 py-1.5 text-xs text-zinc-400 transition hover:bg-white/[0.06] hover:text-zinc-200"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Personal Notes */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Personal Notes
              </h3>
              <span className="text-[11px] text-zinc-500">
                {savedFlag ? 'Saved' : completedDate ? `Solved ${formatRelativeDate(completedDate)}` : 'Auto-saved'}
              </span>
            </div>
            <textarea
              value={draftNote}
              onChange={(e) => handleNoteChange(e.target.value)}
              rows={6}
              placeholder="What signal pointed to this pattern?&#10;Key invariant / edge case to remember:&#10;Time: O(...) · Space: O(...)"
              className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#0D0B09] p-3.5 text-sm leading-relaxed text-zinc-200 placeholder:text-zinc-600 outline-none transition focus:border-orange-500/60"
            />
          </div>

          {/* Custom Lists */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                <FolderPlus className="h-3.5 w-3.5" />
                Custom Lists
              </h3>
              <button
                type="button"
                onClick={() => setShowNewList((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-orange-400 hover:text-orange-300"
              >
                <Plus className="h-3.5 w-3.5" />
                New list
              </button>
            </div>

            {showNewList && (
              <form onSubmit={handleAddList} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder="List name..."
                  autoFocus
                  className="flex-1 rounded-lg border border-white/[0.09] bg-[#0D0B09] px-3 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-orange-500/60"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-orange-500"
                >
                  Add
                </button>
              </form>
            )}

            <div className="flex flex-wrap gap-2">
              {customLists.map((list) => {
                const included = list.problemIds.includes(problemId);
                return (
                  <button
                    key={list.id}
                    type="button"
                    onClick={() => onToggleInList(list.id, problemId)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      included
                        ? 'border-orange-500/40 bg-orange-500/15 text-zinc-100'
                        : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/[0.15] hover:text-zinc-200'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: list.color }}
                    />
                    {list.name}
                    {included && <Check className="h-3 w-3 text-orange-300" />}
                  </button>
                );
              })}
              {customLists.length === 0 && (
                <p className="text-xs text-zinc-500">No custom lists yet.</p>
              )}
            </div>
          </div>

          {/* Companies */}
          <div className="space-y-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Frequently Asked At
            </h3>
            <div className="flex flex-wrap gap-2">
              {problem.companies.map((company) => (
                <span
                  key={company}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-200"
                >
                  <CompanyLogo name={company} size="xs" />
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
