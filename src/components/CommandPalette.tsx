import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, Building2, Layers, Code2 } from 'lucide-react';
import { NavTab } from '../types';
import { ALL_COMPANIES, ALL_PROBLEM_IDS, PROBLEMS } from '../data/problems';
import { PATTERNS } from '../data/patterns';
import { DifficultyBadge } from './Badges';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProblem: (id: number) => void;
  onSelectPattern: (patternNumber: number) => void;
  onSelectCompany: (company: string) => void;
  onNavigate: (tab: NavTab) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProblem,
  onSelectPattern,
  onSelectCompany,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProblems = ALL_PROBLEM_IDS.map((id) => PROBLEMS[id])
      .filter((p) => {
        if (!q) return true;
        return (
          String(p.id).includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.companies.some((c) => c.toLowerCase().includes(q))
        );
      })
      .slice(0, q ? 8 : 5);

    const matchedPatterns = PATTERNS.filter(
      (pat) =>
        !q ||
        pat.name.toLowerCase().includes(q) ||
        pat.category.toLowerCase().includes(q) ||
        String(pat.number) === q
    ).slice(0, q ? 5 : 3);

    const matchedCompanies = ALL_COMPANIES.filter(
      (c) => !q || c.name.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 3);

    return { matchedProblems, matchedPatterns, matchedCompanies };
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#15110E] shadow-2xl animate-fade-in">
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-4">
          <Search className="h-5 w-5 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to problem (#560, Two Sum), pattern, or company..."
            className="flex-1 bg-transparent text-[15px] text-zinc-100 placeholder:text-zinc-500 outline-none"
          />
          <kbd className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-xs text-zinc-500">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {!query.trim() && (
            <div className="px-2 pt-1">
              <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Quick Views
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['roadmap', 'revision', 'companies', 'lists', 'analytics'] as NavTab[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        onNavigate(tab);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs capitalize text-zinc-300 transition hover:bg-orange-500/15 hover:border-orange-500/30 hover:text-orange-200"
                    >
                      {tab}
                      <ArrowRight className="h-3 w-3 opacity-60" />
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {results.matchedProblems.length > 0 && (
            <div>
              <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Problems
              </div>
              {results.matchedProblems.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectProblem(p.id);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/[0.05]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Code2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span className="font-mono text-xs text-zinc-500 tabular">#{p.id}</span>
                    <span className="truncate text-sm text-zinc-200">{p.title}</span>
                  </div>
                  <DifficultyBadge difficulty={p.difficulty} compact />
                </button>
              ))}
            </div>
          )}

          {results.matchedPatterns.length > 0 && (
            <div>
              <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Patterns
              </div>
              {results.matchedPatterns.map((pat) => (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => {
                    onSelectPattern(pat.number);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 text-orange-400" />
                    <span className="font-mono text-xs text-orange-400 tabular">
                      {String(pat.number).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-zinc-200">{pat.name}</span>
                  </div>
                  <span className="text-[11px] text-zinc-500">{pat.category}</span>
                </button>
              ))}
            </div>
          )}

          {results.matchedCompanies.length > 0 && (
            <div>
              <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Companies
              </div>
              {results.matchedCompanies.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    onSelectCompany(c.name);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-3.5 w-3.5 text-zinc-400" />
                    <span className="text-sm text-zinc-200">{c.name}</span>
                  </div>
                  <span className="text-[11px] text-zinc-500 tabular">{c.count} problems</span>
                </button>
              ))}
            </div>
          )}

          {results.matchedProblems.length === 0 &&
            results.matchedPatterns.length === 0 &&
            results.matchedCompanies.length === 0 && (
              <p className="py-8 text-center text-sm text-zinc-500">
                No matches for "{query}"
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
