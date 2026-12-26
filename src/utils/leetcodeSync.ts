import { LeetCodeSubmission, LeetCodeSyncData } from '../types';
import { PROBLEMS } from '../data/problems';
import { formatLocalDate } from './dates';

const API_BASE = 'https://alfa-leetcode-api.onrender.com';

// Fast lookup: LeetCode slug -> MustLeet problem ID
const SLUG_TO_ID: Record<string, number> = (() => {
  const map: Record<string, number> = {};
  Object.values(PROBLEMS).forEach((p) => {
    map[p.slug.toLowerCase()] = p.id;
  });
  return map;
})();

function unixToLocalDate(tsSeconds: number): string {
  const d = new Date(tsSeconds * 1000);
  return formatLocalDate(d);
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 25000): Promise<unknown> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} from ${url}`);
    }
    return await res.json();
  } finally {
    window.clearTimeout(timer);
  }
}

export interface SyncResult {
  data: LeetCodeSyncData;
  newlyMatchedIds: { id: number; date: string }[];
  warnings: string[];
}

export async function syncLeetCodeProfile(rawUsername: string): Promise<SyncResult> {
  const username = rawUsername.trim().replace(/^@/, '');
  if (!username) {
    throw new Error('Please enter a valid LeetCode username.');
  }

  const encoded = encodeURIComponent(username);
  const warnings: string[] = [];

  const [profileRes, solvedRes, acRes, calRes] = await Promise.allSettled([
    fetchJsonWithTimeout(`${API_BASE}/${encoded}`),
    fetchJsonWithTimeout(`${API_BASE}/${encoded}/solved`),
    fetchJsonWithTimeout(`${API_BASE}/${encoded}/acSubmission?limit=20`),
    fetchJsonWithTimeout(`${API_BASE}/${encoded}/calendar`),
  ]);

  if (
    profileRes.status === 'rejected' &&
    solvedRes.status === 'rejected' &&
    acRes.status === 'rejected' &&
    calRes.status === 'rejected'
  ) {
    throw new Error(
      'Could not reach alfa-leetcode-api (it may be waking up or rate-limited). Wait a moment and try again.'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const profile = profileRes.status === 'fulfilled' ? (profileRes.value as any) : null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const solved = solvedRes.status === 'fulfilled' ? (solvedRes.value as any) : null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ac = acRes.status === 'fulfilled' ? (acRes.value as any) : null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cal = calRes.status === 'fulfilled' ? (calRes.value as any) : null;

  if (profile?.errors?.length || solved?.errors?.length) {
    throw new Error(`LeetCode user "${username}" was not found.`);
  }

  if (profileRes.status === 'rejected') warnings.push('Profile details could not be loaded.');
  if (solvedRes.status === 'rejected') warnings.push('Solved totals could not be loaded.');
  if (acRes.status === 'rejected') warnings.push('Recent submissions could not be loaded.');
  if (calRes.status === 'rejected') warnings.push('Submission calendar could not be loaded.');

  // Parse recent accepted submissions
  const rawSubs: unknown[] = Array.isArray(ac)
    ? ac
    : Array.isArray(ac?.submission)
    ? ac.submission
    : Array.isArray(ac?.acSubmission)
    ? ac.acSubmission
    : [];

  const recentSubmissions: LeetCodeSubmission[] = [];
  const matchedMap = new Map<number, string>();

  for (const item of rawSubs) {
    if (!item || typeof item !== 'object') continue;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = item as any;
    const titleSlug = String(s.titleSlug || '').toLowerCase();
    const ts = Number(s.timestamp || 0);
    const date = ts > 0 ? unixToLocalDate(ts) : formatLocalDate(new Date());
    const matchedProblemId = SLUG_TO_ID[titleSlug];

    recentSubmissions.push({
      title: String(s.title || titleSlug || 'Unknown Problem'),
      titleSlug,
      timestamp: String(s.timestamp || ''),
      date,
      statusDisplay: String(s.statusDisplay || 'Accepted'),
      lang: String(s.lang || ''),
      matchedProblemId,
    });

    if (matchedProblemId !== undefined && !matchedMap.has(matchedProblemId)) {
      matchedMap.set(matchedProblemId, date);
    }
  }

  // Parse submission calendar (Unix epoch seconds -> YYYY-MM-DD -> count)
  const submissionCalendar: Record<string, number> = {};
  if (cal?.submissionCalendar) {
    try {
      const parsedCal =
        typeof cal.submissionCalendar === 'string'
          ? JSON.parse(cal.submissionCalendar)
          : cal.submissionCalendar;
      if (parsedCal && typeof parsedCal === 'object') {
        Object.entries(parsedCal as Record<string, unknown>).forEach(([epochStr, countVal]) => {
          const epoch = Number(epochStr);
          const count = Number(countVal);
          if (epoch > 0 && count > 0) {
            const dateStr = unixToLocalDate(epoch);
            submissionCalendar[dateStr] = (submissionCalendar[dateStr] || 0) + count;
          }
        });
      }
    } catch {
      warnings.push('Could not parse submission calendar JSON.');
    }
  }

  const newlyMatchedIds = Array.from(matchedMap.entries()).map(([id, date]) => ({ id, date }));

  const data: LeetCodeSyncData = {
    username: String(profile?.username || username),
    name: profile?.name || undefined,
    avatar: profile?.avatar || undefined,
    ranking: typeof profile?.ranking === 'number' ? profile.ranking : undefined,
    solvedProblem: Number(solved?.solvedProblem ?? solved?.totalSolved ?? 0),
    easySolved: Number(solved?.easySolved ?? 0),
    mediumSolved: Number(solved?.mediumSolved ?? 0),
    hardSolved: Number(solved?.hardSolved ?? 0),
    streak: typeof cal?.streak === 'number' ? cal.streak : undefined,
    totalActiveDays:
      typeof cal?.totalActiveDays === 'number' ? cal.totalActiveDays : undefined,
    submissionCalendar,
    recentSubmissions,
    lastSyncedAt: new Date().toISOString(),
    matchedCount: newlyMatchedIds.length,
  };

  return { data, newlyMatchedIds, warnings };
}
