import React, { useState, useEffect } from 'react';
import {
  FileText,
  Printer,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  Sparkles,
  Trash2,
  Award,
  RefreshCw,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { DETAILED_WORKSHEETS } from '../data/worksheetsData';
import { UNPLUGGED_KITS } from '../data/unpluggedKitsData';
import { UnpluggedKitsView } from './UnpluggedKitsView';
import {
  loadWorksheetAnswers,
  saveWorksheetAnswers,
  loadWorksheetRubrics,
  saveWorksheetRubrics,
  RubricGrade,
  WorksheetRubricRecord,
} from '../utils/storage';

interface WorksheetsViewProps {
  onOpenPdf: (page: number) => void;
  initialWorksheetId?: string;
  initialMode?: 'worksheets' | 'kits';
  initialKitId?: string;
  onModeChange?: (mode: 'worksheets' | 'kits') => void;
  onGoToPlanner?: (activityId: number) => void;
}

interface AiGradeFeedback {
  level: string;
  scoreOutOf10: number;
  strengths: string;
  feedbackForStudent: string;
  tipForTeacher: string;
}

export function WorksheetsView({
  onOpenPdf,
  initialWorksheetId,
  initialMode = 'worksheets',
  initialKitId,
  onModeChange,
  onGoToPlanner,
}: WorksheetsViewProps) {
  const [viewMode, setViewMode] = useState<'worksheets' | 'kits'>(initialMode);
  const [selectedWorksheetId, setSelectedWorksheetId] = useState<string>(initialWorksheetId || '1.1');
  const [search, setSearch] = useState<string>('');
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [printMode, setPrintMode] = useState<'blank' | 'student' | 'teacher'>('blank');
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>(() =>
    loadWorksheetAnswers()
  );
  const [rubrics, setRubrics] = useState<Record<string, WorksheetRubricRecord>>(() =>
    loadWorksheetRubrics()
  );
  const [aiCheckingKey, setAiCheckingKey] = useState<string | null>(null);
  const [aiFeedbackMap, setAiFeedbackMap] = useState<Record<string, AiGradeFeedback>>({});
  const [aiErrorMap, setAiErrorMap] = useState<Record<string, string>>({});

  const switchMode = (mode: 'worksheets' | 'kits') => {
    setViewMode(mode);
    onModeChange?.(mode);
  };

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialWorksheetId && DETAILED_WORKSHEETS.some((w) => w.id === initialWorksheetId)) {
      setSelectedWorksheetId(initialWorksheetId);
    }
  }, [initialWorksheetId]);

  const filteredList = DETAILED_WORKSHEETS.filter(
    (w) =>
      w.title.toLowerCase().includes(search.toLowerCase()) ||
      w.id.includes(search) ||
      w.activityTitle.toLowerCase().includes(search.toLowerCase()) ||
      w.objective.toLowerCase().includes(search.toLowerCase())
  );

  const currentWorksheet =
    DETAILED_WORKSHEETS.find((w) => w.id === selectedWorksheetId) || DETAILED_WORKSHEETS[0];

  const currentRubric: WorksheetRubricRecord = rubrics[currentWorksheet.id] || {
    grade: '',
    comment: '',
    updatedAt: '',
  };

  const handleAnswerChange = (fieldKey: string, val: string) => {
    setStudentAnswers((prev) => {
      const next = { ...prev, [fieldKey]: val };
      saveWorksheetAnswers(next);
      return next;
    });
  };

  const handleClearCurrentAnswers = () => {
    setStudentAnswers((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${currentWorksheet.id}-`)) {
          delete next[k];
        }
      });
      saveWorksheetAnswers(next);
      return next;
    });
  };

  const handleUpdateRubric = (patch: Partial<WorksheetRubricRecord>) => {
    setRubrics((prev) => {
      const updated: WorksheetRubricRecord = {
        ...currentRubric,
        ...patch,
        updatedAt: new Date().toLocaleDateString('th-TH'),
      };
      const next = { ...prev, [currentWorksheet.id]: updated };
      saveWorksheetRubrics(next);
      return next;
    });
  };

  const handleCheckWithAI = async (
    answerKey: string,
    questionLabel: string,
    expectedAnswer: string | undefined,
    studentAnswer: string
  ) => {
    if (!studentAnswer.trim()) return;
    setAiCheckingKey(answerKey);
    setAiErrorMap((prev) => {
      const next = { ...prev };
      delete next[answerKey];
      return next;
    });

    try {
      const res = await fetch('/api/ai/teacher-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'grade-answer',
          question: `${currentWorksheet.title} - ${questionLabel}`,
          expectedAnswer: expectedAnswer || currentWorksheet.officialAnswer,
          studentAnswer,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'ไม่สามารถตรวจคำตอบด้วย AI ได้');
      }
      setAiFeedbackMap((prev) => ({ ...prev, [answerKey]: data as AiGradeFeedback }));
    } catch (err) {
      setAiErrorMap((prev) => ({
        ...prev,
        [answerKey]: err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ',
      }));
    } finally {
      setAiCheckingKey(null);
    }
  };

  const triggerPrint = (mode: 'blank' | 'student' | 'teacher') => {
    setPrintMode(mode);
    setShowAnswer(mode === 'teacher');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="space-y-6">
      {/* Top Mode Switcher (Hidden on print) */}
      <div className="print:hidden bg-white rounded-2xl p-4 sm:px-6 sm:py-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-slate-600">
          เลือกสื่อการสอนพร้อมพิมพ์สำหรับแจกนักเรียนในห้องเรียน ป.4–6
        </div>
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => switchMode('worksheets')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'worksheets'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>ใบกิจกรรม ({DETAILED_WORKSHEETS.length} ใบงาน)</span>
          </button>
          <button
            type="button"
            onClick={() => switchMode('kits')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'kits'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>ชุดบัตรภาพ & อุปกรณ์ ({UNPLUGGED_KITS.length} ชุด)</span>
          </button>
        </div>
      </div>

      {viewMode === 'kits' ? (
        <UnpluggedKitsView
          initialKitId={initialKitId}
          onGoToPlanner={onGoToPlanner}
        />
      ) : (
        <>
          {/* Header bar (Hidden on print) */}
          <div className="print:hidden bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-blue-700 mb-1">
                  ใบกิจกรรมประจำบท (สสวท. ป.4–6) · บันทึกคำตอบและผลประเมินอัตโนมัติ
                </div>
                <h2 className="text-2xl font-bold text-slate-800">
                  คลังใบกิจกรรมประจำบทเรียน ({DETAILED_WORKSHEETS.length} ใบงาน)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  ให้นักเรียนพิมพ์คำตอบลงในหน้าจอ ตรวจคำตอบด้วย AI เทียบแนวคำตอบ สสวท. หรือสั่งพิมพ์แจกในห้องเรียนได้ทันที
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onOpenPdf(currentWorksheet.pdfPage)}
                  className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <span>PDF น.{currentWorksheet.pdfPage}</span>
                </button>

                <button
                  onClick={() => triggerPrint('blank')}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>พิมพ์ใบงานเปล่า</span>
                </button>

                <button
                  onClick={() => triggerPrint('student')}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>พิมพ์พร้อมคำตอบที่กรอก</span>
                </button>

                <button
                  onClick={() => triggerPrint('teacher')}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>พิมพ์พร้อมเฉลยครู</span>
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="mt-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ค้นหาใบกิจกรรม (เช่น 1.1, Dino, แปลภาษา, ของเล่น, เสือดาว)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:block print:w-full">
        {/* Left Sidebar */}
        <div className="print:hidden lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 max-h-[85vh] overflow-y-auto">
          <div className="text-xs font-bold text-slate-500 px-2 py-1 flex items-center justify-between">
            <span>รายชื่อใบกิจกรรมทั้งหมด</span>
            <span className="font-mono text-indigo-600 font-bold tabular-nums">
              {filteredList.length} ใบงาน
            </span>
          </div>

          <div className="space-y-1.5">
            {filteredList.map((ws) => {
              const isSelected = ws.id === currentWorksheet.id;
              const wsGrade = rubrics[ws.id]?.grade;
              return (
                <button
                  key={ws.id}
                  onClick={() => {
                    setSelectedWorksheetId(ws.id);
                    setShowAnswer(false);
                  }}
                  className={`w-full p-3 rounded-xl border text-left transition flex items-start justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-medium'
                      : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        ใบงาน {ws.id}
                      </span>
                      <span>
                        ก.{ws.activityId} · {ws.time}
                      </span>
                      {wsGrade && (
                        <span className="text-emerald-700 font-sans font-semibold">
                          · ประเมินแล้ว
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold leading-tight line-clamp-1">{ws.title}</div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-indigo-600 translate-x-0.5' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-8 print:col-span-12 print:w-full print:block space-y-4">
          {/* Controls Bar */}
          <div className="print:hidden bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  showAnswer
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showAnswer ? 'ซ่อนเฉลย สสวท.' : 'แสดงเฉลย (ภาคผนวก ก)'}</span>
              </button>

              <button
                onClick={handleClearCurrentAnswers}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:text-rose-600 flex items-center gap-1 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>ล้างคำตอบใบงานนี้</span>
              </button>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-3">
              <span>
                คู่มือครูหน้า <strong className="text-slate-800">{currentWorksheet.bookPage}</strong>
              </span>
              <span>·</span>
              <button
                onClick={() => onOpenPdf(currentWorksheet.pdfPage)}
                className="text-indigo-600 hover:underline font-semibold"
              >
                เปิด PDF หน้า {currentWorksheet.pdfPage}
              </button>
            </div>
          </div>

          {/* Printable Worksheet Card */}
          <div className="bg-white rounded-2xl border border-slate-200 print:border-none print:shadow-none print:p-0 print:m-0 p-6 sm:p-10 font-['Sarabun',sans-serif] text-slate-900 space-y-6">
            <div className="border-b border-slate-300 pb-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-indigo-900">
                    รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ (AI) ชั้น ป.4–6
                  </span>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    ใบกิจกรรมที่ {currentWorksheet.id} : {currentWorksheet.title}
                  </h1>
                </div>
                <div className="text-xs text-slate-600 sm:text-right font-mono">
                  <div>
                    กิจกรรมที่ {currentWorksheet.activityId} ({currentWorksheet.activityTitle})
                  </div>
                  <div>เวลาที่ใช้ {currentWorksheet.time}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 text-xs text-slate-700 bg-slate-50/70 print:bg-white p-3 rounded-lg border border-slate-200 print:border-slate-400">
                <div className="sm:col-span-5">ชื่อ-นามสกุล: ................................................................</div>
                <div className="sm:col-span-3">ชั้น: ป....... / .......</div>
                <div className="sm:col-span-2">เลขที่: ..........</div>
                <div className="sm:col-span-2">วันที่: ....................</div>
              </div>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3 bg-blue-50/60 print:bg-slate-50 rounded-xl border border-blue-100 print:border-slate-300">
                <span className="font-bold text-blue-950">จุดประสงค์: </span>
                <span className="text-blue-900">{currentWorksheet.objective}</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 print:border-slate-300">
                <span className="font-bold text-slate-900">คำชี้แจง: </span>
                <span className="text-slate-800">{currentWorksheet.instructions}</span>
              </div>

              {currentWorksheet.toolsNeeded.length > 0 && (
                <div className="text-slate-600 text-[11px] flex items-center gap-1.5 flex-wrap">
                  <span className="font-semibold text-slate-700">สื่อ/อุปกรณ์ที่ใช้:</span>
                  <span>{currentWorksheet.toolsNeeded.join(' · ')}</span>
                </div>
              )}
            </div>

            {/* Tasks */}
            <div className="space-y-6 pt-2">
              {currentWorksheet.tasks.map((task) => (
                <div key={task.questionNumber} className="space-y-3 border-t border-slate-200 pt-4 print:avoid-break">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 print:bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {task.questionNumber}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900">{task.title}</h3>
                  </div>

                  <p className="text-xs text-slate-700 pl-8 leading-relaxed">{task.description}</p>

                  {task.items && (
                    <div className="space-y-3 pl-8">
                      {task.items.map((item, itemIdx) => {
                        const answerKey = `${currentWorksheet.id}-${task.questionNumber}-${itemIdx}`;
                        const currentVal = studentAnswers[answerKey] || '';
                        const aiFeedback = aiFeedbackMap[answerKey];
                        const aiErr = aiErrorMap[answerKey];
                        const isChecking = aiCheckingKey === answerKey;

                        return (
                          <div
                            key={itemIdx}
                            className="p-3.5 bg-slate-50 print:bg-white rounded-xl border border-slate-200 print:border-slate-300 space-y-2 text-xs print:avoid-break"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="font-semibold text-slate-900">{item.label}</div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCheckWithAI(
                                    answerKey,
                                    item.label,
                                    item.expectedAnswer,
                                    currentVal
                                  )
                                }
                                disabled={!currentVal.trim() || isChecking}
                                className="print:hidden px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-40 text-indigo-700 border border-indigo-200 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition"
                              >
                                {isChecking ? (
                                  <>
                                    <RefreshCw className="w-3 h-3 animate-spin" />
                                    <span>กำลังตรวจ...</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-3 h-3" />
                                    <span>ให้ AI ช่วยตรวจคำตอบ</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Interactive Input */}
                            <div className="print:hidden">
                              <textarea
                                rows={2}
                                placeholder={item.fieldPlaceholder || 'พิมพ์คำตอบของนักเรียนที่นี่ (บันทึกอัตโนมัติ)...'}
                                value={currentVal}
                                onChange={(e) => handleAnswerChange(answerKey, e.target.value)}
                                className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                              />
                            </div>

                            {/* Print Output: Student's typed answer or blank handwriting lines */}
                            {printMode === 'student' && currentVal.trim() ? (
                              <div className="hidden print:block p-2.5 bg-slate-50 border border-slate-300 rounded text-xs text-black whitespace-pre-line">
                                <strong>คำตอบของนักเรียน:</strong> {currentVal}
                              </div>
                            ) : (
                              !showAnswer && (
                                <div className="hidden print:block text-slate-500 py-2 text-xs">
                                  <div className="border-b border-dotted border-slate-400 py-3">
                                    คำตอบ: ....................................................................................................................................................................
                                  </div>
                                  <div className="border-b border-dotted border-slate-400 py-3">
                                    เหตุผล: ....................................................................................................................................................................
                                  </div>
                                </div>
                              )
                            )}

                            {/* AI Feedback Box */}
                            {aiErr && (
                              <div className="print:hidden p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-[11px] flex items-start gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                <span>{aiErr}</span>
                              </div>
                            )}

                            {aiFeedback && (
                              <div className="print:hidden p-3 bg-indigo-50/70 border border-indigo-200 rounded-lg text-xs space-y-1">
                                <div className="flex items-center justify-between font-bold text-indigo-950">
                                  <span>ผลตรวจจาก AI ผู้ช่วยครู: ระดับ {aiFeedback.level}</span>
                                  <span className="font-mono tabular-nums">
                                    {aiFeedback.scoreOutOf10}/10 คะแนน
                                  </span>
                                </div>
                                <div className="text-slate-700">
                                  <strong>จุดเด่น:</strong> {aiFeedback.strengths}
                                </div>
                                <div className="text-slate-700">
                                  <strong>คำแนะนำถึงนักเรียน:</strong> {aiFeedback.feedbackForStudent}
                                </div>
                                <div className="text-[11px] text-indigo-800">
                                  <strong>ข้อสังเกตสำหรับครู:</strong> {aiFeedback.tipForTeacher}
                                </div>
                              </div>
                            )}

                            {/* Official Answer Box */}
                            {showAnswer && item.expectedAnswer && (
                              <div className="p-2.5 bg-emerald-50 print:bg-slate-100 rounded-lg border border-emerald-200 print:border-slate-400 text-emerald-900 print:text-black text-xs flex items-start gap-1.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 print:text-black shrink-0 mt-0.5" />
                                <div>
                                  <strong className="text-emerald-950 print:text-black">แนวคำตอบ สสวท.: </strong>
                                  <span>{item.expectedAnswer}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Official Answer Box */}
            {showAnswer && (
              <div className="p-5 bg-emerald-50/80 print:bg-slate-100 rounded-2xl border border-emerald-200 print:border-slate-400 space-y-2 text-xs print:avoid-break">
                <div className="font-bold text-emerald-950 print:text-black flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 print:text-black" />
                  สรุปแนวคำตอบจากภาคผนวก ก (คู่มือครูหน้า {currentWorksheet.pdfAnswerPage}):
                </div>
                <p className="text-slate-800 print:text-black leading-relaxed whitespace-pre-line">
                  {currentWorksheet.officialAnswer}
                </p>
                {currentWorksheet.teacherTips && (
                  <div className="pt-2 border-t border-emerald-200/60 print:border-slate-300 text-emerald-900 print:text-slate-700 italic">
                    <strong>ข้อเสนอแนะสำหรับครู:</strong> {currentWorksheet.teacherTips}
                  </div>
                )}
              </div>
            )}

            {/* Teacher Rubric Assessment Card */}
            <div className="print:hidden p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-indigo-600" />
                  แบบบันทึกเกณฑ์การประเมินสำหรับครู (Rubric Scoring)
                </div>
                {currentRubric.updatedAt && (
                  <span className="text-[11px] text-slate-500">
                    บันทึกล่าสุด: {currentRubric.updatedAt}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'excellent', label: 'ดีเยี่ยม (3 คะแนน)' },
                    { id: 'good', label: 'ดี (2 คะแนน)' },
                    { id: 'fair', label: 'พอใช้ (1 คะแนน)' },
                  ] as { id: RubricGrade; label: string }[]
                ).map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => handleUpdateRubric({ grade: level.id })}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                      currentRubric.grade === level.id
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={currentRubric.comment}
                onChange={(e) => handleUpdateRubric({ comment: e.target.value })}
                placeholder="บันทึกข้อเสนอแนะเพิ่มเติมสำหรับห้องเรียนหรือนักเรียน..."
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
