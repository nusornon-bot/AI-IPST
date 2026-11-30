import React, { useState, useMemo } from 'react';
import {
  Users,
  CalendarDays,
  HardDriveDownload,
  Plus,
  Trash2,
  Download,
  Upload,
  Printer,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  FileText,
  ClipboardList,
  Award,
  Palette,
} from 'lucide-react';
import { ACTIVITIES } from '../data/curriculumData';
import { DETAILED_WORKSHEETS } from '../data/worksheetsData';
import { DEFAULT_THEME_ID, ThemeId, getAppThemeById } from '../data/themesData';
import {
  StudentRecord,
  CompetencyLevel,
  PacingPlanItem,
  loadStudents,
  saveStudents,
  loadPacingPlan,
  savePacingPlan,
  generateDefaultPacingPlan,
  loadPlannerSettings,
  loadExternalPdfUrl,
  saveExternalPdfUrl,
  sanitizeSafeUrl,
  escapeCsvCell,
  buildTeacherBackupPayload,
  restoreTeacherBackupPayload,
  ActivityProgressRecord,
  TeachingStatus,
} from '../utils/storage';
import { TeacherBadgesSection } from './TeacherBadgesSection';

type HubSubTab = 'gradebook' | 'pacing' | 'badges' | 'backup';

interface ClassroomHubViewProps {
  progressMap: Record<number, ActivityProgressRecord>;
  teachingActivityDates: string[];
  activeThemeId?: ThemeId;
  onDataRestored: () => void;
  onOpenPdf: (page?: number) => void;
  onOpenThemePicker?: () => void;
  onUpdateStatus?: (activityId: number, status: TeachingStatus) => void;
  onGoToPlanner?: (activityId: number, viewMode?: 'plan' | 'knowledge') => void;
  onToggleStreakDate?: (dateKey: string) => void;
}

const COMPETENCY_OPTIONS: { value: CompetencyLevel; label: string }[] = [
  { value: '', label: 'ยังไม่ประเมิน' },
  { value: 'excellent', label: 'ดีเยี่ยม (3)' },
  { value: 'good', label: 'ดี (2)' },
  { value: 'pass', label: 'ผ่าน (1)' },
];

export function ClassroomHubView({
  progressMap,
  teachingActivityDates,
  activeThemeId = DEFAULT_THEME_ID,
  onDataRestored,
  onOpenPdf,
  onOpenThemePicker,
  onUpdateStatus,
  onGoToPlanner,
  onToggleStreakDate,
}: ClassroomHubViewProps) {
  const [subTab, setSubTab] = useState<HubSubTab>('gradebook');

  const earnedBadgeCount = useMemo(
    () => ACTIVITIES.filter((a) => progressMap[a.id]?.status === 'completed').length,
    [progressMap]
  );

  // Gradebook state
  const [students, setStudents] = useState<StudentRecord[]>(() => loadStudents());
  const [selectedClassroom, setSelectedClassroom] = useState<string>('all');
  const [newClassroom, setNewClassroom] = useState<string>('ป.5/1');
  const [newStudentName, setNewStudentName] = useState<string>('');
  const [bulkMode, setBulkMode] = useState<boolean>(false);
  const [bulkText, setBulkText] = useState<string>('');
  const [worksheetGroupFilter, setWorksheetGroupFilter] = useState<'all' | 'sem1' | 'sem2'>('all');

  // Pacing guide state
  const [pacingPlan, setPacingPlan] = useState<PacingPlanItem[]>(() =>
    loadPacingPlan(ACTIVITIES)
  );
  const [pacingSemesterFilter, setPacingSemesterFilter] = useState<'all' | '1' | '2'>('all');

  // Backup & PDF settings state
  const [externalPdfInput, setExternalPdfInput] = useState<string>(() => loadExternalPdfUrl());
  const [pdfNotice, setPdfNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [backupNotice, setBackupNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const plannerSettings = useMemo(() => loadPlannerSettings(), []);

  // Derive classrooms & filtered students
  const classrooms = useMemo(() => {
    const set = new Set<string>();
    students.forEach((s) => {
      if (s.classroom.trim()) set.add(s.classroom.trim());
    });
    return Array.from(set).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const list =
      selectedClassroom === 'all'
        ? students
        : students.filter((s) => s.classroom === selectedClassroom);
    return [...list].sort((a, b) => {
      if (a.classroom !== b.classroom) return a.classroom.localeCompare(b.classroom, 'th');
      return a.studentNo - b.studentNo;
    });
  }, [students, selectedClassroom]);

  const visibleWorksheets = useMemo(() => {
    if (worksheetGroupFilter === 'sem1') {
      return DETAILED_WORKSHEETS.filter((w) => w.activityId <= 7);
    }
    if (worksheetGroupFilter === 'sem2') {
      return DETAILED_WORKSHEETS.filter((w) => w.activityId >= 8);
    }
    return DETAILED_WORKSHEETS;
  }, [worksheetGroupFilter]);

  const updateStudentsList = (next: StudentRecord[]) => {
    setStudents(next);
    saveStudents(next);
  };

  const handleAddSingleStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newStudentName.trim();
    const room = newClassroom.trim() || 'ป.5/1';
    if (!trimmed) return;

    const existingInRoom = students.filter((s) => s.classroom === room);
    const maxNo = existingInRoom.reduce((m, s) => Math.max(m, s.studentNo), 0);

    const nextStudent: StudentRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      studentNo: maxNo + 1,
      name: trimmed,
      classroom: room,
      submittedWorksheets: {},
      midtermScore: '',
      finalScore: '',
      competencyLevel: '',
      note: '',
    };

    updateStudentsList([...students, nextStudent]);
    setNewStudentName('');
    if (selectedClassroom !== 'all' && selectedClassroom !== room) {
      setSelectedClassroom(room);
    }
  };

  const handleBulkAddStudents = () => {
    const room = newClassroom.trim() || 'ป.5/1';
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const existingInRoom = students.filter((s) => s.classroom === room);
    let nextNo = existingInRoom.reduce((m, s) => Math.max(m, s.studentNo), 0) + 1;

    const created: StudentRecord[] = lines.map((line, idx) => {
      // Optional "1. ชื่อ-สกุล" or "1 ชื่อ-สกุล" prefix strip
      const match = line.match(/^(\d+)[\s.\t-]+(.+)$/);
      const no = match ? Number(match[1]) : nextNo + idx;
      const name = match ? match[2].trim() : line;
      return {
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        studentNo: Number.isFinite(no) && no > 0 ? no : nextNo + idx,
        name,
        classroom: room,
        submittedWorksheets: {},
        midtermScore: '',
        finalScore: '',
        competencyLevel: '',
        note: '',
      };
    });

    updateStudentsList([...students, ...created]);
    setBulkText('');
    setBulkMode(false);
    setSelectedClassroom(room);
  };

  const handleToggleWorksheet = (studentId: string, wsId: string) => {
    updateStudentsList(
      students.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          submittedWorksheets: {
            ...s.submittedWorksheets,
            [wsId]: !s.submittedWorksheets[wsId],
          },
        };
      })
    );
  };

  const handleToggleColumnForVisible = (wsId: string) => {
    if (filteredStudents.length === 0) return;
    const allChecked = filteredStudents.every((s) => Boolean(s.submittedWorksheets[wsId]));
    const visibleIds = new Set(filteredStudents.map((s) => s.id));
    updateStudentsList(
      students.map((s) => {
        if (!visibleIds.has(s.id)) return s;
        return {
          ...s,
          submittedWorksheets: {
            ...s.submittedWorksheets,
            [wsId]: !allChecked,
          },
        };
      })
    );
  };

  const handleUpdateStudentField = (
    studentId: string,
    patch: Partial<Pick<StudentRecord, 'midtermScore' | 'finalScore' | 'competencyLevel' | 'note'>>
  ) => {
    updateStudentsList(students.map((s) => (s.id === studentId ? { ...s, ...patch } : s)));
  };

  const handleDeleteStudent = (studentId: string) => {
    updateStudentsList(students.filter((s) => s.id !== studentId));
  };

  const handleExportGradebookCsv = () => {
    const wsHeaders = DETAILED_WORKSHEETS.map((w) => `ใบงาน_${w.id}`);
    const headers = [
      'ห้องเรียน',
      'เลขที่',
      'ชื่อ-สกุล',
      ...wsHeaders,
      'รวมใบงานที่ส่ง(จาก18)',
      'คะแนนระหว่างภาค',
      'คะแนนปลายภาค',
      'รวมคะแนน',
      'ระดับสมรรถนะ',
      'หมายเหตุ',
    ];

    const levelLabels: Record<CompetencyLevel, string> = {
      '': 'ยังไม่ประเมิน',
      excellent: 'ดีเยี่ยม',
      good: 'ดี',
      pass: 'ผ่าน',
    };

    const rows = filteredStudents.map((s) => {
      const submittedCount = DETAILED_WORKSHEETS.filter(
        (w) => s.submittedWorksheets[w.id]
      ).length;
      const mid = parseFloat(s.midtermScore || '0') || 0;
      const fin = parseFloat(s.finalScore || '0') || 0;
      const total =
        s.midtermScore || s.finalScore ? String(Number((mid + fin).toFixed(2))) : '';

      return [
        s.classroom,
        s.studentNo,
        s.name,
        ...DETAILED_WORKSHEETS.map((w) => (s.submittedWorksheets[w.id] ? '1' : '0')),
        submittedCount,
        s.midtermScore || '',
        s.finalScore || '',
        total,
        levelLabels[s.competencyLevel],
        s.note || '',
      ];
    });

    const csv =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map((cell) => escapeCsvCell(cell)).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const roomSuffix = selectedClassroom === 'all' ? 'ทุกห้อง' : selectedClassroom;
    a.download = `ทะเบียนคะแนน_AI_ป4-6_${roomSuffix}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Pacing Guide handlers
  const handleUpdatePacingItem = (
    activityId: number,
    patch: Partial<PacingPlanItem>
  ) => {
    const next = pacingPlan.map((item) =>
      item.activityId === activityId ? { ...item, ...patch } : item
    );
    setPacingPlan(next);
    savePacingPlan(next);
  };

  const handleResetPacing = () => {
    const def = generateDefaultPacingPlan(ACTIVITIES);
    setPacingPlan(def);
    savePacingPlan(def);
  };

  const pacingSummary = useMemo(() => {
    let sem1Hours = 0;
    let sem2Hours = 0;
    let completedHours = 0;
    for (const act of ACTIVITIES) {
      const p = pacingPlan.find((item) => item.activityId === act.id);
      if (p?.semester === '2') {
        sem2Hours += act.hours;
      } else {
        sem1Hours += act.hours;
      }
      if (progressMap[act.id]?.status === 'completed') {
        completedHours += act.hours;
      }
    }
    return { sem1Hours, sem2Hours, completedHours, totalHours: sem1Hours + sem2Hours };
  }, [pacingPlan, progressMap]);

  const filteredPacingActivities = useMemo(() => {
    return ACTIVITIES.filter((act) => {
      if (pacingSemesterFilter === 'all') return true;
      const p = pacingPlan.find((item) => item.activityId === act.id);
      return (p?.semester || '1') === pacingSemesterFilter;
    });
  }, [pacingPlan, pacingSemesterFilter]);

  // Backup / PDF URL handlers
  const handleSavePdfUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = externalPdfInput.trim();
    if (!trimmed) {
      saveExternalPdfUrl('');
      setPdfNotice({ type: 'ok', text: 'ล้างลิงก์ PDF ภายนอกเรียบร้อยแล้ว (ใช้ไฟล์ในเครื่องหรือลิงก์ สสวท.)' });
      return;
    }
    const safe = sanitizeSafeUrl(trimmed);
    if (!safe) {
      setPdfNotice({
        type: 'err',
        text: 'ลิงก์ไม่ถูกต้อง กรุณาระบุ URL ที่ขึ้นต้นด้วย https:// หรือ http://',
      });
      return;
    }
    saveExternalPdfUrl(safe);
    setExternalPdfInput(safe);
    setPdfNotice({ type: 'ok', text: 'บันทึกลิงก์ PDF คู่มือครูเรียบร้อยแล้ว' });
  };

  const handleExportBackupJson = () => {
    const payload = buildTeacherBackupPayload();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.download = `ipst-ai-teacher-backup-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice({ type: 'ok', text: 'ดาวน์โหลดไฟล์สำรองข้อมูลครู (.json) สำเร็จแล้ว' });
  };

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = restoreTeacherBackupPayload(text);
      if (result.ok) {
        setStudents(loadStudents());
        setPacingPlan(loadPacingPlan(ACTIVITIES));
        setExternalPdfInput(loadExternalPdfUrl());
        onDataRestored();
        setBackupNotice({ type: 'ok', text: result.message });
      } else {
        setBackupNotice({ type: 'err', text: result.message });
      }
    } catch {
      setBackupNotice({ type: 'err', text: 'เกิดข้อผิดพลาดในการอ่านไฟล์ที่อัปโหลด' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-tab Switcher */}
      <div className="print:hidden bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-indigo-700 mb-1">
              เครื่องมือบริหารจัดการชั้นเรียนและงานวิชาการครู
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              จัดการชั้นเรียน ทะเบียนคะแนน & กำหนดการสอน
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              บันทึกการส่งใบงาน 18 ชุด คะแนนสอบ ส่งออก Excel (.csv) วางตารางสอน 40 ชั่วโมง และสำรองข้อมูลครูข้ามเครื่อง
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-auto">
            <button
              onClick={() => setSubTab('gradebook')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                subTab === 'gradebook'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>ทะเบียนคะแนน ({students.length})</span>
            </button>
            <button
              onClick={() => setSubTab('pacing')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                subTab === 'pacing'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarDays className="w-4 h-4" />
              <span>กำหนดการสอน 40 ชม.</span>
            </button>
            <button
              onClick={() => setSubTab('badges')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 tabular-nums ${
                subTab === 'badges'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>เหรียญรางวัลครู ({earnedBadgeCount}/15)</span>
            </button>
            <button
              onClick={() => setSubTab('backup')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                subTab === 'backup'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HardDriveDownload className="w-4 h-4" />
              <span>สำรองข้อมูล & ลิงก์ PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* SUBTAB 1: GRADEBOOK & STUDENT ROSTER */}
      {subTab === 'gradebook' && (
        <div className="space-y-5">
          {/* Controls Card */}
          <div className="print:hidden bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedClassroom}
                  onChange={(e) => setSelectedClassroom(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <option value="all">ทุกห้องเรียน ({students.length} คน)</option>
                  {classrooms.map((c) => (
                    <option key={c} value={c}>
                      ห้อง {c} ({students.filter((s) => s.classroom === c).length} คน)
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs">
                  {(
                    [
                      { id: 'all', label: 'ใบงานทั้งหมด (18)' },
                      { id: 'sem1', label: 'บทที่ 1–7 (11 ใบ)' },
                      { id: 'sem2', label: 'บทที่ 8–15 (7 ใบ)' },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setWorksheetGroupFilter(g.id)}
                      className={`px-2.5 py-1.5 rounded-lg font-semibold transition whitespace-nowrap shrink-0 ${
                        worksheetGroupFilter === g.id
                          ? 'bg-white text-indigo-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setBulkMode((v) => !v)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>{bulkMode ? 'ซ่อนช่องวางรายชื่อ' : 'วางรายชื่อหลายคน'}</span>
                </button>

                <button
                  onClick={handleExportGradebookCsv}
                  disabled={filteredStudents.length === 0}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ส่งออก Excel (.csv)</span>
                </button>

                <button
                  onClick={() => window.print()}
                  disabled={filteredStudents.length === 0}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>พิมพ์สรุปคะแนน</span>
                </button>
              </div>
            </div>

            {/* Quick Add Student Form */}
            <form
              onSubmit={handleAddSingleStudent}
              className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 pt-3 border-t border-slate-100"
            >
              <input
                type="text"
                value={newClassroom}
                onChange={(e) => setNewClassroom(e.target.value)}
                placeholder="ห้องเรียน (เช่น ป.5/1)"
                className="sm:col-span-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
              />
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="พิมพ์ชื่อ-สกุล นักเรียนใหม่ แล้วกด Enter หรือปุ่มเพิ่ม..."
                className="sm:col-span-4 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
              />
              <button
                type="submit"
                className="sm:col-span-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มนักเรียน</span>
              </button>
            </form>

            {bulkMode && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="text-xs font-semibold text-slate-800">
                  วางรายชื่อนักเรียนทีละบรรทัด (คัดลอกจาก Excel หรือ Google Sheets มาวางได้เลย · เพิ่มเข้าห้อง{' '}
                  <span className="text-indigo-700">{newClassroom || 'ป.5/1'}</span>)
                </div>
                <textarea
                  rows={5}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={'เด็กชายกิตติพงศ์ ใจดี\nเด็กหญิงณัฐนิชา รักเรียน\nเด็กชายธนกฤต เก่งกล้า'}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setBulkMode(false)}
                    className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="button"
                    onClick={handleBulkAddStudents}
                    className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                  >
                    เพิ่มรายชื่อทั้งหมด
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Printable Header for Gradebook */}
          <div className="hidden print:block text-center pb-4 border-b border-slate-300 font-['Sarabun',sans-serif]">
            <h1 className="text-lg font-bold">
              ทะเบียนบันทึกการส่งใบกิจกรรมและคะแนน รายวิชาเพิ่มเติมปัญญาประดิษฐ์ ป.4–6
            </h1>
            <p className="text-xs text-slate-700">
              {plannerSettings.schoolName} · {plannerSettings.semester} ปีการศึกษา{' '}
              {plannerSettings.academicYear} · ครูผู้สอน: {plannerSettings.teacherName}
              {selectedClassroom !== 'all' ? ` · ห้อง ${selectedClassroom}` : ''}
            </p>
          </div>

          {/* Gradebook Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden print:border-slate-400">
            {filteredStudents.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <Users className="w-10 h-10 text-slate-300 mx-auto" />
                <div className="text-sm font-semibold text-slate-700">
                  ยังไม่มีรายชื่อนักเรียนในห้องที่เลือก
                </div>
                <p className="text-xs text-slate-500">
                  เพิ่มชื่อนักเรียนด้านบนทีละคน หรือกด &quot;วางรายชื่อหลายคน&quot; เพื่อเริ่มบันทึกการส่งใบงานและคะแนน
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs tabular-nums">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-2.5 px-2.5 font-semibold whitespace-nowrap">ห้อง</th>
                      <th className="py-2.5 px-2 font-semibold text-center whitespace-nowrap">
                        เลขที่
                      </th>
                      <th className="py-2.5 px-3 font-semibold min-w-[160px]">ชื่อ-สกุล</th>
                      {visibleWorksheets.map((w) => (
                        <th
                          key={w.id}
                          className="py-2.5 px-1.5 font-mono text-center whitespace-nowrap"
                          title={`${w.id} ${w.title} (คลิกเพื่อเช็ก/ยกเลิกทั้งห้อง)`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleColumnForVisible(w.id)}
                            className="hover:text-indigo-700 underline decoration-dotted cursor-pointer"
                          >
                            {w.id}
                          </button>
                        </th>
                      ))}
                      <th className="py-2.5 px-2.5 font-semibold text-center whitespace-nowrap">
                        ส่งแล้ว
                      </th>
                      <th className="py-2.5 px-2 font-semibold text-center whitespace-nowrap">
                        ระหว่างภาค
                      </th>
                      <th className="py-2.5 px-2 font-semibold text-center whitespace-nowrap">
                        ปลายภาค
                      </th>
                      <th className="py-2.5 px-2 font-semibold text-center whitespace-nowrap">
                        สมรรถนะ
                      </th>
                      <th className="print:hidden py-2.5 px-2 text-center">ลบ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((s) => {
                      const submittedTotal = DETAILED_WORKSHEETS.filter(
                        (w) => s.submittedWorksheets[w.id]
                      ).length;
                      return (
                        <tr key={s.id} className="hover:bg-slate-50/70">
                          <td className="py-2 px-2.5 text-slate-600 whitespace-nowrap">
                            {s.classroom}
                          </td>
                          <td className="py-2 px-2 text-center font-mono text-slate-700">
                            {s.studentNo}
                          </td>
                          <td className="py-2 px-3 font-medium text-slate-900">{s.name}</td>
                          {visibleWorksheets.map((w) => (
                            <td key={w.id} className="py-2 px-1.5 text-center">
                              <input
                                type="checkbox"
                                checked={Boolean(s.submittedWorksheets[w.id])}
                                onChange={() => handleToggleWorksheet(s.id, w.id)}
                                aria-label={`${s.name} ใบงาน ${w.id}`}
                                className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
                              />
                            </td>
                          ))}
                          <td className="py-2 px-2.5 text-center font-mono font-semibold text-indigo-700">
                            {submittedTotal}/18
                          </td>
                          <td className="py-2 px-1.5 text-center">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={s.midtermScore || ''}
                              onChange={(e) =>
                                handleUpdateStudentField(s.id, { midtermScore: e.target.value })
                              }
                              placeholder="-"
                              className="w-14 px-1.5 py-1 text-center bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs print:border-none print:bg-transparent"
                            />
                          </td>
                          <td className="py-2 px-1.5 text-center">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={s.finalScore || ''}
                              onChange={(e) =>
                                handleUpdateStudentField(s.id, { finalScore: e.target.value })
                              }
                              placeholder="-"
                              className="w-14 px-1.5 py-1 text-center bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs print:border-none print:bg-transparent"
                            />
                          </td>
                          <td className="py-2 px-2 text-center">
                            <select
                              value={s.competencyLevel}
                              onChange={(e) =>
                                handleUpdateStudentField(s.id, {
                                  competencyLevel: e.target.value as CompetencyLevel,
                                })
                              }
                              className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 print:border-none print:bg-transparent"
                            >
                              {COMPETENCY_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="print:hidden py-2 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteStudent(s.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                              title="ลบรายชื่อ"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: 40-HOUR PACING GUIDE */}
      {subTab === 'pacing' && (
        <div className="space-y-5">
          {/* Pacing Summary & Controls */}
          <div className="print:hidden bg-white rounded-2xl p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-xs tabular-nums">
              <div>
                <div className="text-slate-500">ภาคเรียนที่ 1</div>
                <div className="text-lg font-bold text-indigo-700 font-mono">
                  {pacingSummary.sem1Hours} ชม.
                </div>
              </div>
              <div>
                <div className="text-slate-500">ภาคเรียนที่ 2</div>
                <div className="text-lg font-bold text-emerald-700 font-mono">
                  {pacingSummary.sem2Hours} ชม.
                </div>
              </div>
              <div>
                <div className="text-slate-500">รวมทั้งปีการศึกษา</div>
                <div className="text-lg font-bold text-slate-900 font-mono">
                  {pacingSummary.totalHours} ชม.
                </div>
              </div>
              <div>
                <div className="text-slate-500">สอนเสร็จแล้ว</div>
                <div className="text-lg font-bold text-amber-700 font-mono">
                  {pacingSummary.completedHours}/{pacingSummary.totalHours} ชม.
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs">
                {(
                  [
                    { id: 'all', label: 'ทั้งปี (40 ชม.)' },
                    { id: '1', label: 'เทอม 1' },
                    { id: '2', label: 'เทอม 2' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setPacingSemesterFilter(t.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                      pacingSemesterFilter === t.id
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleResetPacing}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>จัดตารางมาตรฐาน (20+20)</span>
              </button>

              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>พิมพ์โครงสร้าง & กำหนดการสอน</span>
              </button>
            </div>
          </div>

          {/* Printable Pacing Document */}
          <div className="bg-white rounded-2xl border border-slate-200 print:border-none print:p-0 p-6 sm:p-8 font-['Sarabun',sans-serif]">
            <div className="text-center pb-5 mb-5 border-b border-slate-200 space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                โครงสร้างรายวิชาและกำหนดการสอนรายสัปดาห์ (40 ชั่วโมง)
              </h2>
              <div className="text-xs text-slate-600">
                รายวิชาเพิ่มเติม ปัญญาประดิษฐ์ (AI) ระดับชั้น {plannerSettings.gradeLevel} ·{' '}
                {plannerSettings.schoolName} · ปีการศึกษา {plannerSettings.academicYear} · ครูผู้สอน:{' '}
                {plannerSettings.teacherName}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px] tabular-nums">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-300 text-slate-900">
                    <th className="py-2.5 px-3 font-bold w-16 text-center">ที่</th>
                    <th className="py-2.5 px-3 font-bold">หน่วยการเรียนรู้ / กิจกรรม</th>
                    <th className="py-2.5 px-3 font-bold text-center w-20">เวลา (ชม.)</th>
                    <th className="py-2.5 px-3 font-bold text-center w-28">ภาคเรียน</th>
                    <th className="py-2.5 px-3 font-bold text-center w-36">สัปดาห์ที่</th>
                    <th className="py-2.5 px-3 font-bold w-40">กำหนดสอน / หมายเหตุ</th>
                    <th className="py-2.5 px-3 font-bold text-center w-24">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredPacingActivities.map((act) => {
                    const item = pacingPlan.find((p) => p.activityId === act.id) || {
                      activityId: act.id,
                      semester: act.id <= 7 ? '1' : '2',
                      startWeek: 1,
                      endWeek: act.hours,
                      scheduledDate: '',
                      note: '',
                    };
                    const status = progressMap[act.id]?.status || 'not_started';
                    const statusLabel =
                      status === 'completed'
                        ? 'สอนแล้ว'
                        : status === 'in_progress'
                        ? 'กำลังสอน'
                        : 'ยังไม่สอน';

                    return (
                      <tr key={act.id} className="print:avoid-break">
                        <td className="py-2.5 px-3 text-center font-mono font-bold">
                          {act.id}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-slate-900">{act.title}</div>
                          <div className="text-[11px] text-slate-500">
                            {act.englishTitle} · ใบกิจกรรม {act.worksheets.map((w) => w.id).join(', ')}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono">{act.hours}</td>
                        <td className="py-2.5 px-3 text-center">
                          <select
                            value={item.semester}
                            onChange={(e) =>
                              handleUpdatePacingItem(act.id, {
                                semester: e.target.value as '1' | '2',
                              })
                            }
                            className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs print:border-none print:bg-transparent"
                          >
                            <option value="1">ภาคเรียนที่ 1</option>
                            <option value="2">ภาคเรียนที่ 2</option>
                          </select>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <input
                              type="number"
                              min={1}
                              max={20}
                              value={item.startWeek}
                              onChange={(e) =>
                                handleUpdatePacingItem(act.id, {
                                  startWeek: Math.max(1, Math.min(20, Number(e.target.value) || 1)),
                                })
                              }
                              className="w-11 px-1 py-1 text-center bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs print:border-none print:bg-transparent"
                            />
                            <span>–</span>
                            <input
                              type="number"
                              min={1}
                              max={20}
                              value={item.endWeek}
                              onChange={(e) =>
                                handleUpdatePacingItem(act.id, {
                                  endWeek: Math.max(1, Math.min(20, Number(e.target.value) || 1)),
                                })
                              }
                              className="w-11 px-1 py-1 text-center bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs print:border-none print:bg-transparent"
                            />
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            value={item.note || ''}
                            onChange={(e) =>
                              handleUpdatePacingItem(act.id, { note: e.target.value })
                            }
                            placeholder="เช่น สัปดาห์สอบ/วันหยุด..."
                            className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs print:border-none print:bg-transparent"
                          />
                        </td>
                        <td className="py-2.5 px-3 text-center text-xs font-medium text-slate-700">
                          {statusLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: TEACHER MILESTONE BADGES */}
      {subTab === 'badges' && (
        <TeacherBadgesSection
          progressMap={progressMap}
          plannerSettings={plannerSettings}
          teachingActivityDates={teachingActivityDates}
          onUpdateStatus={onUpdateStatus}
          onGoToPlanner={onGoToPlanner}
          onToggleStreakDate={onToggleStreakDate}
        />
      )}

      {/* SUBTAB 4: BACKUP/RESTORE & EXTERNAL PDF URL */}
      {subTab === 'backup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Backup & Restore Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                สำรองและกู้คืนข้อมูลครู (.json)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                ข้อมูลทั้งหมด (สถานะการสอน บันทึกหลังสอน แผนที่ปรับแก้ รายชื่อและคะแนนนักเรียน กำหนดการสอน และผลการทำแบบทดสอบ) ถูกเก็บไว้ในเบราว์เซอร์เครื่องนี้ คุณสามารถส่งออกเป็นไฟล์สำรองเพื่อย้ายไปเปิดบนเครื่องอื่นหรือเก็บเป็นสำเนาความปลอดภัยได้
              </p>
            </div>

            {backupNotice && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                  backupNotice.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {backupNotice.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{backupNotice.text}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={handleExportBackupJson}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                <span>ส่งออกข้อมูลทั้งหมด (.json)</span>
              </button>

              <label className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition">
                <Upload className="w-4 h-4" />
                <span>นำเข้าข้อมูลจากไฟล์ (.json)</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportBackupFile}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* External PDF Link Config Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                ตั้งค่าลิงก์ไฟล์ PDF คู่มือครูต้นฉบับ
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                เมื่อใช้งานเว็บไซต์ที่ Deploy บน Cloudflare Workers ไฟล์ PDF ขนาด 73 MB จะอยู่นอกแพ็กเกจ Static Assets คุณครูสามารถวางลิงก์ Google Drive หรือ URL ที่ฝากไฟล์ PDF ไว้ เพื่อให้กดเปิดจากปุ่ม PDF ในระบบได้ทันที
              </p>
            </div>

            {pdfNotice && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                  pdfNotice.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {pdfNotice.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{pdfNotice.text}</span>
              </div>
            )}

            <form onSubmit={handleSavePdfUrl} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  URL ไฟล์ PDF คู่มือครู (เช่น ลิงก์ Google Drive แบบแชร์สาธารณะ)
                </label>
                <input
                  type="url"
                  value={externalPdfInput}
                  onChange={(e) => setExternalPdfInput(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <FileText className="w-4 h-4" />
                  <span>บันทึกลิงก์ PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPdf(1)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>ทดลองเปิดหน้าต่าง PDF</span>
                </button>
              </div>
            </form>
          </div>

          {/* Color Palette Appearance Card */}
          {onOpenThemePicker && (() => {
            const activeTheme = getAppThemeById(activeThemeId);
            return (
              <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-indigo-700">
                    การตั้งค่าหน้าตาแอปพลิเคชัน
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    ธีมสีปัจจุบัน: {activeTheme.name} ({activeTheme.englishName})
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">{activeTheme.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 p-1.5 bg-slate-50 border border-slate-200 rounded-xl">
                    {activeTheme.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-6 h-6 rounded-lg border border-black/10"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={onOpenThemePicker}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition whitespace-nowrap"
                  >
                    <Palette className="w-4 h-4" />
                    <span>เปลี่ยนโทนสีแอป</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
