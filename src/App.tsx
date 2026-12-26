import React, { useEffect, useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  RefreshCw,
} from 'lucide-react';
import { MustLeetState, NavTab, PatternDef, RoadmapFilters } from './types';
import { PROBLEMS } from './data/problems';
import { getDefaultState, loadState, saveState } from './utils/storage';
import { addDays, getTodayStr } from './utils/dates';
import { SyncResult } from './utils/leetcodeSync';
import { BrandLogo } from './components/Badges';
import { ProblemDrawer } from './components/ProblemDrawer';
import { PatternTemplateModal } from './components/PatternTemplateModal';
import { SettingsModal } from './components/SettingsModal';
import { LeetCodeSyncModal } from './components/LeetCodeSyncModal';
import { RoadmapView } from './views/RoadmapView';
import { RevisionView } from './views/RevisionView';
import { CompaniesView } from './views/CompaniesView';
import { ListsView } from './views/ListsView';
import { AnalyticsView } from './views/AnalyticsView';

const DEFAULT_FILTERS: RoadmapFilters = {
  search: '',
  difficulty: 'All',
  status: 'All',
  company: 'All',
  listId: 'All',
  viewMode: 'pattern',
  focusOnly: false,
};

interface Toast {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const App: React.FC = () => {
  const [state, setState] = useState<MustLeetState>(() => loadState());
  const [activeTab, setActiveTab] = useState<NavTab>('roadmap');
  const [filters, setFilters] = useState<RoadmapFilters>(DEFAULT_FILTERS);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [detailProblemId, setDetailProblemId] = useState<number | null>(null);
  const [templatePattern, setTemplatePattern] = useState<PatternDef | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lcSyncOpen, setLcSyncOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    const ok = saveState(state);
    setSaveError(!ok);
  }, [state]);

  const showToast = (message: string, actionLabel?: string, onAction?: () => void) => {
    const id = Date.now();
    setToast({ id, message, actionLabel, onAction });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 4000);
  };

  const today = getTodayStr();
  const dueCount = useMemo(
    () => Object.values(state.revisions).filter((r) => r.nextDate <= today).length,
    [state.revisions, today]
  );

  const handleScheduleRevision = (id: number, date: string | null) => {
    setState((prev) => {
      const nextRevs = { ...prev.revisions };
      if (!date) {
        delete nextRevs[id];
      } else {
        const existing = nextRevs[id];
        nextRevs[id] = {
          nextDate: date,
          count: existing?.count ?? 0,
          lastReviewed: existing?.lastReviewed,
        };
      }
      return { ...prev, revisions: nextRevs };
    });
    if (date) {
      showToast(`Scheduled #${id} for ${date === today ? 'today' : date}`);
    }
  };

  const handleToggleComplete = (id: number) => {
    const alreadyDone = Boolean(state.completed[id]);
    setState((prev) => {
      const nextCompleted = { ...prev.completed };
      const nextActivity = { ...prev.activity };
      if (alreadyDone) {
        const doneDate = nextCompleted[id];
        delete nextCompleted[id];
        if (doneDate && nextActivity[doneDate]) {
          nextActivity[doneDate] = {
            ...nextActivity[doneDate],
            solved: nextActivity[doneDate].solved.filter((pid) => pid !== id),
          };
        }
      } else {
        nextCompleted[id] = today;
        const day = nextActivity[today] || { solved: [], reviewed: [] };
        if (!day.solved.includes(id)) {
          nextActivity[today] = { ...day, solved: [...day.solved, id] };
        }
      }
      return { ...prev, completed: nextCompleted, activity: nextActivity };
    });

    if (!alreadyDone) {
      const title = PROBLEMS[id]?.title || `#${id}`;
      showToast(`Solved ${title}`, 'Revise in 3d', () =>
        handleScheduleRevision(id, addDays(today, 3))
      );
    }
  };

  const handleMarkReviewed = (id: number, nextDays: number) => {
    const nextDate = addDays(today, nextDays);
    setState((prev) => {
      const existing = prev.revisions[id];
      const day = prev.activity[today] || { solved: [], reviewed: [] };
      const nextReviewed = day.reviewed.includes(id) ? day.reviewed : [...day.reviewed, id];
      return {
        ...prev,
        revisions: {
          ...prev.revisions,
          [id]: {
            nextDate,
            count: (existing?.count ?? 0) + 1,
            lastReviewed: today,
          },
        },
        activity: {
          ...prev.activity,
          [today]: { ...day, reviewed: nextReviewed },
        },
      };
    });
    showToast(`Reviewed #${id} · next in ${nextDays}d`);
  };

  const handleToggleBookmark = (id: number) => {
    setState((prev) => {
      const next = { ...prev.bookmarked };
      if (next[id]) delete next[id];
      else next[id] = true;
      return { ...prev, bookmarked: next };
    });
  };

  const handleSaveNote = (id: number, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [id]: note },
    }));
  };

  const handleSavePatternNote = (patternId: string, template: string, signalNote: string) => {
    setState((prev) => ({
      ...prev,
      patternNotes: {
        ...prev.patternNotes,
        [patternId]: {
          template,
          signalNote,
          updatedAt: today,
        },
      },
    }));
  };

  const handleToggleExpandPattern = (num: number) => {
    setState((prev) => {
      const exists = prev.expandedPatterns.includes(num);
      return {
        ...prev,
        expandedPatterns: exists
          ? prev.expandedPatterns.filter((n) => n !== num)
          : [...prev.expandedPatterns, num],
      };
    });
  };

  const handleCreateList = (
    name: string,
    description: string,
    color: string,
    initialProblemId?: number
  ) => {
    const id = `list-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      customLists: [
        ...prev.customLists,
        {
          id,
          name,
          description,
          color,
          problemIds: initialProblemId ? [initialProblemId] : [],
          createdAt: today,
        },
      ],
    }));
    showToast(`Created "${name}"`);
  };

  const handleDeleteList = (listId: string) => {
    setState((prev) => ({
      ...prev,
      customLists: prev.customLists.filter((l) => l.id !== listId),
    }));
  };

  const handleToggleInList = (listId: string, problemId: number) => {
    setState((prev) => ({
      ...prev,
      customLists: prev.customLists.map((l) => {
        if (l.id !== listId) return l;
        const exists = l.problemIds.includes(problemId);
        return {
          ...l,
          problemIds: exists
            ? l.problemIds.filter((x) => x !== problemId)
            : [...l.problemIds, problemId],
        };
      }),
    }));
  };

  const handleLeetCodeSynced = (result: SyncResult, autoMarkCompleted: boolean) => {
    setState((prev) => {
      const nextCompleted = { ...prev.completed };
      const nextActivity = { ...prev.activity };
      let addedCount = 0;

      if (autoMarkCompleted) {
        for (const { id, date } of result.newlyMatchedIds) {
          if (!nextCompleted[id]) {
            nextCompleted[id] = date;
            const day = nextActivity[date] || { solved: [], reviewed: [] };
            if (!day.solved.includes(id)) {
              nextActivity[date] = { ...day, solved: [...day.solved, id] };
            }
            addedCount++;
          }
        }
      }

      if (addedCount > 0) {
        showToast(`Synced @${result.data.username} · +${addedCount} solved`);
      } else {
        showToast(`Synced @${result.data.username}`);
      }

      return {
        ...prev,
        completed: nextCompleted,
        activity: nextActivity,
        leetcode: result.data,
      };
    });
  };

  const handleDisconnectLeetCode = () => {
    setState((prev) => {
      const copy = { ...prev };
      delete copy.leetcode;
      return copy;
    });
    showToast('Disconnected LeetCode');
  };

  const jumpToPattern = (patternNumber: number) => {
    setActiveTab('roadmap');
    setState((prev) => ({
      ...prev,
      expandedPatterns: prev.expandedPatterns.includes(patternNumber)
        ? prev.expandedPatterns
        : [...prev.expandedPatterns, patternNumber],
    }));
    window.setTimeout(() => {
      document.getElementById(`pattern-${patternNumber}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
  };

  const jumpToCompany = (company: string) => {
    setSelectedCompany(company);
    setActiveTab('companies');
  };

  const navItems: { id: NavTab; label: string; badge?: number }[] = [
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'revision', label: 'Revision', badge: dueCount > 0 ? dueCount : undefined },
    { id: 'companies', label: 'Companies' },
    { id: 'lists', label: 'Lists' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <div className="relative min-h-screen bg-[#080706] text-zinc-100 flex flex-col">
      {/* Warm ambient orbs for liquid glass refraction */}
      <div className="ambient-bg" />

      {/* Ultra-clean sticky glass header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0907]/70 backdrop-blur-2xl shadow-[0_1px_0_rgba(255,255,255,0.06)]">
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('roadmap');
              setSelectedCompany(null);
            }}
            className="flex shrink-0 items-center gap-3"
          >
            <BrandLogo className="h-8 w-8" />
            <span className="text-[19px] font-semibold tracking-tight text-zinc-50">
              Must<span className="text-orange-400">Leet</span>
            </span>
          </button>

          {/* Simple Desktop Tabs */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-white/[0.09] text-zinc-50'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  {item.label}
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-rose-300 tabular">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Minimal Right Actions: Just Sync LC + Settings */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLcSyncOpen(true)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                state.leetcode
                  ? 'border-orange-500/35 bg-orange-500/12 text-orange-200 hover:bg-orange-500/20'
                  : 'border-white/[0.1] bg-[#15110E] text-zinc-200 hover:border-orange-500/45 hover:text-white'
              }`}
            >
              <RefreshCw className="h-4 w-4 text-orange-400" />
              <span>{state.leetcode ? `@${state.leetcode.username}` : 'Sync LeetCode'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="rounded-xl border border-white/[0.09] bg-[#15110E] p-2.5 text-zinc-400 transition hover:border-white/[0.18] hover:text-zinc-100"
              aria-label="Goals and settings"
              title="Goals & backup"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-white/[0.05] px-5 py-2 md:hidden">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-white/[0.1] text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {item.label}
                {item.badge !== undefined && (
                  <span className="rounded-full bg-rose-500/20 px-1.5 text-[11px] text-rose-300 tabular">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-5 py-8 sm:px-8">
        {saveError && (
          <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            Browser storage is full or disabled — export a JSON backup from Settings so you don&apos;t lose progress.
          </div>
        )}
        {activeTab === 'roadmap' && (
          <RoadmapView
            state={state}
            filters={filters}
            onChangeFilters={(next) => setFilters((prev) => ({ ...prev, ...next }))}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onOpenDetail={setDetailProblemId}
            onToggleExpandPattern={handleToggleExpandPattern}
            onOpenTemplate={setTemplatePattern}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {activeTab === 'revision' && (
          <RevisionView
            state={state}
            onScheduleRevision={handleScheduleRevision}
            onMarkReviewed={handleMarkReviewed}
            onOpenDetail={setDetailProblemId}
          />
        )}

        {activeTab === 'companies' && (
          <CompaniesView
            state={state}
            initialCompany={selectedCompany}
            onSelectCompany={setSelectedCompany}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onOpenDetail={setDetailProblemId}
          />
        )}

        {activeTab === 'lists' && (
          <ListsView
            state={state}
            onCreateList={handleCreateList}
            onDeleteList={handleDeleteList}
            onToggleInList={handleToggleInList}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onOpenDetail={setDetailProblemId}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            state={state}
            onJumpToPattern={jumpToPattern}
            onJumpToCompany={jumpToCompany}
            onOpenLeetCodeSync={() => setLcSyncOpen(true)}
            onOpenProblem={setDetailProblemId}
          />
        )}
      </main>

      {/* Drawers & Modals */}
      <ProblemDrawer
        problemId={detailProblemId}
        onClose={() => setDetailProblemId(null)}
        completedDate={detailProblemId !== null ? state.completed[detailProblemId] : undefined}
        isBookmarked={detailProblemId !== null ? Boolean(state.bookmarked[detailProblemId]) : false}
        note={detailProblemId !== null ? state.notes[detailProblemId] || '' : ''}
        revision={detailProblemId !== null ? state.revisions[detailProblemId] : undefined}
        customLists={state.customLists}
        onToggleComplete={handleToggleComplete}
        onToggleBookmark={handleToggleBookmark}
        onSaveNote={handleSaveNote}
        onScheduleRevision={handleScheduleRevision}
        onMarkReviewed={handleMarkReviewed}
        onToggleInList={handleToggleInList}
        onCreateList={handleCreateList}
      />

      <PatternTemplateModal
        pattern={templatePattern}
        patternNote={templatePattern ? state.patternNotes[templatePattern.id] : undefined}
        onClose={() => setTemplatePattern(null)}
        onSave={handleSavePatternNote}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        state={state}
        onChangeDailyGoal={(dailyGoal) => setState((prev) => ({ ...prev, dailyGoal }))}
        onImportState={(imported) => {
          setState(imported);
          showToast('Imported backup');
        }}
        onResetAll={() => {
          setState(getDefaultState());
          showToast('Reset MustLeet data');
        }}
      />

      <LeetCodeSyncModal
        open={lcSyncOpen}
        onClose={() => setLcSyncOpen(false)}
        leetcode={state.leetcode}
        onSynced={handleLeetCodeSynced}
        onDisconnect={handleDisconnectLeetCode}
        onOpenProblem={setDetailProblemId}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-white/[0.12] bg-[#1C1511]/95 px-4 py-3 text-sm text-zinc-100 shadow-2xl backdrop-blur-md animate-fade-in">
          <span className="max-w-[280px] truncate">{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                setToast(null);
              }}
              className="shrink-0 rounded-lg bg-orange-500/20 px-3 py-1 text-xs font-medium text-orange-300 transition hover:bg-orange-500/30"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
