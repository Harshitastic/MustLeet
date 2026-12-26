export function getTodayStr(): string {
  const d = new Date();
  return formatLocalDate(d);
}

export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(dateStr: string, days: number): string {
  const d = parseLocalDate(dateStr);
  d.setDate(d.getDate() + days);
  return formatLocalDate(d);
}

export function diffDays(fromStr: string, toStr: string): number {
  const a = parseLocalDate(fromStr);
  const b = parseLocalDate(toStr);
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function formatShortDate(dateStr: string): string {
  const d = parseLocalDate(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatRelativeDate(dateStr: string): string {
  const today = getTodayStr();
  const diff = diffDays(today, dateStr);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff < -1) return `${Math.abs(diff)}d overdue`;
  if (diff <= 7) return `In ${diff}d`;
  return formatShortDate(dateStr);
}

export function generateHeatmapDays(weeks = 24): {
  date: string;
  dayOfWeek: number;
  monthLabel?: string;
}[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // End on Saturday of the current week so columns are full Sun..Sat
  const endDay = new Date(today);
  const totalDays = weeks * 7;
  const startDay = new Date(endDay);
  startDay.setDate(endDay.getDate() - (totalDays - 1));
  // Align start to Sunday
  startDay.setDate(startDay.getDate() - startDay.getDay());

  const days: { date: string; dayOfWeek: number; monthLabel?: string }[] = [];
  let lastMonth = -1;
  const cursor = new Date(startDay);

  while (cursor <= endDay) {
    const m = cursor.getMonth();
    const dayOfWeek = cursor.getDay();
    const entry: { date: string; dayOfWeek: number; monthLabel?: string } = {
      date: formatLocalDate(cursor),
      dayOfWeek,
    };
    if (dayOfWeek === 0 && m !== lastMonth) {
      entry.monthLabel = cursor.toLocaleDateString('en-US', { month: 'short' });
      lastMonth = m;
    }
    days.push(entry);
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
