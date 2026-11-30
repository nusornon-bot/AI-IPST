export interface DayActivityPoint {
  dateKey: string;
  weekdayShort: string;
  dayNum: number;
  isToday: boolean;
  active: boolean;
}

export interface WeekActivityPoint {
  weekStartKey: string;
  label: string;
  isCurrentWeek: boolean;
  active: boolean;
  daysLoggedCount: number;
}

export interface TeachingStreakStats {
  currentDailyStreak: number;
  bestDailyStreak: number;
  currentWeeklyStreak: number;
  bestWeeklyStreak: number;
  loggedToday: boolean;
  loggedThisWeek: boolean;
  totalActiveDays: number;
  totalActiveWeeks: number;
  lastLoggedDate: string | null;
  recent14Days: DayActivityPoint[];
  recent8Weeks: WeekActivityPoint[];
}

const THAI_WEEKDAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isValidDateKey(value: string): boolean {
  if (!DATE_KEY_REGEX.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const dt = parseLocalDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return toLocalDateKey(dt);
}

export function getWeekStartKey(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  // Monday as start of school week (0=Sun -> offset -6, 1=Mon -> 0, ..., 6=Sat -> -5)
  const day = dt.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  dt.setDate(dt.getDate() + diffToMonday);
  return toLocalDateKey(dt);
}

function diffCalendarDays(earlierKey: string, laterKey: string): number {
  const a = parseLocalDateKey(earlierKey);
  const b = parseLocalDateKey(laterKey);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / (24 * 60 * 60 * 1000));
}

export function normalizeDateKeys(rawDates: string[]): string[] {
  const unique = new Set<string>();
  for (const item of rawDates) {
    if (typeof item === 'string' && isValidDateKey(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique).sort();
}

export function formatThaiShortDate(dateKey: string): string {
  if (!isValidDateKey(dateKey)) return dateKey;
  const dt = parseLocalDateKey(dateKey);
  return dt.toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
  });
}

export function computeTeachingStreakStats(
  rawDates: string[],
  referenceDate: Date = new Date()
): TeachingStreakStats {
  const todayKey = toLocalDateKey(referenceDate);
  const currentWeekStart = getWeekStartKey(todayKey);

  // Ignore future dates when computing streaks
  const sortedDays = normalizeDateKeys(rawDates).filter((d) => d <= todayKey);
  const daySet = new Set(sortedDays);

  // Daily best streak
  let bestDailyStreak = 0;
  let runningDaily = 0;
  for (let i = 0; i < sortedDays.length; i++) {
    if (i === 0) {
      runningDaily = 1;
    } else if (diffCalendarDays(sortedDays[i - 1], sortedDays[i]) === 1) {
      runningDaily += 1;
    } else {
      runningDaily = 1;
    }
    if (runningDaily > bestDailyStreak) {
      bestDailyStreak = runningDaily;
    }
  }

  // Current daily streak (alive if logged today or yesterday)
  const loggedToday = daySet.has(todayKey);
  const yesterdayKey = shiftDateKey(todayKey, -1);
  let currentDailyStreak = 0;
  let dailyCursor: string | null = loggedToday
    ? todayKey
    : daySet.has(yesterdayKey)
    ? yesterdayKey
    : null;

  while (dailyCursor && daySet.has(dailyCursor)) {
    currentDailyStreak += 1;
    dailyCursor = shiftDateKey(dailyCursor, -1);
  }

  // Group into school weeks (Monday start)
  const weekCounts = new Map<string, number>();
  for (const d of sortedDays) {
    const wk = getWeekStartKey(d);
    weekCounts.set(wk, (weekCounts.get(wk) || 0) + 1);
  }
  const sortedWeeks = Array.from(weekCounts.keys()).sort();

  // Best weekly streak
  let bestWeeklyStreak = 0;
  let runningWeekly = 0;
  for (let i = 0; i < sortedWeeks.length; i++) {
    if (i === 0) {
      runningWeekly = 1;
    } else if (diffCalendarDays(sortedWeeks[i - 1], sortedWeeks[i]) === 7) {
      runningWeekly += 1;
    } else {
      runningWeekly = 1;
    }
    if (runningWeekly > bestWeeklyStreak) {
      bestWeeklyStreak = runningWeekly;
    }
  }

  // Current weekly streak (alive if logged this week or last week)
  const loggedThisWeek = weekCounts.has(currentWeekStart);
  const prevWeekStart = shiftDateKey(currentWeekStart, -7);
  let currentWeeklyStreak = 0;
  let weekCursor: string | null = loggedThisWeek
    ? currentWeekStart
    : weekCounts.has(prevWeekStart)
    ? prevWeekStart
    : null;

  while (weekCursor && weekCounts.has(weekCursor)) {
    currentWeeklyStreak += 1;
    weekCursor = shiftDateKey(weekCursor, -7);
  }

  // Recent 14 days cadence
  const recent14Days: DayActivityPoint[] = [];
  for (let offset = -13; offset <= 0; offset++) {
    const key = shiftDateKey(todayKey, offset);
    const dt = parseLocalDateKey(key);
    recent14Days.push({
      dateKey: key,
      weekdayShort: THAI_WEEKDAYS[dt.getDay()],
      dayNum: dt.getDate(),
      isToday: offset === 0,
      active: daySet.has(key),
    });
  }

  // Recent 8 weeks cadence
  const recent8Weeks: WeekActivityPoint[] = [];
  for (let wOffset = -7; wOffset <= 0; wOffset++) {
    const wkStart = shiftDateKey(currentWeekStart, wOffset * 7);
    const count = weekCounts.get(wkStart) || 0;
    recent8Weeks.push({
      weekStartKey: wkStart,
      label: wOffset === 0 ? 'สัปดาห์นี้' : formatThaiShortDate(wkStart),
      isCurrentWeek: wOffset === 0,
      active: count > 0,
      daysLoggedCount: count,
    });
  }

  return {
    currentDailyStreak,
    bestDailyStreak,
    currentWeeklyStreak,
    bestWeeklyStreak,
    loggedToday,
    loggedThisWeek,
    totalActiveDays: sortedDays.length,
    totalActiveWeeks: sortedWeeks.length,
    lastLoggedDate: sortedDays.length > 0 ? sortedDays[sortedDays.length - 1] : null,
    recent14Days,
    recent8Weeks,
  };
}
