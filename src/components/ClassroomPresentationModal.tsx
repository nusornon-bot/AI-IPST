import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  Clock,
  Sun,
  Moon,
  FlaskConical,
  FileText,
} from 'lucide-react';
import { Activity } from '../data/curriculumData';
import { KNOWLEDGE_SHEETS } from '../data/knowledgeSheetsData';

interface ClassroomPresentationModalProps {
  activity: Activity | null;
  onClose: () => void;
  onGoToLabs?: () => void;
  onGoToWorksheets?: (worksheetId?: string) => void;
}

type SlideData =
  | {
      kind: 'cover';
      label: string;
      title: string;
      englishTitle: string;
      hours: number;
      learningOutcome: string;
      bookPageNumber: string;
    }
  | {
      kind: 'objectives';
      label: string;
      objectives: string[];
      introSummary: string;
    }
  | {
      kind: 'concept';
      label: string;
      heading: string;
      explanation: string;
      bullets?: string[];
      example?: string;
    }
  | {
      kind: 'vocabulary';
      label: string;
      vocabulary: { term: string; meaning: string }[];
    }
  | {
      kind: 'step';
      label: string;
      stepNumber: number;
      stepTitle: string;
      detail: string;
      worksheets: { id: string; title: string; time: string }[];
    }
  | {
      kind: 'wrapup';
      label: string;
      realWorldExamples: string[];
      thinkTip: string;
      worksheets: { id: string; title: string; time: string }[];
    };

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.14);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + i * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.55);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

export function ClassroomPresentationModal({
  activity,
  onClose,
  onGoToLabs,
  onGoToWorksheets,
}: ClassroomPresentationModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [projectorTheme, setProjectorTheme] = useState<'dark' | 'light'>('dark');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Classroom timer state
  const [timerSeconds, setTimerSeconds] = useState(600);
  const [timerPreset, setTimerPreset] = useState(600);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const knowledgeSheet = useMemo(() => {
    if (!activity) return KNOWLEDGE_SHEETS[0];
    return KNOWLEDGE_SHEETS.find((k) => k.activityId === activity.id) || KNOWLEDGE_SHEETS[0];
  }, [activity]);

  const slides: SlideData[] = useMemo(() => {
    if (!activity) return [];
    const list: SlideData[] = [
      {
        kind: 'cover',
        label: 'หน้าปกบทเรียน',
        title: activity.title,
        englishTitle: activity.englishTitle,
        hours: activity.hours,
        learningOutcome: activity.learningOutcome,
        bookPageNumber: activity.bookPageNumber,
      },
      {
        kind: 'objectives',
        label: 'จุดประสงค์ & สาระน่ารู้',
        objectives: activity.objectives,
        introSummary: knowledgeSheet.introSummary,
      },
      ...knowledgeSheet.coreSections.map((sec, idx) => ({
        kind: 'concept' as const,
        label: `สาระสำคัญ ${idx + 1}`,
        heading: sec.heading,
        explanation: sec.explanation,
        bullets: sec.bullets,
        example: sec.example,
      })),
      {
        kind: 'vocabulary',
        label: 'คำศัพท์ประจำบท',
        vocabulary: knowledgeSheet.vocabulary,
      },
      ...activity.teachingSteps.map((st) => ({
        kind: 'step' as const,
        label: `ขั้นตอนที่ ${st.step}`,
        stepNumber: st.step,
        stepTitle: st.title,
        detail: st.detail,
        worksheets: activity.worksheets,
      })),
      {
        kind: 'wrapup',
        label: 'สรุป & ชวนคิด',
        realWorldExamples: knowledgeSheet.realWorldExamples,
        thinkTip: knowledgeSheet.thinkTip,
        worksheets: activity.worksheets,
      },
    ];
    return list;
  }, [activity, knowledgeSheet]);

  useEffect(() => {
    setSlideIndex(0);
    setTimerRunning(false);
    setTimerFinished(false);
    setTimerSeconds(600);
    setTimerPreset(600);
  }, [activity?.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerFinished(true);
          playChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!activity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setSlideIndex((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setSlideIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activity, slides.length, onClose]);

  if (!activity) return null;

  const currentSlide = slides[slideIndex] || slides[0];
  const isDark = projectorTheme === 'dark';

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframes
    }
  };

  const applyTimerPreset = (minutes: number) => {
    const sec = minutes * 60;
    setTimerPreset(sec);
    setTimerSeconds(sec);
    setTimerRunning(false);
    setTimerFinished(false);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex flex-col transition-colors duration-200 font-['Prompt',sans-serif] ${
        isDark ? 'bg-slate-950 text-slate-50' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Top Presentation Toolbar */}
      <div
        className={`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="text-xs font-mono font-bold text-indigo-500 whitespace-nowrap shrink-0 tabular-nums">
            กิจกรรมที่ {activity.id}
          </div>
          <span className={isDark ? 'text-slate-600' : 'text-slate-300'} aria-hidden="true">
            ·
          </span>
          <div className="text-sm font-semibold truncate">{activity.title}</div>
          <span
            className={`hidden md:inline text-xs whitespace-nowrap shrink-0 tabular-nums ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            สไลด์ {slideIndex + 1} / {slides.length}
          </span>
        </div>

        {/* Built-in Activity Timer + Projector Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs ${
              timerFinished
                ? 'bg-rose-600/20 border-rose-500 text-rose-400'
                : isDark
                ? 'bg-slate-800 border-slate-700 text-slate-100'
                : 'bg-slate-100 border-slate-200 text-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono font-bold text-sm tabular-nums w-12 text-center">
              {formatTimer(timerSeconds)}
            </span>
            <button
              onClick={() => {
                setTimerFinished(false);
                if (timerSeconds === 0) setTimerSeconds(timerPreset);
                setTimerRunning((r) => !r);
              }}
              className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center gap-1 transition whitespace-nowrap shrink-0"
              title={timerRunning ? 'หยุดชั่วคราว' : 'เริ่มจับเวลา'}
            >
              {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{timerRunning ? 'หยุด' : 'เริ่ม'}</span>
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setTimerFinished(false);
                setTimerSeconds(timerPreset);
              }}
              className={`p-1 rounded-lg transition ${
                isDark ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-slate-200 text-slate-600'
              }`}
              title="รีเซ็ตเวลา"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <div className="hidden lg:flex items-center gap-1 pl-1 border-l border-slate-600/40">
              {[5, 10, 15, 20].map((m) => (
                <button
                  key={m}
                  onClick={() => applyTimerPreset(m)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums transition ${
                    timerPreset === m * 60
                      ? 'bg-indigo-600 text-white'
                      : isDark
                      ? 'text-slate-300 hover:bg-slate-700'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {m}น.
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setProjectorTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="สลับโทนสีสไลด์หน้าชั้นเรียน"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isDark ? 'พื้นสว่าง' : 'พื้นเข้ม'}</span>
          </button>

          <button
            onClick={handleToggleFullscreen}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="แสดงผลเต็มจอ"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'ย่อจอ' : 'เต็มจอ'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>ออก</span>
          </button>
        </div>
      </div>

      {/* Slide Stage */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-12 py-6 sm:py-10 flex items-center justify-center">
        <div className="w-full max-w-5xl mx-auto">
          {currentSlide.kind === 'cover' && (
            <div
              className={`rounded-3xl p-8 sm:p-14 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div
                className={`text-sm sm:text-base font-medium ${
                  isDark ? 'text-indigo-300' : 'text-indigo-700'
                }`}
              >
                รายวิชาเพิ่มเติม ปัญญาประดิษฐ์ ป.4–6 (สสวท.) · กิจกรรมที่ {activity.id} · เวลา{' '}
                {currentSlide.hours} ชั่วโมง
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-balance">
                {currentSlide.title}
              </h1>
              <p className={`text-lg sm:text-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {currentSlide.englishTitle}
              </p>
              <div
                className={`p-5 sm:p-6 rounded-2xl border ${
                  isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div
                  className={`text-xs sm:text-sm font-semibold mb-2 ${
                    isDark ? 'text-indigo-300' : 'text-indigo-700'
                  }`}
                >
                  ผลการเรียนรู้ตามหลักสูตร
                </div>
                <p className="text-base sm:text-xl leading-relaxed">
                  {currentSlide.learningOutcome}
                </p>
              </div>
            </div>
          )}

          {currentSlide.kind === 'objectives' && (
            <div
              className={`rounded-3xl p-8 sm:p-12 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <div
                  className={`text-sm font-semibold ${
                    isDark ? 'text-indigo-300' : 'text-indigo-700'
                  }`}
                >
                  บทนำและเป้าหมายวันนี้
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold">จุดประสงค์การเรียนรู้</h2>
              </div>

              <div
                className={`p-5 rounded-2xl border text-base sm:text-lg leading-relaxed ${
                  isDark
                    ? 'bg-indigo-950/50 border-indigo-800/60 text-indigo-100'
                    : 'bg-indigo-50/70 border-indigo-200 text-indigo-950'
                }`}
              >
                {currentSlide.introSummary}
              </div>

              <ol className="space-y-3 text-base sm:text-xl">
                {currentSlide.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-start gap-4 ${
                      isDark
                        ? 'bg-slate-800/70 border-slate-700'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-mono font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{obj}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {currentSlide.kind === 'concept' && (
            <div
              className={`rounded-3xl p-8 sm:p-12 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div
                className={`text-sm font-semibold ${
                  isDark ? 'text-indigo-300' : 'text-indigo-700'
                }`}
              >
                สาระสำคัญจากใบความรู้ที่ {knowledgeSheet.sheetNumber}
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-balance">
                {currentSlide.heading}
              </h2>
              <p
                className={`text-lg sm:text-2xl leading-relaxed ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {currentSlide.explanation}
              </p>

              {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                <ul className="space-y-3 text-base sm:text-xl">
                  {currentSlide.bullets.map((b, i) => (
                    <li
                      key={i}
                      className={`p-4 rounded-2xl border flex items-start gap-3 ${
                        isDark
                          ? 'bg-slate-800/60 border-slate-700 text-slate-100'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className="text-indigo-500 font-bold shrink-0">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {currentSlide.example && (
                <div
                  className={`p-5 rounded-2xl border text-base sm:text-lg ${
                    isDark
                      ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <strong>ตัวอย่างประกอบ:</strong> {currentSlide.example}
                </div>
              )}
            </div>
          )}

          {currentSlide.kind === 'vocabulary' && (
            <div
              className={`rounded-3xl p-8 sm:p-12 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div
                  className={`text-sm font-semibold ${
                    isDark ? 'text-indigo-300' : 'text-indigo-700'
                  }`}
                >
                  คำศัพท์ประจำบทเรียน
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold mt-1">คำศัพท์สำคัญที่ควรรู้จัก</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentSlide.vocabulary.map((v, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-2xl border space-y-2 ${
                      isDark
                        ? 'bg-slate-800/70 border-slate-700'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div
                      className={`text-lg sm:text-xl font-bold ${
                        isDark ? 'text-indigo-300' : 'text-indigo-800'
                      }`}
                    >
                      {v.term}
                    </div>
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {v.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide.kind === 'step' && (
            <div
              className={`rounded-3xl p-8 sm:p-12 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-mono font-bold text-indigo-400">
                  การจัดกิจกรรมการเรียนรู้ · ขั้นที่ {currentSlide.stepNumber}
                </span>
                <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  สามารถกดปุ่มจับเวลาด้านบนขณะทำกิจกรรมกลุ่มได้
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold">{currentSlide.stepTitle}</h2>
              <p
                className={`text-lg sm:text-2xl leading-relaxed ${
                  isDark ? 'text-slate-100' : 'text-slate-800'
                }`}
              >
                {currentSlide.detail}
              </p>

              {currentSlide.worksheets.length > 0 && (
                <div
                  className={`p-5 rounded-2xl border space-y-2 ${
                    isDark
                      ? 'bg-slate-800/70 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="text-sm font-bold">ใบกิจกรรมประจำบทนี้</div>
                  <div className="flex flex-wrap gap-3">
                    {currentSlide.worksheets.map((ws) => (
                      <div
                        key={ws.id}
                        className={`text-sm ${isDark ? 'text-slate-200' : 'text-slate-700'}`}
                      >
                        ใบกิจกรรม {ws.id}: <strong>{ws.title}</strong> ({ws.time})
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {currentSlide.kind === 'wrapup' && (
            <div
              className={`rounded-3xl p-8 sm:p-12 border space-y-6 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div
                  className={`text-sm font-semibold ${
                    isDark ? 'text-indigo-300' : 'text-indigo-700'
                  }`}
                >
                  สรุปบทเรียนและเชื่อมโยงสู่ชีวิตจริง
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold mt-1">
                  ทบทวนก่อนจบคาบเรียน
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div
                  className={`p-6 rounded-2xl border space-y-3 ${
                    isDark
                      ? 'bg-slate-800/70 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h3 className="text-lg font-bold">ตัวอย่างการใช้งานจริงรอบตัวเรา</h3>
                  <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg">
                    {currentSlide.realWorldExamples.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`p-6 rounded-2xl border space-y-3 ${
                    isDark
                      ? 'bg-amber-950/40 border-amber-800/60 text-amber-100'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <h3 className="text-lg font-bold">คำถามชวนคิดประจำบท</h3>
                  <p className="text-base sm:text-xl leading-relaxed">{currentSlide.thinkTip}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {onGoToLabs && (
                  <button
                    onClick={() => {
                      onClose();
                      onGoToLabs();
                    }}
                    className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold flex items-center gap-2 transition"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <span>เปิดห้องทดลอง AI ประกอบการสอน</span>
                  </button>
                )}
                {onGoToWorksheets && currentSlide.worksheets[0] && (
                  <button
                    onClick={() => {
                      onClose();
                      onGoToWorksheets(currentSlide.worksheets[0].id);
                    }}
                    className={`px-5 py-3 rounded-xl border text-sm font-bold flex items-center gap-2 transition ${
                      isDark
                        ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>เปิดใบกิจกรรม {currentSlide.worksheets[0].id}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Slide Navigation Bar */}
      <div
        className={`px-4 sm:px-6 py-3 border-t flex items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <button
          onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
          disabled={slideIndex === 0}
          className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-1.5 disabled:opacity-35 transition whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>สไลด์ก่อนหน้า</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setSlideIndex(idx)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap shrink-0 ${
                idx === slideIndex
                  ? 'bg-indigo-600 text-white'
                  : isDark
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {idx + 1}. {s.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
          disabled={slideIndex >= slides.length - 1}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-35 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
        >
          <span>สไลด์ถัดไป</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
