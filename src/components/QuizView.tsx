import React, { useState, useMemo } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ChevronRight,
  BookOpen,
  History,
  Trash2,
  Printer,
  FileCheck2,
  Eye,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/quizData';
import { ACTIVITIES } from '../data/curriculumData';
import {
  loadQuizHistory,
  saveQuizHistory,
  QuizScoreRecord,
  loadPlannerSettings,
} from '../utils/storage';

const THAI_OPTION_LETTERS = ['ก', 'ข', 'ค', 'ง'];

export function QuizView() {
  const [selectedActivityId, setSelectedActivityId] = useState<number | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [history, setHistory] = useState<QuizScoreRecord[]>(() => loadQuizHistory());
  const [printMode, setPrintMode] = useState<'student' | 'teacher'>('student');
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const plannerSettings = useMemo(() => loadPlannerSettings(), []);

  const activeQuestions: QuizQuestion[] = useMemo(() => {
    if (selectedActivityId === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.activityId === selectedActivityId);
  }, [selectedActivityId]);

  const quizScopeTitle = useMemo(() => {
    if (selectedActivityId === 'all') return 'ชุดรวมทุกบทเรียน (กิจกรรมที่ 1–15)';
    const act = ACTIVITIES.find((a) => a.id === selectedActivityId);
    return act ? `กิจกรรมที่ ${act.id}: ${act.title}` : `กิจกรรมที่ ${selectedActivityId}`;
  }, [selectedActivityId]);

  const currentQuestion = activeQuestions[currentIndex] || activeQuestions[0];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  const correctCount = useMemo(() => {
    return activeQuestions.reduce((sum, q) => {
      return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [activeQuestions, answers]);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleResetQuiz = (nextFilter: number | 'all' = selectedActivityId) => {
    setSelectedActivityId(nextFilter);
    setCurrentIndex(0);
    setAnswers({});
    setIsSubmitted(false);
  };

  const triggerPrint = (mode: 'student' | 'teacher') => {
    setPrintMode(mode);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleFinishQuiz = () => {
    setIsSubmitted(true);
    const total = activeQuestions.length;
    const score = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );

    if (total > 0 && score / total >= 0.7) {
      confetti({ particleCount: 55, spread: 70, origin: { y: 0.65 } });
    }

    const modeLabel =
      selectedActivityId === 'all'
        ? 'รวมทุกบทเรียน (15 กิจกรรม)'
        : `กิจกรรมที่ ${selectedActivityId}`;

    const record: QuizScoreRecord = {
      id: `${Date.now()}`,
      date: new Date().toLocaleDateString('th-TH', {
        day: 'numeric',
        month: 'short',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      modeLabel,
      score,
      total,
    };
    const updated = [record, ...history].slice(0, 20);
    setHistory(updated);
    saveQuizHistory(updated);
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveQuizHistory([]);
  };

  const answeredCount = activeQuestions.filter((q) => answers[q.id] !== undefined).length;

  return (
    <div className="space-y-6">
      {/* Header (Hidden when printing) */}
      <div className="print:hidden bg-white rounded-2xl p-6 border border-slate-200 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-indigo-700 mb-1">
            แบบทดสอบทบทวนความรู้ · อิงแนวคำตอบภาคผนวก ข สสวท.
          </div>
          <h2 className="text-2xl font-bold text-slate-900">แบบทดสอบท้ายบท ป.4–6</h2>
          <p className="text-sm text-slate-600 mt-1">
            ใช้ทดสอบในห้องเรียนหรือกดพิมพ์/บันทึกเป็นไฟล์ PDF เพื่อนำไปแจกนักเรียนได้ทันที
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedActivityId}
            onChange={(e) =>
              handleResetQuiz(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="w-full sm:w-auto sm:max-w-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">ชุดรวมทุกกิจกรรม ({QUIZ_QUESTIONS.length} ข้อ)</option>
            {ACTIVITIES.map((act) => {
              const count = QUIZ_QUESTIONS.filter((q) => q.activityId === act.id).length;
              return (
                <option key={act.id} value={act.id}>
                  กิจกรรมที่ {act.id}: {act.title} ({count} ข้อ)
                </option>
              );
            })}
          </select>

          <button
            onClick={() => setShowPrintPreview((prev) => !prev)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition whitespace-nowrap ${
              showPrintPreview
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            {showPrintPreview ? <X className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showPrintPreview ? 'กลับหน้าทำข้อสอบ' : 'ตัวอย่างหน้า A4'}</span>
          </button>

          <button
            onClick={() => triggerPrint('student')}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>พิมพ์ / PDF (แจกนักเรียน)</span>
          </button>

          <button
            onClick={() => triggerPrint('teacher')}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>พิมพ์พร้อมเฉลยครู</span>
          </button>

          <button
            onClick={() => handleResetQuiz(selectedActivityId)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>เริ่มทำใหม่</span>
          </button>
        </div>
      </div>

      {/* Preview mode toolbar (Screen only) */}
      {showPrintPreview && (
        <div className="print:hidden bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-indigo-950 space-y-0.5">
            <div className="font-bold">โหมดตัวอย่างเอกสารก่อนพิมพ์ / บันทึกเป็นไฟล์ PDF (ขนาดกระดาษ A4)</div>
            <div className="text-indigo-800">
              เมื่อกดสั่งพิมพ์ สามารถเลือกปลายทางเป็น &ldquo;บันทึกเป็น PDF (Save as PDF)&rdquo; ในหน้าต่างเครื่องพิมพ์ได้ทันที
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setPrintMode('student')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                printMode === 'student'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              ฉบับแจกนักเรียน
            </button>
            <button
              onClick={() => setPrintMode('teacher')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                printMode === 'teacher'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              ฉบับเฉลยครู
            </button>
            <button
              onClick={() => triggerPrint(printMode)}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>สั่งพิมพ์ / บันทึก PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Quiz Area (Hidden during print and hidden when previewing A4 sheet) */}
      {!showPrintPreview && (
        <div className="print:hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Quiz Area */}
          <div className="lg:col-span-8 space-y-4">
            {!isSubmitted && currentQuestion ? (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                    <span>
                      ข้อที่ {currentIndex + 1} / {activeQuestions.length} · {currentQuestion.activityTitle}
                    </span>
                    <span>
                      ตอบแล้ว {answeredCount}/{activeQuestions.length} ข้อ
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-300"
                      style={{
                        width: `${((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const letter = THAI_OPTION_LETTERS[idx] || String(idx + 1);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(currentQuestion.id, idx)}
                        className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition flex items-start gap-3 ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-950 font-semibold'
                            : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200 text-slate-800'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-600'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Footer */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    disabled={currentIndex === 0}
                    className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-slate-700 rounded-xl text-xs font-semibold transition"
                  >
                    ← ข้อก่อนหน้า
                  </button>

                  <div className="flex items-center gap-2">
                    {currentIndex < activeQuestions.length - 1 ? (
                      <button
                        onClick={() =>
                          setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                        }
                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <span>ข้อถัดไป</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={handleFinishQuiz}
                        disabled={answeredCount === 0}
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <Award className="w-4 h-4" />
                        <span>ส่งคำตอบและตรวจคะแนน</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* Results Summary */
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-emerald-700">ผลการทดสอบเสร็จสมบูรณ์</div>
                    <h3 className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                      ได้คะแนน {correctCount} / {activeQuestions.length} ข้อ (
                      {Math.round((correctCount / Math.max(1, activeQuestions.length)) * 100)}%)
                    </h3>
                    <p className="text-xs text-slate-600">
                      {correctCount / Math.max(1, activeQuestions.length) >= 0.8
                        ? 'ยอดเยี่ยมมาก! เข้าใจแนวคิดหลักสูตรปัญญาประดิษฐ์ สสวท. เป็นอย่างดี'
                        : 'ทบทวนคำอธิบายเฉลยด้านล่างแล้วลองทำใหม่อีกครั้งได้เลย'}
                    </p>
                  </div>

                  <button
                    onClick={() => handleResetQuiz(selectedActivityId)}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>ทำแบบทดสอบอีกครั้ง</span>
                  </button>
                </div>

                {/* Detailed Answer Breakdown */}
                <div className="space-y-3">
                  {activeQuestions.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className={`bg-white rounded-2xl p-5 border space-y-2.5 ${
                          isCorrect ? 'border-emerald-200' : 'border-rose-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-xs font-semibold text-slate-500">
                            ข้อ {idx + 1} · {q.activityTitle}
                          </div>
                          <span
                            className={`text-xs font-bold flex items-center gap-1 shrink-0 ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" /> ถูกต้อง
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4" /> ยังไม่ถูกต้อง
                              </>
                            )}
                          </span>
                        </div>

                        <div className="font-bold text-sm text-slate-900">{q.question}</div>

                        <div className="text-xs space-y-1">
                          {userChoice !== undefined ? (
                            <div className={isCorrect ? 'text-emerald-800' : 'text-rose-700'}>
                              <strong>คำตอบที่เลือก:</strong> {q.options[userChoice]}
                            </div>
                          ) : (
                            <div className="text-slate-500">ไม่ได้เลือกคำตอบ</div>
                          )}
                          {!isCorrect && (
                            <div className="text-emerald-800 font-medium">
                              <strong>คำตอบที่ถูกต้อง:</strong> {q.options[q.correctIndex]}
                            </div>
                          )}
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
                          <strong>คำอธิบาย สสวท.:</strong> {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Question Navigator & Score History */}
          <div className="lg:col-span-4 space-y-4">
            {/* Quick Question Grid */}
            {!isSubmitted && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    แผนผังข้อสอบ
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {answeredCount}/{activeQuestions.length}
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {activeQuestions.map((q, idx) => {
                    const isAnswered = answers[q.id] !== undefined;
                    const isCurrent = idx === currentIndex;
                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentIndex(idx)}
                        className={`py-2 rounded-lg text-xs font-mono font-bold transition ${
                          isCurrent
                            ? 'bg-indigo-600 text-white'
                            : isAnswered
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {answeredCount > 0 && (
                  <button
                    onClick={handleFinishQuiz}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition"
                  >
                    ส่งคำตอบตอนนี้ ({answeredCount}/{activeQuestions.length} ข้อ)
                  </button>
                )}
              </div>
            )}

            {/* Score History */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-indigo-600" />
                  ประวัติคะแนนที่บันทึกไว้
                </div>
                {history.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3 h-3" /> ล้างประวัติ
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  ยังไม่มีประวัติคะแนน เมื่อทำแบบทดสอบเสร็จระบบจะบันทึกผลให้อัตโนมัติ
                </p>
              ) : (
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-slate-800">{item.modeLabel}</div>
                        <div className="text-[11px] text-slate-500">{item.date}</div>
                      </div>
                      <div className="font-mono font-bold tabular-nums text-indigo-700">
                        {item.score}/{item.total}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Printable A4 Handout Sheet (Always rendered on print, or shown on screen during Preview mode) */}
      <div
        className={`${
          showPrintPreview ? 'block' : 'hidden'
        } print:block max-w-[210mm] mx-auto bg-white text-black font-['Sarabun',sans-serif] border border-slate-300 shadow-sm rounded-xl p-8 sm:p-10 print:max-w-none print:w-full print:border-none print:shadow-none print:rounded-none print:p-0 print:m-0`}
      >
        {/* Formal Classroom Exam Header */}
        <div className="border-b-2 border-slate-900 pb-3.5 mb-4 space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-slate-700">
                {plannerSettings.schoolName} · {plannerSettings.semester} ปีการศึกษา{' '}
                {plannerSettings.academicYear}
              </div>
              <h1 className="text-xl font-bold text-black leading-snug">
                แบบทดสอบท้ายบทเรียน วิชาปัญญาประดิษฐ์ (AI) ชั้นประถมศึกษาปีที่ 4–6
              </h1>
              <div className="text-[13px] text-slate-800">
                {quizScopeTitle} · จำนวน {activeQuestions.length} ข้อ · คะแนนเต็ม{' '}
                {activeQuestions.length} คะแนน · เวลาที่ใช้ ............ นาที
              </div>
            </div>

            {printMode === 'teacher' && (
              <div className="px-3 py-1 border-2 border-slate-900 rounded text-xs font-bold shrink-0">
                ฉบับเฉลยสำหรับครู
              </div>
            )}
          </div>

          {/* Student Identification Box */}
          <div className="border border-slate-800 rounded-md p-2.5 text-[13px] space-y-1.5 bg-slate-50/50 print:bg-white">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-6">
                ชื่อ-นามสกุล: ...........................................................................
              </div>
              <div className="col-span-3">ชั้น: ป....... / .......</div>
              <div className="col-span-3">เลขที่: ................</div>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-7">
                วันที่: ........... เดือน ................................ พ.ศ. ...............
              </div>
              <div className="col-span-5 font-semibold">
                คะแนนที่ได้: ............... / {activeQuestions.length} คะแนน
              </div>
            </div>
          </div>

          <div className="text-[12.5px] text-slate-900 bg-slate-100 print:bg-slate-50 px-3 py-1.5 rounded border border-slate-300">
            <strong>คำชี้แจง:</strong> จงเลือกคำตอบที่ถูกต้องที่สุดเพียงข้อเดียว โดยทำเครื่องหมายกากบาท (✕) ทับตัวอักษร{' '}
            <strong>ก, ข, ค</strong> หรือ <strong>ง</strong> หน้าข้อความที่เลือก
          </div>
        </div>

        {/* All Questions formatted cleanly for A4 */}
        <div className="divide-y divide-slate-200">
          {activeQuestions.map((q, idx) => (
            <div key={q.id} className="py-3 first:pt-1 print:avoid-break">
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <div className="text-[14px] font-bold text-black leading-snug">
                  {idx + 1}. {q.question}
                </div>
                <span className="text-[10.5px] text-slate-500 shrink-0 font-normal">
                  ({q.activityTitle})
                </span>
              </div>

              <div className="space-y-1 pl-4">
                {q.options.map((opt, optIdx) => {
                  const letter = THAI_OPTION_LETTERS[optIdx] || String(optIdx + 1);
                  const isCorrectOpt = printMode === 'teacher' && optIdx === q.correctIndex;
                  return (
                    <div
                      key={optIdx}
                      className={`flex items-start gap-2.5 text-[13px] leading-snug py-0.5 px-1.5 rounded ${
                        isCorrectOpt
                          ? 'bg-emerald-50 border border-emerald-500 font-bold text-black'
                          : 'text-slate-900'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[11.5px] font-bold shrink-0 mt-0.5 ${
                          isCorrectOpt
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'border-slate-700 text-slate-900 bg-white'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {isCorrectOpt && (
                        <span className="text-[11px] font-bold text-emerald-800 shrink-0">
                          ✓ เฉลย
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Print Footer */}
        <div className="mt-5 pt-2.5 border-t border-slate-300 flex items-center justify-between text-[11px] text-slate-600">
          <span>รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ (AI) ชั้น ป.4–6 (สสวท.)</span>
          <span>รวม {activeQuestions.length} ข้อ</span>
        </div>

        {/* Dedicated Teacher Answer Key & Explanations Page (Teacher Print Mode Only) */}
        {printMode === 'teacher' && (
          <div className="print:break-before-page mt-8 pt-6 border-t-2 border-dashed border-slate-400 print:mt-0 print:pt-0 print:border-t-0 space-y-4">
            <div className="border-b-2 border-slate-900 pb-2">
              <h2 className="text-lg font-bold text-black">
                ตารางเฉลยและคำอธิบายประกอบการสอน (สำหรับครูผู้สอน)
              </h2>
              <div className="text-xs text-slate-700">
                {quizScopeTitle} · จำนวน {activeQuestions.length} ข้อ (อ้างอิงแนวคำตอบภาคผนวก ข สสวท.)
              </div>
            </div>

            {/* Quick Answer Grid */}
            <div className="grid grid-cols-6 gap-2 text-xs">
              {activeQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="border border-slate-400 rounded px-2 py-1.5 flex items-center justify-between bg-slate-50"
                >
                  <span className="font-semibold">ข้อ {idx + 1}</span>
                  <span className="font-bold text-black">
                    {THAI_OPTION_LETTERS[q.correctIndex]}
                  </span>
                </div>
              ))}
            </div>

            {/* Explanations */}
            <div className="space-y-2 pt-1">
              {activeQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-2.5 border border-slate-300 rounded text-[12px] leading-relaxed print:avoid-break"
                >
                  <div className="font-bold text-black">
                    ข้อ {idx + 1} (เฉลย: {THAI_OPTION_LETTERS[q.correctIndex]}) ·{' '}
                    <span className="font-normal text-slate-700">{q.activityTitle}</span>
                  </div>
                  <div className="text-slate-800 mt-0.5">{q.explanation}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
