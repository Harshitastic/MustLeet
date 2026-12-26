import React from 'react';
import { Difficulty, ProblemRole } from '../types';

export const DifficultyBadge: React.FC<{ difficulty: Difficulty; compact?: boolean }> = ({
  difficulty,
  compact = false,
}) => {
  const styles: Record<Difficulty, string> = {
    Easy: 'text-emerald-400 bg-emerald-500/12 border-emerald-500/25',
    Medium: 'text-amber-300 bg-amber-500/12 border-amber-500/25',
    Hard: 'text-rose-400 bg-rose-500/12 border-rose-500/25',
  };
  const label = compact ? difficulty[0] : difficulty;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border font-medium leading-none tracking-tight ${
        compact ? 'h-6 w-6 text-xs' : 'px-3 py-1 text-xs'
      } ${styles[difficulty]}`}
    >
      {label}
    </span>
  );
};

export const RolePill: React.FC<{ role: ProblemRole }> = ({ role }) => {
  const styles: Record<ProblemRole, string> = {
    Idea: 'text-sky-300/90 bg-sky-500/[0.1] border-sky-500/20',
    Repetition: 'text-zinc-300/80 bg-white/[0.04] border-white/[0.09]',
    Stretch: 'text-orange-300 bg-orange-500/[0.12] border-orange-500/25',
  };
  const short: Record<ProblemRole, string> = {
    Idea: 'Idea',
    Repetition: 'Repeat',
    Stretch: 'Stretch',
  };
  return (
    <span
      title={
        role === 'Idea'
          ? 'Solve first 2 to understand the core idea'
          : role === 'Repetition'
          ? 'Solve next 2 to build pattern repetition'
          : 'Solve last 2 to stretch yourself'
      }
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium tracking-wide leading-none ${styles[role]}`}
    >
      {short[role]}
    </span>
  );
};

export const ProgressRing: React.FC<{
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  children?: React.ReactNode;
}> = ({ value, max, size = 34, strokeWidth = 3, color = '#F97316', children }) => {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const offset = c * (1 - pct);

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={pct >= 1 ? '#34D399' : color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.35s ease' }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">{children}</div>
      )}
    </div>
  );
};

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#17120F" stroke="rgba(255,255,255,0.1)" />
    <rect x="6.5" y="6.5" width="8" height="8" rx="2.2" fill="#C2410C" />
    <rect x="17.5" y="6.5" width="8" height="8" rx="2.2" fill="#FDBA74" />
    <rect x="6.5" y="17.5" width="8" height="8" rx="2.2" fill="#F97316" />
    <rect x="17.5" y="17.5" width="8" height="8" rx="2.2" fill="#7C2D12" />
  </svg>
);
