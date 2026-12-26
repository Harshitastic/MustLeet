import { MustLeetState } from '../types';
import { getTodayStr, addDays } from './dates';

const STORAGE_KEY = 'mustleet_state_v1';

export const LIST_COLORS = [
  '#F97316', // Orange
  '#34D399', // Emerald
  '#60A5FA', // Sky
  '#FBBF24', // Amber
  '#F472B6', // Pink
  '#FB923C', // Light Orange
  '#A78BFA', // Soft Purple
  '#2DD4BF', // Teal
];

export function getDefaultState(): MustLeetState {
  return {
    completed: {},
    bookmarked: {},
    notes: {},
    revisions: {},
    activity: {},
    customLists: [
      {
        id: 'oa-sprint',
        name: 'OA High-Yield',
        description: 'Top patterns to revise right before an online assessment.',
        color: '#F97316',
        problemIds: [3, 560, 56, 200, 207, 322],
        createdAt: getTodayStr(),
      },
      {
        id: 'blind-review',
        name: 'Revisit Cold',
        description: 'Harder stretch problems to attempt again without hints.',
        color: '#FBBF24',
        problemIds: [76, 42, 84, 239, 23, 124],
        createdAt: getTodayStr(),
      },
    ],
    patternNotes: {},
    focusPatterns: [1, 2, 3],
    dailyGoal: 3,
    expandedPatterns: [1],
  };
}

export function loadState(): MustLeetState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<MustLeetState>;
    const defaults = getDefaultState();
    return {
      completed:
        parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : defaults.completed,
      bookmarked:
        parsed.bookmarked && typeof parsed.bookmarked === 'object' ? parsed.bookmarked : defaults.bookmarked,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : defaults.notes,
      revisions:
        parsed.revisions && typeof parsed.revisions === 'object' ? parsed.revisions : defaults.revisions,
      activity:
        parsed.activity && typeof parsed.activity === 'object' ? parsed.activity : defaults.activity,
      customLists: Array.isArray(parsed.customLists) ? parsed.customLists : defaults.customLists,
      patternNotes:
        parsed.patternNotes && typeof parsed.patternNotes === 'object'
          ? parsed.patternNotes
          : defaults.patternNotes,
      focusPatterns: Array.isArray(parsed.focusPatterns)
        ? parsed.focusPatterns.slice(0, 3)
        : defaults.focusPatterns,
      dailyGoal:
        typeof parsed.dailyGoal === 'number' && parsed.dailyGoal >= 1
          ? parsed.dailyGoal
          : defaults.dailyGoal,
      expandedPatterns: Array.isArray(parsed.expandedPatterns)
        ? parsed.expandedPatterns
        : defaults.expandedPatterns,
      leetcode: parsed.leetcode,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: MustLeetState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function computeStreaks(activity: MustLeetState['activity']): {
  current: number;
  longest: number;
  todayCount: number;
  totalActions: number;
} {
  const today = getTodayStr();
  const activeDates = Object.entries(activity)
    .filter(([, day]) => day.solved.length + day.reviewed.length > 0)
    .map(([date]) => date)
    .sort();

  const activeSet = new Set(activeDates);
  const todayDay = activity[today];
  const todayCount = todayDay ? new Set([...todayDay.solved, ...todayDay.reviewed]).size : 0;

  let totalActions = 0;
  for (const [, day] of Object.entries(activity)) {
    totalActions += day.solved.length + day.reviewed.length;
  }

  let current = 0;
  let cursor = activeSet.has(today) ? today : addDays(today, -1);
  while (activeSet.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }

  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of activeDates) {
    if (prev && addDays(prev, 1) === d) {
      run++;
    } else {
      run = 1;
    }
    if (run > longest) longest = run;
    prev = d;
  }

  return { current, longest, todayCount, totalActions };
}

export function getDayIntensity(
  day?: { solved: number[]; reviewed: number[] },
  externalCount = 0
): {
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
} {
  const localCount = day ? day.solved.length + day.reviewed.length : 0;
  const count = Math.max(localCount, externalCount);
  if (count === 0) return { count: 0, level: 0 };
  if (count === 1) return { count, level: 1 };
  if (count <= 2) return { count, level: 2 };
  if (count <= 4) return { count, level: 3 };
  return { count, level: 4 };
}
