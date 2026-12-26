import React from 'react';
import {
  Check,
  ExternalLink,
  Bookmark,
  MessageSquareText,
  Calendar,
  Lock,
  Trash2,
} from 'lucide-react';
import { RevisionEntry } from '../types';
import { PROBLEMS, getLeetCodeUrl } from '../data/problems';
import { DifficultyBadge } from './Badges';
import { CompanyLogo } from './CompanyLogo';
import { formatRelativeDate, getTodayStr } from '../utils/dates';

interface ProblemRowProps {
  problemId: number;
  patternLabel?: string;
  completedDate?: string;
  isBookmarked: boolean;
  hasNote: boolean;
  revision?: RevisionEntry;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onOpenDetail: (id: number) => void;
  onRemoveFromList?: (id: number) => void;
  onCompanyClick?: (company: string) => void;
}

export const ProblemRow: React.FC<ProblemRowProps> = ({
  problemId,
  patternLabel,
  completedDate,
  isBookmarked,
  hasNote,
  revision,
  onToggleComplete,
  onToggleBookmark,
  onOpenDetail,
  onRemoveFromList,
  onCompanyClick,
}) => {
  const problem = PROBLEMS[problemId];
  if (!problem) return null;

  const today = getTodayStr();
  const isDue = revision && revision.nextDate <= today;
  const isDone = Boolean(completedDate);
  const topCompany = problem.companies[0];

  return (
    <div
      className={`group flex items-center gap-4 border-b border-white/[0.05] px-5 py-4 transition last:border-b-0 hover:bg-white/[0.025] ${
        isDone ? 'opacity-65' : ''
      }`}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggleComplete(problemId)}
        aria-label={isDone ? 'Mark as incomplete' : 'Mark as completed'}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
          isDone
            ? 'border-emerald-400/75 bg-emerald-500/20 text-emerald-300'
            : 'border-white/[0.18] bg-transparent text-transparent hover:border-orange-400/80'
        }`}
      >
        <Check className="h-4 w-4" strokeWidth={2.5} />
      </button>

      {/* #ID + Title (direct LeetCode link) */}
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <span className="w-11 shrink-0 font-mono text-[13px] text-zinc-500 tabular">
          {problem.id}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <a
              href={getLeetCodeUrl(problem.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className={`truncate text-[15px] font-medium transition hover:text-orange-300 ${
                isDone ? 'text-zinc-400 line-through decoration-white/25' : 'text-zinc-100'
              }`}
            >
              {problem.title}
            </a>
            {problem.premium && (
              <span title="LeetCode Premium">
                <Lock className="h-3.5 w-3.5 shrink-0 text-amber-400/70" />
              </span>
            )}
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-500 opacity-0 transition group-hover:opacity-100" />
          </div>
          {patternLabel && (
            <div className="mt-0.5 text-xs text-zinc-500">{patternLabel}</div>
          )}
        </div>
      </div>

      {/* Scheduled revision pill (only visible if scheduled) */}
      {revision && (
        <button
          type="button"
          onClick={() => onOpenDetail(problemId)}
          className={`hidden shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium tabular transition sm:inline-flex ${
            isDue
              ? 'border-rose-500/35 bg-rose-500/15 text-rose-300'
              : 'border-orange-500/30 bg-orange-500/12 text-orange-300'
          }`}
        >
          <Calendar className="h-3 w-3" />
          {formatRelativeDate(revision.nextDate)}
        </button>
      )}

      {/* Single clean company tag with logo */}
      {topCompany && (
        <button
          type="button"
          onClick={() => onCompanyClick?.(topCompany)}
          className="hidden shrink-0 items-center gap-2 rounded-lg px-2.5 py-1 text-xs text-zinc-300 transition hover:bg-white/[0.06] hover:text-orange-200 lg:inline-flex"
          title={`All companies: ${problem.companies.join(', ')}`}
        >
          <CompanyLogo name={topCompany} size="xs" />
          <span>{topCompany}</span>
          {problem.companies.length > 1 && (
            <span className="text-zinc-500 tabular">+{problem.companies.length - 1}</span>
          )}
        </button>
      )}

      {/* Difficulty */}
      <div className="w-[74px] shrink-0 text-center">
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      {/* Quiet Actions: Notes/Revision Drawer + Bookmark */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onOpenDetail(problemId)}
          title="Notes, revision date & lists"
          className={`rounded-lg p-2 transition hover:bg-white/[0.07] ${
            hasNote ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-200'
          }`}
          aria-label="Open notes and revision drawer"
        >
          <MessageSquareText className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => onToggleBookmark(problemId)}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
          className={`rounded-lg p-2 transition hover:bg-white/[0.07] ${
            isBookmarked ? 'text-amber-400' : 'text-zinc-500 hover:text-zinc-200'
          }`}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>

        {onRemoveFromList && (
          <button
            type="button"
            onClick={() => onRemoveFromList(problemId)}
            title="Remove from list"
            className="rounded-lg p-2 text-zinc-500 transition hover:bg-rose-500/12 hover:text-rose-300"
            aria-label="Remove from list"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
