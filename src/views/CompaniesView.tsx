import React, { useMemo, useState } from 'react';
import { Building2, Search, ArrowLeft, X } from 'lucide-react';
import { Difficulty, MustLeetState } from '../types';
import { ALL_COMPANIES, ALL_PROBLEM_IDS, PROBLEMS } from '../data/problems';
import { PATTERNS } from '../data/patterns';
import { ProblemRow } from '../components/ProblemRow';
import { CompanyLogo } from '../components/CompanyLogo';

interface CompaniesViewProps {
  state: MustLeetState;
  initialCompany: string | null;
  onSelectCompany: (company: string | null) => void;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onOpenDetail: (id: number) => void;
}

export const CompaniesView: React.FC<CompaniesViewProps> = ({
  state,
  initialCompany,
  onSelectCompany,
  onToggleComplete,
  onToggleBookmark,
  onOpenDetail,
}) => {
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<'All' | Difficulty>('All');

  const companyStats = useMemo(() => {
    return ALL_COMPANIES.map((c) => {
      const ids = ALL_PROBLEM_IDS.filter((id) => PROBLEMS[id].companies.includes(c.name));
      const solved = ids.filter((id) => Boolean(state.completed[id])).length;
      const easy = ids.filter((id) => PROBLEMS[id].difficulty === 'Easy').length;
      const medium = ids.filter((id) => PROBLEMS[id].difficulty === 'Medium').length;
      const hard = ids.filter((id) => PROBLEMS[id].difficulty === 'Hard').length;
      return {
        name: c.name,
        total: ids.length,
        solved,
        easy,
        medium,
        hard,
        ids,
      };
    });
  }, [state.completed]);

  const filteredCompanies = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return companyStats;
    return companyStats.filter((c) => c.name.toLowerCase().includes(q));
  }, [companyStats, search]);

  const activeCompany = useMemo(
    () => companyStats.find((c) => c.name === initialCompany) || null,
    [companyStats, initialCompany]
  );

  if (activeCompany) {
    const visibleIds = activeCompany.ids.filter(
      (id) => diffFilter === 'All' || PROBLEMS[id].difficulty === diffFilter
    );
    const pct =
      activeCompany.total > 0
        ? Math.round((activeCompany.solved / activeCompany.total) * 100)
        : 0;

    return (
      <div className="space-y-5 animate-fade-in">
        <button
          type="button"
          onClick={() => {
            onSelectCompany(null);
            setDiffFilter('All');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Companies
        </button>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-panel p-6">
          <div>
            <div className="flex items-center gap-3.5">
              <CompanyLogo name={activeCompany.name} size="lg" />
              <div>
                <h1 className="text-2xl font-semibold text-zinc-50">{activeCompany.name}</h1>
                <p className="text-sm text-zinc-500 tabular">
                  {activeCompany.solved} / {activeCompany.total} solved ({pct}%)
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Easy', 'Medium', 'Hard'] as ('All' | Difficulty)[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiffFilter(d)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition tabular ${
                  diffFilter === d
                    ? 'border-orange-500/40 bg-orange-500/15 text-orange-200'
                    : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {d}{' '}
                {d === 'All'
                  ? `(${activeCompany.total})`
                  : d === 'Easy'
                  ? `(${activeCompany.easy})`
                  : d === 'Medium'
                  ? `(${activeCompany.medium})`
                  : `(${activeCompany.hard})`}
              </button>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl glass-panel">
          {visibleIds.map((id) => {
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
                onCompanyClick={(c) => onSelectCompany(c)}
              />
            );
          })}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-fade-in">
      <section className="flex flex-wrap items-end justify-between gap-4 rounded-2xl glass-panel p-7">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <Building2 className="h-4 w-4" />
            Company-Wise Prep
          </div>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50">
            Top Tech & Quant Companies
          </h1>
          <p className="mt-1 text-sm text-zinc-500 tabular">
            Covering all {ALL_PROBLEM_IDS.length} unique roadmap problems across{' '}
            {ALL_COMPANIES.length} frequently hiring companies.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter companies..."
            className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] py-2.5 pl-10 pr-9 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-orange-500/55"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCompanies.map((c) => {
          const pct = c.total > 0 ? Math.round((c.solved / c.total) * 100) : 0;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectCompany(c.name)}
              className="group flex flex-col justify-between rounded-2xl glass-panel p-5 text-left transition hover:border-orange-500/40 hover:bg-[#1B1511]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <CompanyLogo name={c.name} size="md" />
                  <div>
                    <h3 className="text-base font-medium text-zinc-100">{c.name}</h3>
                    <div className="text-xs text-zinc-500 tabular">
                      {c.total} problems
                    </div>
                  </div>
                </div>
                <span className="text-sm font-semibold text-orange-300 tabular">{pct}%</span>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      pct === 100 ? 'bg-emerald-400' : 'bg-orange-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-500 tabular">
                  <span>{c.solved} solved</span>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-400/85">{c.easy}E</span>
                    <span className="text-amber-300/85">{c.medium}M</span>
                    <span className="text-rose-400/85">{c.hard}H</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
