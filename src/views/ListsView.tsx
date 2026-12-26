import React, { useMemo, useState } from 'react';
import {
  Plus,
  Bookmark,
  FolderOpen,
  Trash2,
  ArrowLeft,
  Search,
  Check,
  X,
} from 'lucide-react';
import { CustomList, MustLeetState } from '../types';
import { ALL_PROBLEM_IDS, PROBLEMS } from '../data/problems';
import { PATTERNS } from '../data/patterns';
import { LIST_COLORS } from '../utils/storage';
import { ProblemRow } from '../components/ProblemRow';
import { DifficultyBadge } from '../components/Badges';

interface ListsViewProps {
  state: MustLeetState;
  onCreateList: (name: string, description: string, color: string) => void;
  onDeleteList: (listId: string) => void;
  onToggleInList: (listId: string, problemId: number) => void;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onOpenDetail: (id: number) => void;
}

export const ListsView: React.FC<ListsViewProps> = ({
  state,
  onCreateList,
  onDeleteList,
  onToggleInList,
  onToggleComplete,
  onToggleBookmark,
  onOpenDetail,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null); // 'bookmarked' or custom list id
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newColor, setNewColor] = useState(LIST_COLORS[0]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const bookmarkedIds = useMemo(
    () => ALL_PROBLEM_IDS.filter((id) => Boolean(state.bookmarked[id])),
    [state.bookmarked]
  );

  const selectedCustomList: CustomList | null = useMemo(
    () => state.customLists.find((l) => l.id === selectedId) || null,
    [state.customLists, selectedId]
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onCreateList(newName.trim(), newDesc.trim(), newColor);
    setNewName('');
    setNewDesc('');
    setNewColor(LIST_COLORS[0]);
    setCreating(false);
  };

  if (selectedId === 'bookmarked' || selectedCustomList) {
    const isBookmarks = selectedId === 'bookmarked';
    const title = isBookmarks ? 'Bookmarked Problems' : selectedCustomList!.name;
    const desc = isBookmarks
      ? 'Problems you starred across the roadmap for quick access.'
      : selectedCustomList!.description || 'Custom curated problem list.';
    const color = isBookmarks ? '#FBBF24' : selectedCustomList!.color;
    const ids = isBookmarks ? bookmarkedIds : selectedCustomList!.problemIds;
    const done = ids.filter((id) => Boolean(state.completed[id])).length;

    const pickerMatches = ALL_PROBLEM_IDS.filter((id) => {
      const p = PROBLEMS[id];
      const q = pickerSearch.trim().toLowerCase();
      if (!q) return true;
      return String(p.id).includes(q) || p.title.toLowerCase().includes(q);
    }).slice(0, 30);

    return (
      <div className="space-y-5 animate-fade-in">
        <button
          type="button"
          onClick={() => {
            setSelectedId(null);
            setPickerOpen(false);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Lists
        </button>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-panel p-6">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09]"
              style={{ backgroundColor: `${color}1F`, color }}
            >
              {isBookmarks ? (
                <Bookmark className="h-4 w-4 fill-current" />
              ) : (
                <FolderOpen className="h-4 w-4" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-zinc-50">{title}</h1>
              <p className="text-xs text-zinc-500">
                {desc} · <span className="tabular">{done}/{ids.length} solved</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isBookmarks && (
              <>
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-orange-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Problems
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Delete "${title}"?`)) {
                      onDeleteList(selectedCustomList!.id);
                      setSelectedId(null);
                    }
                  }}
                  className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20"
                  title="Delete list"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl glass-panel">
          {ids.map((id) => {
            const pat = PATTERNS.find((x) => x.problemIds.includes(id));
            return (
              <ProblemRow
                key={id}
                problemId={id}
                patternLabel={pat ? `${String(pat.number).padStart(2, '0')} · ${pat.name}` : undefined}
                completedDate={state.completed[id]}
                isBookmarked={Boolean(state.bookmarked[id])}
                hasNote={Boolean(state.notes[id]?.trim())}
                revision={state.revisions[id]}
                onToggleComplete={onToggleComplete}
                onToggleBookmark={onToggleBookmark}
                onOpenDetail={onOpenDetail}
                onRemoveFromList={
                  !isBookmarks
                    ? (pid) => onToggleInList(selectedCustomList!.id, pid)
                    : undefined
                }
              />
            );
          })}
          {ids.length === 0 && (
            <div className="py-14 text-center text-sm text-zinc-500">
              {isBookmarks
                ? 'No bookmarked problems yet. Star any problem from the Roadmap.'
                : 'This list is empty. Click "Add Problems" to curate it.'}
            </div>
          )}
        </section>

        {/* Add Problems Modal */}
        {pickerOpen && selectedCustomList && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              onClick={() => setPickerOpen(false)}
            />
            <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.1] bg-[#15110E] shadow-2xl animate-fade-in">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                <h3 className="text-sm font-semibold text-zinc-100">
                  Add to {selectedCustomList.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  className="rounded-lg p-1 text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="border-b border-white/[0.07] p-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="Search problem # or title..."
                    autoFocus
                    className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-orange-500/50"
                  />
                </div>
              </div>
              <div className="max-h-[55vh] overflow-y-auto p-2">
                {pickerMatches.map((id) => {
                  const p = PROBLEMS[id];
                  const added = selectedCustomList.problemIds.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onToggleInList(selectedCustomList.id, id)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/[0.05]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            added
                              ? 'border-orange-400 bg-orange-500/30 text-orange-200'
                              : 'border-white/[0.15]'
                          }`}
                        >
                          {added && <Check className="h-3 w-3" />}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-500 tabular">#{p.id}</span>
                        <span className="truncate text-xs text-zinc-200">{p.title}</span>
                      </div>
                      <DifficultyBadge difficulty={p.difficulty} compact />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-fade-in">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-panel p-7">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">Custom Lists</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Group problems into interview sprints, weak topics, or company-specific playlists.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-orange-500"
        >
          <Plus className="h-4 w-4" />
          New List
        </button>
      </section>

      {creating && (
        <form
          onSubmit={handleCreate}
          className="glass-panel space-y-4 rounded-2xl border-orange-500/30 p-5 animate-fade-in"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-400">
                List Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Google Final Loop"
                autoFocus
                className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-orange-500/60"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-400">
                Description (optional)
              </label>
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short goal for this list..."
                className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-orange-500/60"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-zinc-500">Color:</span>
              {LIST_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setNewColor(col)}
                  className={`h-5 w-5 rounded-full transition ${
                    newColor === col ? 'ring-2 ring-white/80 ring-offset-2 ring-offset-[#101014]' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: col }}
                  aria-label={`Choose color ${col}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="rounded-xl border border-white/[0.08] px-3.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-orange-500"
              >
                Create List
              </button>
            </div>
          </div>
        </form>
      )}

      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Built-in Bookmarks card */}
        <button
          type="button"
          onClick={() => setSelectedId('bookmarked')}
          className="glass-panel flex flex-col justify-between rounded-2xl border-amber-500/25 p-5 text-left transition hover:border-amber-400/45"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Bookmark className="h-4 w-4 fill-current" />
            </div>
            <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300 tabular">
              Smart
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-zinc-100">Bookmarked</h3>
            <p className="mt-0.5 text-xs text-zinc-500 tabular">
              {bookmarkedIds.length} saved problems
            </p>
          </div>
        </button>

        {/* User custom lists */}
        {state.customLists.map((list) => {
          const done = list.problemIds.filter((id) => Boolean(state.completed[id])).length;
          const pct = list.problemIds.length > 0 ? Math.round((done / list.problemIds.length) * 100) : 0;
          return (
            <button
              key={list.id}
              type="button"
              onClick={() => setSelectedId(list.id)}
              className="flex flex-col justify-between rounded-2xl glass-panel p-5 text-left transition hover:border-orange-500/35 hover:bg-[#1B1511]"
            >
              <div className="flex items-start justify-between">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08]"
                  style={{ backgroundColor: `${list.color}1F`, color: list.color }}
                >
                  <FolderOpen className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium text-zinc-400 tabular">{pct}%</span>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-zinc-100">{list.name}</h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">
                  {list.description || `${list.problemIds.length} problems`}
                </p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: list.color }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-zinc-500 tabular">
                  {done} / {list.problemIds.length} solved
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
