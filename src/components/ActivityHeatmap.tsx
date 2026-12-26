import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ActivityDay } from '../types';
import { generateHeatmapDays, formatShortDate } from '../utils/dates';
import { getDayIntensity } from '../utils/storage';

interface HeatmapProps {
  activity: Record<string, ActivityDay>;
  externalCalendar?: Record<string, number>;
  weeks?: number;
  compact?: boolean;
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.04]',
  1: 'bg-orange-950/90 border border-orange-700/45',
  2: 'bg-orange-700/85 border border-orange-500/50',
  3: 'bg-orange-500/95 border border-orange-300/60',
  4: 'bg-orange-400 border border-orange-100/75 shadow-[0_0_10px_rgba(251,146,60,0.55)]',
};

export const ActivityHeatmap: React.FC<HeatmapProps> = ({
  activity,
  externalCalendar,
  weeks = 24,
  compact = false,
}) => {
  const [hovered, setHovered] = useState<{
    date: string;
    solved: number;
    reviewed: number;
    lcCount: number;
    x: number;
    y: number;
    below: boolean;
  } | null>(null);

  const columns = useMemo(() => {
    const days = generateHeatmapDays(weeks);
    const cols: { monthLabel?: string; days: typeof days }[] = [];
    let current: typeof days = [];
    let label: string | undefined;

    for (const d of days) {
      if (d.dayOfWeek === 0 && current.length > 0) {
        cols.push({ monthLabel: label, days: current });
        current = [];
        label = undefined;
      }
      if (d.monthLabel) label = d.monthLabel;
      current.push(d);
    }
    if (current.length > 0) {
      cols.push({ monthLabel: label, days: current });
    }
    return cols;
  }, [weeks]);

  const cellSize = compact ? 'h-[13px] w-[13px] rounded-[3.5px]' : 'h-[15px] w-[15px] rounded-[4px]';
  const gap = compact ? 'gap-[4px]' : 'gap-[5px]';

  return (
    <div className="relative min-w-0 max-w-full select-none">
      <div
        className="overflow-x-auto px-1 py-1.5"
        onScroll={() => setHovered(null)}
      >
        <div className={`inline-flex ${gap}`}>
          {!compact && (
            <div className="mr-1.5 flex flex-col justify-between pt-[22px] text-[11px] text-zinc-500">
              <span></span>
              <span>Mon</span>
              <span></span>
              <span>Wed</span>
              <span></span>
              <span>Fri</span>
              <span></span>
            </div>
          )}

          {columns.map((col, colIdx) => (
            <div key={colIdx} className={`flex flex-col ${gap}`}>
              <div className="h-[18px] text-[11px] font-medium text-zinc-500 whitespace-nowrap leading-none">
                {col.monthLabel || ''}
              </div>
              {col.days.map((d) => {
                const entry = activity[d.date];
                const lcCount = externalCalendar?.[d.date] || 0;
                const { level } = getDayIntensity(entry, lcCount);
                const solved = entry?.solved.length || 0;
                const reviewed = entry?.reviewed.length || 0;
                return (
                  <button
                    key={d.date}
                    type="button"
                    aria-label={`${d.date}: ${solved} solved, ${reviewed} revised${lcCount ? `, ${lcCount} LeetCode submissions` : ''}`}
                    className={`${cellSize} shrink-0 transition-transform duration-150 hover:scale-110 ${LEVEL_COLORS[level]}`}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const rawX = rect.left + rect.width / 2;
                      const clampedX = Math.max(88, Math.min(window.innerWidth - 88, rawX));
                      const below = rect.top < 72;
                      setHovered({
                        date: d.date,
                        solved,
                        reviewed,
                        lcCount,
                        x: clampedX,
                        y: below ? rect.bottom + 8 : rect.top - 8,
                        below,
                      });
                    }}
                    onMouseLeave={() => setHovered(null)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-zinc-500">
        <span>
          Last {weeks} weeks{externalCalendar ? ' · synced with LeetCode' : ''}
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`h-[12px] w-[12px] rounded-[3px] ${LEVEL_COLORS[lvl].split(' ')[0]} ${
                lvl > 0 ? 'border border-orange-400/25' : 'border border-white/[0.06]'
              }`}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Viewport Portal Tooltip — never clipped by overflow or card borders */}
      {hovered &&
        createPortal(
          <div
            className={`pointer-events-none fixed z-[100] -translate-x-1/2 rounded-xl border border-white/15 bg-[#18130F]/95 px-3 py-2 text-xs shadow-2xl backdrop-blur-xl whitespace-nowrap ${
              hovered.below ? '' : '-translate-y-full'
            }`}
            style={{ left: hovered.x, top: hovered.y }}
          >
            <div className="font-semibold text-zinc-100">{formatShortDate(hovered.date)}</div>
            <div className="mt-0.5 text-zinc-400 tabular">
              {hovered.solved === 0 && hovered.reviewed === 0 && hovered.lcCount === 0
                ? 'No activity'
                : [
                    hovered.solved > 0 || hovered.reviewed > 0
                      ? `${hovered.solved} solved · ${hovered.reviewed} revised`
                      : '',
                    hovered.lcCount > 0 ? `${hovered.lcCount} LC subs` : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
