import React, { useEffect, useState } from 'react';
import {
  X,
  RefreshCw,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  Sparkles,
  Unlink,
  Calendar,
  Trophy,
} from 'lucide-react';
import { LeetCodeSyncData } from '../types';
import { syncLeetCodeProfile, SyncResult } from '../utils/leetcodeSync';
import { formatShortDate } from '../utils/dates';
import { getLeetCodeUrl } from '../data/problems';

interface LeetCodeSyncModalProps {
  open: boolean;
  onClose: () => void;
  leetcode?: LeetCodeSyncData;
  onSynced: (result: SyncResult, autoMarkCompleted: boolean) => void;
  onDisconnect: () => void;
  onOpenProblem: (id: number) => void;
}

export const LeetCodeSyncModal: React.FC<LeetCodeSyncModalProps> = ({
  open,
  onClose,
  leetcode,
  onSynced,
  onDisconnect,
  onOpenProblem,
}) => {
  const [username, setUsername] = useState(leetcode?.username || '');
  const [autoMark, setAutoMark] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastWarnings, setLastWarnings] = useState<string[]>([]);
  const [lastNewCount, setLastNewCount] = useState<number | null>(null);

  useEffect(() => {
    if (open) {
      setUsername(leetcode?.username || '');
      setError(null);
      setLastWarnings([]);
      setLastNewCount(null);
    }
  }, [open, leetcode?.username]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSync = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!username.trim()) {
      setError('Enter your LeetCode username to sync.');
      return;
    }
    setLoading(true);
    setError(null);
    setLastWarnings([]);
    setLastNewCount(null);

    try {
      const result = await syncLeetCodeProfile(username);
      setLastWarnings(result.warnings);
      setLastNewCount(result.newlyMatchedIds.length);
      onSynced(result, autoMark);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sync with LeetCode API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="glass-panel-strong relative z-10 my-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl animate-fade-in max-h-[88vh]">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-orange-400">
              <Sparkles className="h-4 w-4" />
              Live via alfa-leetcode-api
            </div>
            <h2 className="mt-1 text-xl font-semibold text-zinc-50">
              Sync LeetCode Submissions
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-zinc-200"
            aria-label="Close LeetCode sync modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Username Form */}
          <form onSubmit={handleSync} className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter LeetCode username (e.g. neetcodery)"
                disabled={loading}
                className="flex-1 rounded-xl border border-white/[0.1] bg-[#0C0A09] px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-orange-500/60"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500 disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Syncing...' : leetcode ? 'Re-sync' : 'Sync Profile'}
              </button>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-400 select-none">
              <input
                type="checkbox"
                checked={autoMark}
                onChange={(e) => setAutoMark(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-zinc-900 accent-orange-500"
              />
              Auto-mark matching MustLeet roadmap problems as completed
            </label>

            {loading && (
              <p className="text-xs text-zinc-500">
                Fetching profile, solved counts, submission calendar & recent accepted submissions (first wake-up on Render may take ~15s)...
              </p>
            )}
          </form>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Warnings */}
          {lastWarnings.length > 0 && (
            <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200 space-y-1">
              {lastWarnings.map((w) => (
                <div key={w}>• {w}</div>
              ))}
            </div>
          )}

          {/* Success banner */}
          {lastNewCount !== null && !error && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Synced successfully! Found <strong>{lastNewCount}</strong> MustLeet roadmap{' '}
                {lastNewCount === 1 ? 'problem' : 'problems'} in your recent 20 accepted submissions.
              </span>
            </div>
          )}

          {/* Connected Profile Card */}
          {leetcode && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {leetcode.avatar ? (
                      <img
                        src={leetcode.avatar}
                        alt={leetcode.username}
                        className="h-12 w-12 rounded-xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-base font-semibold text-orange-300">
                        {leetcode.username.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <a
                        href={`https://leetcode.com/u/${encodeURIComponent(leetcode.username)}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-zinc-100 hover:text-orange-300"
                      >
                        {leetcode.name || leetcode.username}
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                      </a>
                      <div className="text-xs text-zinc-400">
                        @{leetcode.username}
                        {leetcode.ranking ? ` · Rank #${leetcode.ranking.toLocaleString()}` : ''}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onDisconnect}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-400 transition hover:border-rose-500/30 hover:text-rose-300"
                  >
                    <Unlink className="h-3.5 w-3.5" />
                    Disconnect
                  </button>
                </div>

                {/* Solved Totals */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-white/[0.06] bg-[#0D0B09] p-3">
                    <div className="text-xs text-zinc-500">Total Solved</div>
                    <div className="mt-1 text-xl font-semibold text-zinc-50 tabular">
                      {leetcode.solvedProblem}
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.05] p-3">
                    <div className="text-xs text-emerald-400/90">Easy</div>
                    <div className="mt-1 text-xl font-semibold text-emerald-300 tabular">
                      {leetcode.easySolved}
                    </div>
                  </div>
                  <div className="rounded-xl border border-amber-500/15 bg-amber-500/[0.05] p-3">
                    <div className="text-xs text-amber-300/90">Medium</div>
                    <div className="mt-1 text-xl font-semibold text-amber-200 tabular">
                      {leetcode.mediumSolved}
                    </div>
                  </div>
                  <div className="rounded-xl border border-rose-500/15 bg-rose-500/[0.05] p-3">
                    <div className="text-xs text-rose-400/90">Hard</div>
                    <div className="mt-1 text-xl font-semibold text-rose-300 tabular">
                      {leetcode.hardSolved}
                    </div>
                  </div>
                </div>

                {(leetcode.streak !== undefined || leetcode.totalActiveDays !== undefined) && (
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-400 tabular">
                    {leetcode.streak !== undefined && (
                      <span className="inline-flex items-center gap-1.5">
                        <Trophy className="h-3.5 w-3.5 text-amber-400" />
                        LeetCode max streak: <strong className="text-zinc-200">{leetcode.streak}d</strong>
                      </span>
                    )}
                    {leetcode.totalActiveDays !== undefined && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-orange-400" />
                        Active days: <strong className="text-zinc-200">{leetcode.totalActiveDays}</strong>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Recent Accepted Submissions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-200">
                    Recent Accepted Submissions ({leetcode.recentSubmissions.length})
                  </h3>
                  <span className="text-xs text-zinc-500">
                    Synced {new Date(leetcode.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {leetcode.recentSubmissions.length > 0 ? (
                  <div className="max-h-[260px] divide-y divide-white/[0.05] overflow-y-auto rounded-2xl border border-white/[0.07] bg-[#0D0B09]">
                    {leetcode.recentSubmissions.map((sub, idx) => (
                      <div
                        key={`${sub.titleSlug}-${sub.timestamp}-${idx}`}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-white/[0.025]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <a
                              href={getLeetCodeUrl(sub.titleSlug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate font-medium text-zinc-100 hover:text-orange-300"
                            >
                              {sub.title}
                            </a>
                            {sub.matchedProblemId !== undefined && (
                              <button
                                type="button"
                                onClick={() => {
                                  onOpenProblem(sub.matchedProblemId!);
                                  onClose();
                                }}
                                className="shrink-0 rounded-md border border-orange-500/30 bg-orange-500/15 px-2 py-0.5 text-[11px] font-medium text-orange-300 hover:bg-orange-500/25 tabular"
                              >
                                MustLeet #{sub.matchedProblemId}
                              </button>
                            )}
                          </div>
                          <div className="mt-0.5 text-xs text-zinc-500">
                            {formatShortDate(sub.date)}
                            {sub.lang ? ` · ${sub.lang}` : ''}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          AC
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm text-zinc-500">
                    No recent accepted submissions returned for this account.
                  </p>
                )}
              </div>

              <p className="text-xs leading-relaxed text-zinc-500">
                Note: LeetCode&apos;s public GraphQL endpoint returns your <strong>20 most recent</strong> accepted submissions, while your full submission calendar and total Easy/Medium/Hard solved counts are synced completely and overlaid onto your heatmap.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
