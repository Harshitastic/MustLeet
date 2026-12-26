import React, { useEffect, useState } from 'react';
import { X, Code2, Eye, EyeOff, Sparkles } from 'lucide-react';
import { PatternDef, PatternNote } from '../types';

interface PatternTemplateModalProps {
  pattern: PatternDef | null;
  patternNote?: PatternNote;
  onClose: () => void;
  onSave: (patternId: string, template: string, signalNote: string) => void;
}

export const PatternTemplateModal: React.FC<PatternTemplateModalProps> = ({
  pattern,
  patternNote,
  onClose,
  onSave,
}) => {
  const [template, setTemplate] = useState('');
  const [signalNote, setSignalNote] = useState('');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setTemplate(patternNote?.template || '');
    setSignalNote(patternNote?.signalNote || '');
    setShowHint(false);
  }, [pattern, patternNote]);

  useEffect(() => {
    if (!pattern) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pattern, onClose]);

  if (!pattern) return null;

  const handleSave = (nextTemplate: string, nextSignal: string) => {
    setTemplate(nextTemplate);
    setSignalNote(nextSignal);
    onSave(pattern.id, nextTemplate, nextSignal);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="glass-panel-strong relative z-10 my-auto flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl animate-fade-in max-h-[88vh]">
        <div className="flex items-start justify-between border-b border-white/[0.07] px-7 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-orange-400">
              <Code2 className="h-4 w-4" />
              Pattern {String(pattern.number).padStart(2, '0')} Template Scratchpad
            </div>
            <h2 className="mt-1 text-xl font-semibold text-zinc-100">{pattern.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-6 max-h-[80vh]">
          <div className="rounded-xl border border-orange-500/20 bg-orange-500/[0.06] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300">
              <Sparkles className="h-3 w-3" />
              Recognition Signal
            </div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">{pattern.signal}</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">
              Your trigger keywords / intuition
            </label>
            <input
              type="text"
              value={signalNote}
              onChange={(e) => handleSave(template, e.target.value)}
              placeholder='e.g. "When problem asks for longest/shortest contiguous subarray with monotonic count..."'
              className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-orange-500/60"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-zinc-300">
                Write one reusable template from memory
              </label>
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:text-zinc-100"
              >
                {showHint ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                {showHint ? 'Hide reference' : 'Peek reference'}
              </button>
            </div>
            <textarea
              value={template}
              onChange={(e) => handleSave(e.target.value, signalNote)}
              rows={9}
              spellCheck={false}
              placeholder="// Type your reusable skeleton from memory here..."
              className="w-full rounded-xl border border-white/[0.08] bg-[#0C0A09] p-4 font-mono text-xs leading-relaxed text-orange-100 placeholder:text-zinc-600 outline-none focus:border-orange-500/60"
            />
          </div>

          {showHint && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Reference Skeleton
                </span>
                <button
                  type="button"
                  onClick={() => handleSave(pattern.templateHint, signalNote)}
                  className="text-[11px] font-medium text-orange-400 hover:text-orange-300"
                >
                  Copy to scratchpad
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 font-mono text-xs leading-relaxed text-zinc-300">
                {pattern.templateHint}
              </pre>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] px-6 py-3.5 text-xs text-zinc-500">
          <span>Auto-saved locally as you type</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-orange-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-orange-500"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
