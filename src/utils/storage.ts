import { DEFAULT_THEME_ID, ThemeId, getAppThemeById } from '../data/themesData';

export type TeachingStatus = 'not_started' | 'in_progress' | 'completed';

export interface ActivityProgressRecord {
  status: TeachingStatus;
  taughtDate?: string;
  classroom?: string;
  postNoteSuccess?: string;
  postNoteIssue?: string;
  postNoteSuggestion?: string;
}

export interface CustomLessonOverride {
  learningOutcome?: string;
  keyConcept?: string;
  objectives?: string[];
  materials?: string[];
  assessmentCriteria?: string;
}

export interface LessonPlannerSettings {
  schoolName: string;
  teacherName: string;
  gradeLevel: string;
  semester: string;
  academicYear: string;
}

export type RubricGrade = 'excellent' | 'good' | 'fair' | '';

export interface WorksheetRubricRecord {
  grade: RubricGrade;
  comment: string;
  updatedAt: string;
}

export interface QuizScoreRecord {
  id: string;
  date: string;
  modeLabel: string;
  score: number;
  total: number;
}

const KEYS = {
  PROGRESS: 'ipst_ai_teacher_progress_v1',
  PLANNER_SETTINGS: 'ipst_ai_planner_settings_v1',
  PLANNER_OVERRIDES: 'ipst_ai_planner_overrides_v1',
  WORKSHEET_ANSWERS: 'ipst_ai_worksheet_answers_v1',
  WORKSHEET_RUBRICS: 'ipst_ai_worksheet_rubrics_v1',
  QUIZ_HISTORY: 'ipst_ai_quiz_history_v1',
  STUDENTS: 'ipst_ai_students_v1',
  PACING_PLAN: 'ipst_ai_pacing_plan_v1',
  PDF_EXTERNAL_URL: 'ipst_ai_pdf_external_url_v1',
  TEACHING_STREAK_LOGS: 'ipst_ai_teaching_streak_logs_v1',
  APP_THEME: 'ipst_ai_app_theme_v1',
} as const;

export type CompetencyLevel = '' | 'excellent' | 'good' | 'pass';

export interface StudentRecord {
  id: string;
  studentNo: number;
  name: string;
  classroom: string;
  submittedWorksheets: Record<string, boolean>;
  midtermScore?: string;
  finalScore?: string;
  competencyLevel: CompetencyLevel;
  note?: string;
}

export interface PacingPlanItem {
  activityId: number;
  semester: '1' | '2';
  startWeek: number;
  endWeek: number;
  scheduledDate?: string;
  note?: string;
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadProgressMap(): Record<number, ActivityProgressRecord> {
  return safeRead<Record<number, ActivityProgressRecord>>(KEYS.PROGRESS, {});
}

export function saveProgressMap(data: Record<number, ActivityProgressRecord>): void {
  safeWrite(KEYS.PROGRESS, data);
}

export function loadPlannerSettings(): LessonPlannerSettings {
  return safeRead<LessonPlannerSettings>(KEYS.PLANNER_SETTINGS, {
    schoolName: 'โรงเรียนอนุบาลและประถมศึกษาตัวอย่าง',
    teacherName: 'ครูผู้สอนวิทยาศาสตร์และเทคโนโลยี',
    gradeLevel: 'ประถมศึกษาปีที่ 5',
    semester: 'ภาคเรียนที่ 1',
    academicYear: '2569',
  });
}

export function savePlannerSettings(settings: LessonPlannerSettings): void {
  safeWrite(KEYS.PLANNER_SETTINGS, settings);
}

export function loadLessonOverrides(): Record<number, CustomLessonOverride> {
  return safeRead<Record<number, CustomLessonOverride>>(KEYS.PLANNER_OVERRIDES, {});
}

export function saveLessonOverrides(data: Record<number, CustomLessonOverride>): void {
  safeWrite(KEYS.PLANNER_OVERRIDES, data);
}

export function loadWorksheetAnswers(): Record<string, string> {
  return safeRead<Record<string, string>>(KEYS.WORKSHEET_ANSWERS, {});
}

export function saveWorksheetAnswers(data: Record<string, string>): void {
  safeWrite(KEYS.WORKSHEET_ANSWERS, data);
}

export function loadWorksheetRubrics(): Record<string, WorksheetRubricRecord> {
  return safeRead<Record<string, WorksheetRubricRecord>>(KEYS.WORKSHEET_RUBRICS, {});
}

export function saveWorksheetRubrics(data: Record<string, WorksheetRubricRecord>): void {
  safeWrite(KEYS.WORKSHEET_RUBRICS, data);
}

export function loadQuizHistory(): QuizScoreRecord[] {
  return safeRead<QuizScoreRecord[]>(KEYS.QUIZ_HISTORY, []);
}

export function saveQuizHistory(history: QuizScoreRecord[]): void {
  safeWrite(KEYS.QUIZ_HISTORY, history.slice(0, 20));
}

export function loadStudents(): StudentRecord[] {
  return safeRead<StudentRecord[]>(KEYS.STUDENTS, []);
}

export function saveStudents(students: StudentRecord[]): void {
  safeWrite(KEYS.STUDENTS, students);
}

export function generateDefaultPacingPlan(
  activities: { id: number; hours: number }[]
): PacingPlanItem[] {
  let currentSemester: '1' | '2' = '1';
  let currentWeek = 1;
  const plan: PacingPlanItem[] = [];

  for (const act of activities) {
    const duration = Math.max(1, act.hours);
    if (currentSemester === '1' && currentWeek + duration - 1 > 20) {
      currentSemester = '2';
      currentWeek = 1;
    }
    const startWeek = currentWeek;
    const endWeek = Math.min(20, startWeek + duration - 1);
    plan.push({
      activityId: act.id,
      semester: currentSemester,
      startWeek,
      endWeek,
      scheduledDate: '',
      note: '',
    });
    currentWeek = endWeek + 1;
    if (currentSemester === '1' && currentWeek > 20) {
      currentSemester = '2';
      currentWeek = 1;
    }
  }

  return plan;
}

export function loadPacingPlan(
  activities: { id: number; hours: number }[]
): PacingPlanItem[] {
  const saved = safeRead<PacingPlanItem[] | null>(KEYS.PACING_PLAN, null);
  if (Array.isArray(saved) && saved.length === activities.length) {
    return saved;
  }
  return generateDefaultPacingPlan(activities);
}

export function savePacingPlan(plan: PacingPlanItem[]): void {
  safeWrite(KEYS.PACING_PLAN, plan);
}

export function sanitizeSafeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function getGoogleDrivePreviewUrl(url: string): string {
  const safe = sanitizeSafeUrl(url);
  if (!safe) return '';
  const match = safe.match(/^https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return safe;
}

export function loadExternalPdfUrl(): string {
  const saved = safeRead<string>(KEYS.PDF_EXTERNAL_URL, '');
  return sanitizeSafeUrl(saved);
}

export function saveExternalPdfUrl(url: string): string {
  const safe = sanitizeSafeUrl(url);
  safeWrite(KEYS.PDF_EXTERNAL_URL, safe);
  return safe;
}

export function escapeCsvCell(value: string | number | boolean | undefined): string {
  const str = String(value ?? '');
  const formulaSafe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${formulaSafe.replace(/"/g, '""')}"`;
}

export function loadTeachingActivityDates(): string[] {
  const saved = safeRead<string[]>(KEYS.TEACHING_STREAK_LOGS, []);
  if (!Array.isArray(saved)) return [];
  return Array.from(
    new Set(saved.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))
  ).sort();
}

export function saveTeachingActivityDates(dates: string[]): string[] {
  const cleaned = Array.from(
    new Set(dates.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))
  ).sort();
  safeWrite(KEYS.TEACHING_STREAK_LOGS, cleaned);
  return cleaned;
}

export function recordTeachingActivityDate(dateKey: string): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    return loadTeachingActivityDates();
  }
  const existing = loadTeachingActivityDates();
  if (existing.includes(dateKey)) return existing;
  return saveTeachingActivityDates([...existing, dateKey]);
}

export function loadAppThemeId(): ThemeId {
  const saved = safeRead<string>(KEYS.APP_THEME, DEFAULT_THEME_ID);
  return getAppThemeById(saved).id;
}

export function saveAppThemeId(themeId: ThemeId): ThemeId {
  const valid = getAppThemeById(themeId).id;
  safeWrite(KEYS.APP_THEME, valid);
  return valid;
}

export interface TeacherBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  data: {
    progress: Record<number, ActivityProgressRecord>;
    plannerSettings: LessonPlannerSettings;
    plannerOverrides: Record<number, CustomLessonOverride>;
    worksheetAnswers: Record<string, string>;
    worksheetRubrics: Record<string, WorksheetRubricRecord>;
    quizHistory: QuizScoreRecord[];
    students: StudentRecord[];
    pacingPlan: PacingPlanItem[] | null;
    externalPdfUrl: string;
    teachingActivityDates?: string[];
    themeId?: ThemeId;
  };
}

export function buildTeacherBackupPayload(): TeacherBackupPayload {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: {
      progress: loadProgressMap(),
      plannerSettings: loadPlannerSettings(),
      plannerOverrides: loadLessonOverrides(),
      worksheetAnswers: loadWorksheetAnswers(),
      worksheetRubrics: loadWorksheetRubrics(),
      quizHistory: loadQuizHistory(),
      students: loadStudents(),
      pacingPlan: safeRead<PacingPlanItem[] | null>(KEYS.PACING_PLAN, null),
      externalPdfUrl: loadExternalPdfUrl(),
      teachingActivityDates: loadTeachingActivityDates(),
      themeId: loadAppThemeId(),
    },
  };
}

export function restoreTeacherBackupPayload(
  rawJson: string
): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<TeacherBackupPayload>;
    if (!parsed || parsed.schemaVersion !== 1 || !parsed.data || typeof parsed.data !== 'object') {
      return { ok: false, message: 'รูปแบบไฟล์สำรองไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่ส่งออกจากระบบนี้' };
    }

    const d = parsed.data;
    if (d.progress && typeof d.progress === 'object') {
      saveProgressMap(d.progress);
    }
    if (d.plannerSettings && typeof d.plannerSettings === 'object') {
      savePlannerSettings(d.plannerSettings);
    }
    if (d.plannerOverrides && typeof d.plannerOverrides === 'object') {
      saveLessonOverrides(d.plannerOverrides);
    }
    if (d.worksheetAnswers && typeof d.worksheetAnswers === 'object') {
      saveWorksheetAnswers(d.worksheetAnswers);
    }
    if (d.worksheetRubrics && typeof d.worksheetRubrics === 'object') {
      saveWorksheetRubrics(d.worksheetRubrics);
    }
    if (Array.isArray(d.quizHistory)) {
      saveQuizHistory(d.quizHistory);
    }
    if (Array.isArray(d.students)) {
      saveStudents(d.students);
    }
    if (Array.isArray(d.pacingPlan)) {
      savePacingPlan(d.pacingPlan);
    }
    if (typeof d.externalPdfUrl === 'string') {
      saveExternalPdfUrl(d.externalPdfUrl);
    }
    if (Array.isArray(d.teachingActivityDates)) {
      saveTeachingActivityDates(d.teachingActivityDates);
    }
    if (typeof d.themeId === 'string') {
      saveAppThemeId(d.themeId as ThemeId);
    }

    return { ok: true, message: 'นำเข้าและกู้คืนข้อมูลครูสำเร็จครบถ้วนแล้ว' };
  } catch {
    return { ok: false, message: 'ไม่สามารถอ่านไฟล์ JSON ได้ กรุณาตรวจสอบว่าไฟล์ไม่เสียหาย' };
  }
}
