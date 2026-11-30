import React, { useState, useMemo } from 'react';
import {
  Award,
  Trophy,
  CheckCircle2,
  Clock,
  Lock,
  Printer,
  FileText,
  Sparkles,
  Cpu,
  Cog,
  Grid,
  Leaf,
  Shapes,
  Scale,
  GitFork,
  Eye,
  ShieldCheck,
  Footprints,
  Languages,
  PenTool,
  Camera,
  PawPrint,
  Gift,
  BookOpenCheck,
  Star,
  Flame,
  CalendarCheck2,
  Plus,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ACTIVITIES } from '../data/curriculumData';
import {
  ACTIVITY_MILESTONE_BADGES,
  ActivityMilestoneBadge,
  BadgeIconKey,
  BadgeTheme,
  BadgeTier,
  getTeacherRank,
} from '../data/teacherBadgesData';
import {
  ActivityProgressRecord,
  LessonPlannerSettings,
  TeachingStatus,
} from '../utils/storage';
import {
  computeTeachingStreakStats,
  formatThaiShortDate,
  toLocalDateKey,
} from '../utils/streak';

interface TeacherBadgesSectionProps {
  progressMap: Record<number, ActivityProgressRecord>;
  plannerSettings: LessonPlannerSettings;
  teachingActivityDates: string[];
  onUpdateStatus?: (activityId: number, status: TeachingStatus) => void;
  onGoToPlanner?: (activityId: number, viewMode?: 'plan' | 'knowledge') => void;
  onToggleStreakDate?: (dateKey: string) => void;
}

type BadgeFilter = 'all' | 'earned' | 'locked' | BadgeTier;
type StreakCadenceMode = 'weekly' | 'daily';

const ICON_MAP: Record<BadgeIconKey, React.ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  cog: Cog,
  grid: Grid,
  leaf: Leaf,
  shapes: Shapes,
  scale: Scale,
  gitfork: GitFork,
  eye: Eye,
  shield: ShieldCheck,
  footprints: Footprints,
  languages: Languages,
  pen: PenTool,
  camera: Camera,
  paw: PawPrint,
  gift: Gift,
};

const THEME_STYLES: Record<
  BadgeTheme,
  {
    ringStroke: string;
    fillBg: string;
    iconColor: string;
    cardBorder: string;
    labelText: string;
  }
> = {
  indigo: {
    ringStroke: '#4f46e5',
    fillBg: '#eef2ff',
    iconColor: 'text-indigo-700',
    cardBorder: 'border-indigo-200',
    labelText: 'text-indigo-700',
  },
  emerald: {
    ringStroke: '#059669',
    fillBg: '#ecfdf5',
    iconColor: 'text-emerald-700',
    cardBorder: 'border-emerald-200',
    labelText: 'text-emerald-700',
  },
  amber: {
    ringStroke: '#d97706',
    fillBg: '#fffbeb',
    iconColor: 'text-amber-700',
    cardBorder: 'border-amber-200',
    labelText: 'text-amber-700',
  },
  sky: {
    ringStroke: '#0284c7',
    fillBg: '#f0f9ff',
    iconColor: 'text-sky-700',
    cardBorder: 'border-sky-200',
    labelText: 'text-sky-700',
  },
  violet: {
    ringStroke: '#7c3aed',
    fillBg: '#f5f3ff',
    iconColor: 'text-violet-700',
    cardBorder: 'border-violet-200',
    labelText: 'text-violet-700',
  },
  rose: {
    ringStroke: '#e11d48',
    fillBg: '#fff1f2',
    iconColor: 'text-rose-700',
    cardBorder: 'border-rose-200',
    labelText: 'text-rose-700',
  },
};

function BadgeMedallion({
  badge,
  status,
}: {
  badge: ActivityMilestoneBadge;
  status: TeachingStatus;
}) {
  const Icon = ICON_MAP[badge.iconKey];
  const palette = THEME_STYLES[badge.theme];
  const isEarned = status === 'completed';
  const isInProgress = status === 'in_progress';

  return (
    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
      <svg
        viewBox="0 0 64 64"
        className="w-16 h-16"
        aria-hidden="true"
      >
        <polygon
          points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
          fill={isEarned ? palette.fillBg : isInProgress ? '#fffbeb' : '#f8fafc'}
          stroke={isEarned ? palette.ringStroke : isInProgress ? '#f59e0b' : '#cbd5e1'}
          strokeWidth={isEarned ? '2.5' : '1.75'}
          strokeDasharray={isInProgress ? '4 3' : undefined}
        />
        {isEarned && (
          <polygon
            points="32,8 52,19.5 52,44.5 32,56 12,44.5 12,19.5"
            fill="none"
            stroke={palette.ringStroke}
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon
          className={`w-6 h-6 ${
            isEarned
              ? palette.iconColor
              : isInProgress
              ? 'text-amber-600'
              : 'text-slate-400'
          }`}
        />
      </div>
    </div>
  );
}

export function TeacherBadgesSection({
  progressMap,
  plannerSettings,
  teachingActivityDates,
  onUpdateStatus,
  onGoToPlanner,
  onToggleStreakDate,
}: TeacherBadgesSectionProps) {
  const [filter, setFilter] = useState<BadgeFilter>('all');
  const [streakMode, setStreakMode] = useState<StreakCadenceMode>('weekly');
  const [customLogDate, setCustomLogDate] = useState<string>(() => toLocalDateKey(new Date()));
  const [recentUnlock, setRecentUnlock] = useState<ActivityMilestoneBadge | null>(null);

  const todayKey = toLocalDateKey(new Date());

  const streakStats = useMemo(
    () => computeTeachingStreakStats(teachingActivityDates),
    [teachingActivityDates]
  );

  const stats = useMemo(() => {
    const completedIds = new Set<number>();
    const inProgressIds = new Set<number>();
    let completedHours = 0;
    let reflectedCount = 0;

    for (const act of ACTIVITIES) {
      const rec = progressMap[act.id];
      if (rec?.status === 'completed') {
        completedIds.add(act.id);
        completedHours += act.hours;
      } else if (rec?.status === 'in_progress') {
        inProgressIds.add(act.id);
      }
      if (
        rec &&
        (rec.postNoteSuccess?.trim() ||
          rec.postNoteIssue?.trim() ||
          rec.postNoteSuggestion?.trim())
      ) {
        reflectedCount += 1;
      }
    }

    const foundationDone = [1, 2, 3, 4, 5].filter((id) => completedIds.has(id)).length;
    const reasoningDone = [6, 7, 8, 9, 10].filter((id) => completedIds.has(id)).length;
    const appliedDone = [11, 12, 13, 14, 15].filter((id) => completedIds.has(id)).length;

    return {
      completedIds,
      inProgressIds,
      completedCount: completedIds.size,
      inProgressCount: inProgressIds.size,
      completedHours,
      totalHours: ACTIVITIES.reduce((sum, a) => sum + a.hours, 0),
      reflectedCount,
      foundationDone,
      reasoningDone,
      appliedDone,
    };
  }, [progressMap]);

  const rank = useMemo(() => getTeacherRank(stats.completedCount), [stats.completedCount]);

  const specialHonors = useMemo(
    () => [
      {
        id: 'first-step',
        title: 'ก้าวแรกสู่ห้องเรียน AI',
        criteria: 'สอนเสร็จอย่างน้อย 1 กิจกรรม',
        current: Math.min(1, stats.completedCount),
        target: 1,
        unlocked: stats.completedCount >= 1,
        icon: Star,
      },
      {
        id: 'foundation-master',
        title: 'ผู้วางรากฐาน AI ครบชุด',
        criteria: 'สอนครบกิจกรรมที่ 1–5 (14 ชม.)',
        current: stats.foundationDone,
        target: 5,
        unlocked: stats.foundationDone === 5,
        icon: Cpu,
      },
      {
        id: 'reasoning-master',
        title: 'ผู้เชี่ยวชาญตรรกะและโมเดล',
        criteria: 'สอนครบกิจกรรมที่ 6–10 (16 ชม.)',
        current: stats.reasoningDone,
        target: 5,
        unlocked: stats.reasoningDone === 5,
        icon: GitFork,
      },
      {
        id: 'applied-master',
        title: 'ผู้นำประยุกต์ AI สร้างสรรค์',
        criteria: 'สอนครบกิจกรรมที่ 11–15 (10 ชม.)',
        current: stats.appliedDone,
        target: 5,
        unlocked: stats.appliedDone === 5,
        icon: Sparkles,
      },
      {
        id: 'daily-streak-3',
        title: 'ครูสม่ำเสมอ 3 วันติด',
        criteria: 'บันทึกความคืบหน้าการสอนต่อเนื่องอย่างน้อย 3 วัน',
        current: Math.min(3, streakStats.bestDailyStreak),
        target: 3,
        unlocked: streakStats.bestDailyStreak >= 3,
        icon: Flame,
      },
      {
        id: 'weekly-streak-4',
        title: 'ครูต่อเนื่อง 4 สัปดาห์ติด',
        criteria: 'บันทึกความคืบหน้าการสอนต่อเนื่องอย่างน้อย 4 สัปดาห์',
        current: Math.min(4, streakStats.bestWeeklyStreak),
        target: 4,
        unlocked: streakStats.bestWeeklyStreak >= 4,
        icon: CalendarCheck2,
      },
      {
        id: 'reflective-educator',
        title: 'ครูนักบันทึกผลหลังสอนดีเด่น',
        criteria: 'เขียนบันทึกผลหลังสอนอย่างน้อย 5 กิจกรรม',
        current: Math.min(5, stats.reflectedCount),
        target: 5,
        unlocked: stats.reflectedCount >= 5,
        icon: BookOpenCheck,
      },
      {
        id: 'curriculum-grandmaster',
        title: 'ครูต้นแบบหลักสูตร AI ป.4–6',
        criteria: 'สอนครบทั้ง 15 กิจกรรม (40 ชั่วโมงเต็ม)',
        current: stats.completedCount,
        target: 15,
        unlocked: stats.completedCount === 15,
        icon: Trophy,
      },
    ],
    [stats, streakStats.bestDailyStreak, streakStats.bestWeeklyStreak]
  );

  const unlockedHonorsCount = specialHonors.filter((h) => h.unlocked).length;

  const filteredBadges = useMemo(() => {
    return ACTIVITY_MILESTONE_BADGES.filter((badge) => {
      const status = progressMap[badge.activityId]?.status || 'not_started';
      if (filter === 'earned') return status === 'completed';
      if (filter === 'locked') return status !== 'completed';
      if (filter === 'foundation' || filter === 'reasoning' || filter === 'applied') {
        return badge.tier === filter;
      }
      return true;
    });
  }, [filter, progressMap]);

  const handleSetStatus = (badge: ActivityMilestoneBadge, nextStatus: TeachingStatus) => {
    if (!onUpdateStatus) return;
    const prevStatus = progressMap[badge.activityId]?.status || 'not_started';
    onUpdateStatus(badge.activityId, nextStatus);

    if (nextStatus === 'completed' && prevStatus !== 'completed') {
      setRecentUnlock(badge);
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 },
      });
    } else if (recentUnlock?.activityId === badge.activityId && nextStatus !== 'completed') {
      setRecentUnlock(null);
    }
  };

  const completionPct = Math.round((stats.completedCount / ACTIVITIES.length) * 100);

  return (
    <div className="space-y-6">
      {/* Screen-only Summary & Rank Banner */}
      <div className="print:hidden bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">
                ระดับความก้าวหน้าครูผู้สอน · {rank.englishTitle}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">{rank.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {rank.nextThreshold !== null
                  ? `สอนสำเร็จอีก ${rank.nextThreshold - stats.completedCount} กิจกรรม เพื่อเลื่อนสู่ระดับถัดไป`
                  : 'ยอดเยี่ยม! คุณครูจัดกิจกรรมการเรียนรู้ครบทั้ง 15 กิจกรรม 40 ชั่วโมงตามหลักสูตร สสวท. แล้ว'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 self-start lg:self-auto transition whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>พิมพ์ใบสรุปเหรียญรางวัล (วPA / PDF)</span>
          </button>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 tabular-nums">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-xs text-slate-500">เหรียญกิจกรรมที่ได้รับ</div>
            <div className="text-xl font-bold font-mono text-indigo-700 mt-0.5">
              {stats.completedCount}/15
            </div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-xs text-slate-500">เกียรติบัตรพิเศษ</div>
            <div className="text-xl font-bold font-mono text-emerald-700 mt-0.5">
              {unlockedHonorsCount}/{specialHonors.length}
            </div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-xs text-slate-500">ชั่วโมงสอนสะสม</div>
            <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">
              {stats.completedHours}/{stats.totalHours} ชม.
            </div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-xs text-slate-500">บันทึกผลหลังสอนแล้ว</div>
            <div className="text-xl font-bold font-mono text-amber-700 mt-0.5">
              {stats.reflectedCount}/15 บท
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="font-semibold text-slate-700">ความคืบหน้าการปลดล็อกเหรียญหลักสูตร</span>
            <span className="font-mono font-bold text-indigo-700">
              {completionPct}% ({stats.inProgressCount} กำลังสอน)
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/70">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        {/* Recent Unlock Toast */}
        {recentUnlock && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs sm:text-sm text-emerald-950">
                <strong>ปลดล็อกเหรียญรางวัลสำเร็จ!</strong> คุณครูได้รับเหรียญ{' '}
                <strong>
                  {recentUnlock.badgeCode}: {recentUnlock.title}
                </strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRecentUnlock(null)}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
            >
              รับทราบ
            </button>
          </div>
        )}
      </div>

      {/* Teaching Streak Tracker */}
      <div className="print:hidden bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                streakStats.currentWeeklyStreak > 0 || streakStats.currentDailyStreak > 0
                  ? 'bg-amber-50 border-amber-200 text-amber-600'
                  : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
            >
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">
                Teaching Streak · สถิติความสม่ำเสมอในการบันทึกผลการสอน
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                {streakMode === 'weekly'
                  ? `สอนต่อเนื่อง ${streakStats.currentWeeklyStreak} สัปดาห์ติดต่อกัน`
                  : `บันทึกต่อเนื่อง ${streakStats.currentDailyStreak} วันติดต่อกัน`}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                นับอัตโนมัติทุกครั้งที่คุณครูอัปเดตสถานะการสอนหรือเขียนบันทึกหลังสอนในกิจกรรมใดก็ได้
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setStreakMode('weekly')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap shrink-0 ${
                  streakMode === 'weekly'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                รายสัปดาห์ ({streakStats.currentWeeklyStreak} สัปดาห์)
              </button>
              <button
                type="button"
                onClick={() => setStreakMode('daily')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap shrink-0 ${
                  streakMode === 'daily'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                รายวัน ({streakStats.currentDailyStreak} วัน)
              </button>
            </div>

            {onToggleStreakDate && (
              <button
                type="button"
                onClick={() => {
                  if (!streakStats.loggedToday) {
                    onToggleStreakDate(todayKey);
                  }
                }}
                disabled={streakStats.loggedToday}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                  streakStats.loggedToday
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 cursor-default'
                    : 'bg-amber-600 hover:bg-amber-700 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{streakStats.loggedToday ? 'บันทึกวันนี้แล้ว' : 'เช็กอินการสอนวันนี้'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Streak KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 tabular-nums">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-[11px] text-slate-500">สถิติรายสัปดาห์ปัจจุบัน</div>
            <div className="text-lg font-bold font-mono text-amber-700 mt-0.5">
              {streakStats.currentWeeklyStreak} สัปดาห์
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              สูงสุด {streakStats.bestWeeklyStreak} สัปดาห์
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-[11px] text-slate-500">สถิติรายวันปัจจุบัน</div>
            <div className="text-lg font-bold font-mono text-indigo-700 mt-0.5">
              {streakStats.currentDailyStreak} วัน
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              สูงสุด {streakStats.bestDailyStreak} วัน
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-[11px] text-slate-500">วันและสัปดาห์ที่สอนรวม</div>
            <div className="text-lg font-bold font-mono text-slate-900 mt-0.5">
              {streakStats.totalActiveDays} วัน · {streakStats.totalActiveWeeks} สัปดาห์
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              ล่าสุด:{' '}
              {streakStats.lastLoggedDate
                ? formatThaiShortDate(streakStats.lastLoggedDate)
                : 'ยังไม่มีบันทึก'}
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
            <div className="text-[11px] text-slate-500">สถานะรอบปัจจุบัน</div>
            <div
              className={`text-sm font-bold mt-1 flex items-center gap-1.5 ${
                streakMode === 'weekly'
                  ? streakStats.loggedThisWeek
                    ? 'text-emerald-700'
                    : 'text-slate-600'
                  : streakStats.loggedToday
                  ? 'text-emerald-700'
                  : 'text-slate-600'
              }`}
            >
              {streakMode === 'weekly' ? (
                streakStats.loggedThisWeek ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>สัปดาห์นี้บันทึกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>รอบันทึกสัปดาห์นี้</span>
                  </>
                )
              ) : streakStats.loggedToday ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>วันนี้บันทึกแล้ว</span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>รอบันทึกวันนี้</span>
                </>
              )}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {streakMode === 'weekly'
                ? 'นับสัปดาห์เรียน (จันทร์–อาทิตย์)'
                : 'นับวันปฏิทินติดต่อกัน'}
            </div>
          </div>
        </div>

        {/* Cadence Visualizer */}
        {streakMode === 'weekly' ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-700">
                ความสม่ำเสมอรายสัปดาห์ย้อนหลัง 8 สัปดาห์
              </span>
              <span className="text-[11px] text-slate-500">
                แต่ละช่องแสดงจำนวนวันที่บันทึกความคืบหน้าในสัปดาห์นั้น
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 tabular-nums">
              {streakStats.recent8Weeks.map((wk) => (
                <div
                  key={wk.weekStartKey}
                  className={`p-2.5 rounded-xl border text-center transition-colors ${
                    wk.active
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : wk.isCurrentWeek
                      ? 'bg-indigo-50/40 border-indigo-200 border-dashed text-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="text-[11px] font-medium truncate">{wk.label}</div>
                  <div className="mt-1.5 flex items-center justify-center gap-1 font-mono text-xs font-bold">
                    {wk.active ? (
                      <>
                        <Flame className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{wk.daysLoggedCount} วัน</span>
                      </>
                    ) : (
                      <span>0 วัน</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-700">
                ปฏิทินการบันทึกความคืบหน้าย้อนหลัง 14 วัน
              </span>
              <span className="text-[11px] text-slate-500">
                คลิกวันที่ในแถบด้านล่างเพื่อบันทึกหรือยกเลิกวันที่สอนย้อนหลังได้
              </span>
            </div>
            <div className="grid grid-cols-7 lg:grid-cols-14 gap-1.5 tabular-nums">
              {streakStats.recent14Days.map((day) => (
                <button
                  key={day.dateKey}
                  type="button"
                  onClick={() => onToggleStreakDate?.(day.dateKey)}
                  title={`${formatThaiShortDate(day.dateKey)} — ${
                    day.active ? 'บันทึกแล้ว (คลิกเพื่อยกเลิก)' : 'คลิกเพื่อบันทึกวันที่สอน'
                  }`}
                  className={`p-2 rounded-xl border text-center transition flex flex-col items-center justify-center gap-0.5 ${
                    day.active
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : day.isToday
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-900 hover:bg-indigo-100'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] opacity-80">{day.weekdayShort}</span>
                  <span className="font-mono text-xs font-bold">{day.dayNum}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Back-date Teaching Session Log */}
        {onToggleStreakDate && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-600">
              สอนในห้องเรียนวันอื่นแล้วต้องการบันทึกย้อนหลังลงสถิติ?
            </span>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customLogDate && customLogDate <= todayKey) {
                  if (!teachingActivityDates.includes(customLogDate)) {
                    onToggleStreakDate(customLogDate);
                  }
                }
              }}
              className="flex items-center gap-2"
            >
              <input
                type="date"
                value={customLogDate}
                max={todayKey}
                onChange={(e) => setCustomLogDate(e.target.value)}
                aria-label="เลือกวันที่สอนย้อนหลัง"
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>เพิ่มวันที่สอน</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Special Cumulative Honors */}
      <div className="print:hidden bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            เกียรติบัตรความสำเร็จสะสม (Curriculum Honors)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            ปลดล็อกอัตโนมัติเมื่อคุณครูสอนครบแต่ละกลุ่มสาระหรือบันทึกผลหลังสอนตามเป้าหมาย
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {specialHonors.map((honor) => {
            const HonorIcon = honor.icon;
            const pct = Math.round((honor.current / honor.target) * 100);
            return (
              <div
                key={honor.id}
                className={`p-4 rounded-xl border transition-colors ${
                  honor.unlocked
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                        honor.unlocked
                          ? 'bg-amber-100 border-amber-300 text-amber-800'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <HonorIcon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-slate-900">{honor.title}</div>
                      <div className="text-[11px] text-slate-600">{honor.criteria}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/70 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] tabular-nums">
                    <span
                      className={`font-semibold flex items-center gap-1 ${
                        honor.unlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {honor.unlocked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>ปลดล็อกแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>กำลังสะสม</span>
                        </>
                      )}
                    </span>
                    <span className="font-mono font-semibold text-slate-700">
                      {honor.current}/{honor.target}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        honor.unlocked ? 'bg-emerald-600' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 15 Activity Milestone Badges */}
      <div className="print:hidden space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              เหรียญรางวัลประจำกิจกรรม (15 กิจกรรม)
            </h3>
            <p className="text-xs text-slate-500">
              คลิกอัปเดตสถานะการสอนเพื่อปลดล็อกเหรียญของแต่ละบทเรียนได้ทันที หรือไปเปิดแผนการสอนเพื่อบันทึกผลหลังสอน
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs">
            {(
              [
                { id: 'all', label: `ทั้งหมด (15)` },
                { id: 'earned', label: `ได้รับแล้ว (${stats.completedCount})` },
                { id: 'locked', label: `ยังไม่ปลดล็อก (${15 - stats.completedCount})` },
                { id: 'foundation', label: 'บทที่ 1–5' },
                { id: 'reasoning', label: 'บทที่ 6–10' },
                { id: 'applied', label: 'บทที่ 11–15' },
              ] as { id: BadgeFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold transition whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredBadges.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <Award className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="text-sm font-semibold text-slate-700">
              ไม่พบเหรียญรางวัลในหมวดหมู่ที่เลือก
            </div>
            <p className="text-xs text-slate-500">
              ลองเลือกตัวกรอง &quot;ทั้งหมด&quot; หรือกดทำเครื่องหมายว่าสอนเสร็จแล้วในกิจกรรมที่สอนจบเพื่อรับเหรียญแรก
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBadges.map((badge) => {
              const activity = ACTIVITIES.find((a) => a.id === badge.activityId);
              const record = progressMap[badge.activityId];
              const status: TeachingStatus = record?.status || 'not_started';
              const isEarned = status === 'completed';
              const isInProgress = status === 'in_progress';
              const palette = THEME_STYLES[badge.theme];
              const hasReflection = Boolean(
                record?.postNoteSuccess?.trim() ||
                  record?.postNoteIssue?.trim() ||
                  record?.postNoteSuggestion?.trim()
              );

              return (
                <div
                  key={badge.activityId}
                  className={`bg-white rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isEarned
                      ? palette.cardBorder
                      : isInProgress
                      ? 'border-amber-200'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3.5">
                      <BadgeMedallion badge={badge} status={status} />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                          <span className="font-mono font-semibold text-slate-700">
                            {badge.badgeCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            กิจกรรมที่ {badge.activityId} ({activity?.hours || 0} ชม.)
                          </span>
                        </div>
                        <h4
                          className={`text-sm font-bold leading-snug ${
                            isEarned ? 'text-slate-900' : 'text-slate-700'
                          }`}
                        >
                          {badge.title}
                        </h4>
                        <div className="text-[11px] text-slate-500 truncate">
                          {activity?.title} · {badge.englishTitle}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {badge.milestoneSummary}
                    </p>

                    {/* Explicit Status Line (dual-coded with icon + text, no static pill) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-slate-100">
                      {isEarned ? (
                        <span className="font-semibold text-emerald-700 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>ได้รับเหรียญรางวัลแล้ว</span>
                        </span>
                      ) : isInProgress ? (
                        <span className="font-semibold text-amber-700 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>กำลังดำเนินการสอน</span>
                        </span>
                      ) : (
                        <span className="font-medium text-slate-500 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>ยังไม่ปลดล็อก</span>
                        </span>
                      )}

                      <span className="text-[11px] text-slate-500">
                        {record?.classroom ? `ห้อง ${record.classroom}` : badge.tierLabel}
                        {hasReflection ? ' · มีบันทึกหลังสอน' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Actions */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    {onUpdateStatus && (
                      <div className="flex items-center gap-1.5">
                        {!isEarned ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleSetStatus(badge, 'completed')}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition whitespace-nowrap"
                            >
                              สอนเสร็จและรับเหรียญ
                            </button>
                            {!isInProgress && (
                              <button
                                type="button"
                                onClick={() => handleSetStatus(badge, 'in_progress')}
                                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition whitespace-nowrap"
                              >
                                กำลังสอน
                              </button>
                            )}
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetStatus(badge, 'in_progress')}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-medium transition whitespace-nowrap"
                          >
                            ปรับสถานะกลับ
                          </button>
                        )}
                      </div>
                    )}

                    {onGoToPlanner && (
                      <button
                        type="button"
                        onClick={() => onGoToPlanner(badge.activityId, 'plan')}
                        className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 whitespace-nowrap ml-auto"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>แผนการสอน</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Printable A4 Teacher Milestone Record / Portfolio Certificate */}
      <div className="hidden print:block bg-white text-slate-900 font-['Sarabun',sans-serif] space-y-5">
        <div className="text-center border-b-2 border-slate-800 pb-4 space-y-1">
          <h1 className="text-xl font-bold">
            รายงานความก้าวหน้าและเหรียญรางวัลการจัดการเรียนรู้ (Teacher Milestones)
          </h1>
          <div className="text-sm font-semibold text-slate-800">
            รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ (AI) ป.4–6 (สสวท.)
          </div>
          <div className="text-xs text-slate-700 pt-1">
            {plannerSettings.schoolName} · ครูผู้สอน: {plannerSettings.teacherName} · ระดับชั้น{' '}
            {plannerSettings.gradeLevel} · {plannerSettings.semester} ปีการศึกษา{' '}
            {plannerSettings.academicYear}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2.5 text-center text-xs border border-slate-300 rounded-lg p-3 tabular-nums">
          <div>
            <div className="text-slate-600">ระดับความก้าวหน้า</div>
            <div className="font-bold text-sm mt-0.5">{rank.title}</div>
          </div>
          <div>
            <div className="text-slate-600">เหรียญกิจกรรม</div>
            <div className="font-bold text-sm font-mono mt-0.5">{stats.completedCount} / 15</div>
          </div>
          <div>
            <div className="text-slate-600">ชั่วโมงสอนสะสม</div>
            <div className="font-bold text-sm font-mono mt-0.5">
              {stats.completedHours} / {stats.totalHours} ชม.
            </div>
          </div>
          <div>
            <div className="text-slate-600">เกียรติบัตรสะสม</div>
            <div className="font-bold text-sm font-mono mt-0.5">
              {unlockedHonorsCount} / {specialHonors.length}
            </div>
          </div>
          <div>
            <div className="text-slate-600">Teaching Streak</div>
            <div className="font-bold text-sm font-mono mt-0.5">
              {streakStats.currentWeeklyStreak} สัปดาห์ · {streakStats.currentDailyStreak} วัน
            </div>
          </div>
        </div>

        <table className="w-full text-left border-collapse text-xs tabular-nums">
          <thead>
            <tr className="border-y border-slate-400 bg-slate-100">
              <th className="py-2 px-2 font-bold w-16 text-center">รหัส</th>
              <th className="py-2 px-2 font-bold">เหรียญรางวัล & กิจกรรม</th>
              <th className="py-2 px-2 font-bold w-16 text-center">เวลา</th>
              <th className="py-2 px-2 font-bold w-24 text-center">ห้องเรียน</th>
              <th className="py-2 px-2 font-bold w-28 text-center">สถานะเหรียญ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ACTIVITY_MILESTONE_BADGES.map((badge) => {
              const act = ACTIVITIES.find((a) => a.id === badge.activityId);
              const rec = progressMap[badge.activityId];
              const st = rec?.status || 'not_started';
              return (
                <tr key={badge.activityId} className="print:avoid-break">
                  <td className="py-1.5 px-2 text-center font-mono font-semibold">
                    {badge.badgeCode}
                  </td>
                  <td className="py-1.5 px-2">
                    <span className="font-bold">{badge.title}</span> — กิจกรรมที่ {badge.activityId}:{' '}
                    {act?.title}
                  </td>
                  <td className="py-1.5 px-2 text-center font-mono">{act?.hours} ชม.</td>
                  <td className="py-1.5 px-2 text-center">{rec?.classroom || '-'}</td>
                  <td className="py-1.5 px-2 text-center font-semibold">
                    {st === 'completed'
                      ? 'ได้รับเหรียญแล้ว'
                      : st === 'in_progress'
                      ? 'กำลังสอน'
                      : 'ยังไม่ปลดล็อก'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="grid grid-cols-2 gap-8 pt-6 text-center text-xs print:avoid-break">
          <div>
            <p>ลงชื่อ......................................................ผู้สอน</p>
            <p className="mt-1">({plannerSettings.teacherName})</p>
            <p className="text-slate-600">ตำแหน่ง ครูผู้สอน</p>
          </div>
          <div>
            <p>ลงชื่อ......................................................ผู้รับรอง</p>
            <p className="mt-1">(........................................................)</p>
            <p className="text-slate-600">ตำแหน่ง ผู้อำนวยการสถานศึกษา</p>
          </div>
        </div>
      </div>
    </div>
  );
}
