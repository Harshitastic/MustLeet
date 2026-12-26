export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemRole = 'Idea' | 'Repetition' | 'Stretch';

export type NavTab = 'roadmap' | 'revision' | 'companies' | 'lists' | 'analytics';

export interface ProblemMeta {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  companies: string[];
  premium?: boolean;
}

export interface PatternDef {
  number: number; // 1..30
  id: string;
  name: string;
  category: string;
  signal: string;
  templateHint: string;
  problemIds: number[]; // exactly 6 problem IDs
}

export interface RevisionEntry {
  nextDate: string; // YYYY-MM-DD
  count: number;
  lastReviewed?: string; // YYYY-MM-DD
}

export interface CustomList {
  id: string;
  name: string;
  description: string;
  color: string; // hex accent
  problemIds: number[];
  createdAt: string;
}

export interface ActivityDay {
  solved: number[];
  reviewed: number[];
}

export interface PatternNote {
  template: string;
  signalNote: string;
  updatedAt: string;
}

export interface LeetCodeSubmission {
  title: string;
  titleSlug: string;
  timestamp: string; // Unix seconds as string
  date: string; // YYYY-MM-DD local
  statusDisplay: string;
  lang: string;
  matchedProblemId?: number;
}

export interface LeetCodeSyncData {
  username: string;
  name?: string;
  avatar?: string;
  ranking?: number;
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  streak?: number;
  totalActiveDays?: number;
  submissionCalendar: Record<string, number>; // YYYY-MM-DD -> count
  recentSubmissions: LeetCodeSubmission[];
  lastSyncedAt: string; // ISO string
  matchedCount: number;
}

export interface MustLeetState {
  completed: Record<number, string>; // problemId -> completed date YYYY-MM-DD
  bookmarked: Record<number, boolean>;
  notes: Record<number, string>; // problemId -> personal markdown/plain notes
  revisions: Record<number, RevisionEntry>; // problemId -> scheduled revision
  activity: Record<string, ActivityDay>; // YYYY-MM-DD -> activity
  customLists: CustomList[];
  patternNotes: Record<string, PatternNote>; // patternId -> template/signal notes
  focusPatterns: number[]; // up to 3 pinned pattern numbers
  dailyGoal: number; // problems per day
  expandedPatterns: number[]; // UI state persisted cleanly
  leetcode?: LeetCodeSyncData;
}

export interface RoadmapFilters {
  search: string;
  difficulty: 'All' | Difficulty;
  status: 'All' | 'Todo' | 'Done' | 'Bookmarked' | 'Due';
  company: string; // 'All' or company name
  listId: string; // 'All' or custom list id
  viewMode: 'pattern' | 'table';
  focusOnly: boolean;
}
