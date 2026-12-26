import React, { useRef } from 'react';
import { X, Download, Upload, Trash2, Target, Compass } from 'lucide-react';
import { MustLeetState } from '../types';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  state: MustLeetState;
  onChangeDailyGoal: (goal: number) => void;
  onImportState: (imported: MustLeetState) => void;
  onResetAll: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  state,
  onChangeDailyGoal,
  onImportState,
  onResetAll,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mustleet-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object' && parsed.completed) {
          onImportState(parsed);
          onClose();
        }
      } catch {
        alert('Could not parse backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="glass-panel-strong relative z-10 my-auto w-full max-w-xl overflow-hidden rounded-2xl animate-fade-in max-h-[88vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-7 py-5">
          <h2 className="text-lg font-semibold text-zinc-100">Goals, Guide & Data</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-7 overflow-y-auto flex-1">
          {/* Daily Goal */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Target className="h-3.5 w-3.5 text-orange-400" />
              Daily Goal
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div>
                <div className="text-sm font-medium text-zinc-200">
                  Problems / revisions per day
                </div>
                <div className="text-xs text-zinc-500">
                  Keep it sustainable to protect your streak.
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeDailyGoal(Math.max(1, state.dailyGoal - 1))}
                  className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-sm text-zinc-200 hover:bg-white/[0.09]"
                >
                  −
                </button>
                <span className="w-8 text-center text-base font-semibold text-orange-300 tabular">
                  {state.dailyGoal}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeDailyGoal(Math.min(15, state.dailyGoal + 1))}
                  className="h-8 w-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-sm text-zinc-200 hover:bg-white/[0.09]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* How to Use Roadmap */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Compass className="h-3.5 w-3.5 text-orange-400" />
              How to Use MustLeet
            </div>
            <ul className="space-y-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-orange-400 tabular">1.</span>
                <span>
                  Do <strong className="font-semibold text-zinc-100">3 patterns at a time</strong> — keep focus tight instead of juggling all 30.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-orange-400 tabular">2.</span>
                <span>
                  Solve the first 2 for the <strong className="font-semibold text-zinc-100">Idea</strong>, next 2 for <strong className="font-semibold text-zinc-100">Repetition</strong>, and last 2 to <strong className="font-semibold text-zinc-100">Stretch</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-orange-400 tabular">3.</span>
                <span>
                  After each pattern, click <strong className="font-semibold text-zinc-100">Write Template</strong> and write one reusable template from memory.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-orange-400 tabular">4.</span>
                <span>
                  Never just solve and move on — jot down <strong className="font-semibold text-zinc-100">what signal pointed to this pattern</strong> in Notes.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-orange-400 tabular">5.</span>
                <span>
                  If stuck, schedule a revision <strong className="font-semibold text-zinc-100">3–4 days out</strong>. Pattern recognition comes from spacing, not cramming.
                </span>
              </li>
            </ul>
          </div>

          {/* Backup & Reset */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Progress Auto-Saved
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 tabular">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {Object.keys(state.completed).length} solved ·{' '}
                {Object.values(state.notes).filter((n) => n.trim()).length} notes ·{' '}
                {Object.keys(state.revisions).length} scheduled
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              All progress saves automatically to your browser&apos;s local storage. Export a JSON backup anytime to move devices.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.07]"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.07]"
              >
                <Upload className="h-3.5 w-3.5" />
                Import JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => {
                  if (confirm('Reset all MustLeet progress, notes, revisions, and custom lists?')) {
                    onResetAll();
                    onClose();
                  }
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
