import React, { useState, useEffect } from 'react';
import {
  Printer,
  Download,
  RotateCcw,
  Edit3,
  CheckCircle2,
  Sparkles,
  BookOpen,
  FileText,
  Layers,
  Presentation,
} from 'lucide-react';
import { ACTIVITIES, Activity } from '../data/curriculumData';
import { KNOWLEDGE_SHEETS } from '../data/knowledgeSheetsData';
import {
  ActivityProgressRecord,
  CustomLessonOverride,
  LessonPlannerSettings,
  TeachingStatus,
  loadLessonOverrides,
  loadPlannerSettings,
  saveLessonOverrides,
  savePlannerSettings,
} from '../utils/storage';
import { TeacherAssistantPanel } from './TeacherAssistantPanel';
import { KnowledgeSheetView } from './KnowledgeSheetView';

export type PlannerViewMode = 'plan' | 'knowledge' | 'both';

interface LessonPlannerViewProps {
  initialActivityId?: number;
  initialViewMode?: 'plan' | 'knowledge';
  progressMap: Record<number, ActivityProgressRecord>;
  onUpdateProgress: (activityId: number, patch: Partial<ActivityProgressRecord>) => void;
  onStartPresentation?: (activity: Activity) => void;
}

export function LessonPlannerView({
  initialActivityId = 1,
  initialViewMode = 'plan',
  progressMap,
  onUpdateProgress,
  onStartPresentation,
}: LessonPlannerViewProps) {
  const [selectedId, setSelectedId] = useState<number>(initialActivityId);
  const [viewMode, setViewMode] = useState<PlannerViewMode>(initialViewMode);
  const [settings, setSettings] = useState<LessonPlannerSettings>(() => loadPlannerSettings());
  const [overrides, setOverrides] = useState<Record<number, CustomLessonOverride>>(() =>
    loadLessonOverrides()
  );
  const [isEditingContent, setIsEditingContent] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(false);

  useEffect(() => {
    setSelectedId(initialActivityId);
  }, [initialActivityId]);

  useEffect(() => {
    setViewMode(initialViewMode);
  }, [initialViewMode]);

  const activity = ACTIVITIES.find((a) => a.id === selectedId) || ACTIVITIES[0];
  const knowledgeSheet =
    KNOWLEDGE_SHEETS.find((k) => k.activityId === activity.id) || KNOWLEDGE_SHEETS[0];
  const currentOverride = overrides[activity.id] || {};
  const currentProgress: ActivityProgressRecord = progressMap[activity.id] || {
    status: 'not_started',
  };

  const mergedOutcome = currentOverride.learningOutcome ?? activity.learningOutcome;
  const mergedConcept = currentOverride.keyConcept ?? activity.keyConcept;
  const mergedObjectives = currentOverride.objectives ?? activity.objectives;
  const mergedMaterials = currentOverride.materials ?? activity.materials;
  const mergedCriteria = currentOverride.assessmentCriteria ?? activity.assessment.criteria;

  const updateSettings = (patch: Partial<LessonPlannerSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      savePlannerSettings(next);
      return next;
    });
  };

  const updateOverride = (patch: Partial<CustomLessonOverride>) => {
    setOverrides((prev) => {
      const next = {
        ...prev,
        [activity.id]: {
          ...prev[activity.id],
          ...patch,
        },
      };
      saveLessonOverrides(next);
      return next;
    });
  };

  const resetActivityOverride = () => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[activity.id];
      saveLessonOverrides(next);
      return next;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const handleExportWord = () => {
    const lessonPlanSection = `
      <h1>แผนการจัดการเรียนรู้รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี</h1>
      <h2>วิชา ปัญญาประดิษฐ์ (Artificial Intelligence: AI)</h2>
      <div class="meta">
        โรงเรียน: ${escapeHtml(settings.schoolName)} | ระดับชั้น: ${escapeHtml(settings.gradeLevel)} | ${escapeHtml(settings.semester)} ปีการศึกษา ${escapeHtml(settings.academicYear)}<br/>
        ครูผู้สอน: ${escapeHtml(settings.teacherName)}
      </div>
      <div class="box">
        <strong>กิจกรรมที่ ${activity.id}: ${escapeHtml(activity.title)}</strong> (${escapeHtml(activity.englishTitle)}) · เวลาเรียน ${activity.hours} ชั่วโมง (คู่มือครูหน้า ${escapeHtml(activity.bookPageNumber)})
      </div>
      <h3>๑. ผลการเรียนรู้</h3>
      <p>${escapeHtml(mergedOutcome)}</p>
      <h3>๒. สาระสำคัญ</h3>
      <p>${escapeHtml(mergedConcept)}</p>
      <h3>๓. จุดประสงค์การเรียนรู้</h3>
      <ol>${mergedObjectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ol>
      <h3>๔. สมรรถนะสำคัญของผู้เรียน</h3>
      <ul>${activity.competencies.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      <h3>๕. สื่อ อุปกรณ์ และแหล่งการเรียนรู้</h3>
      <ul>${mergedMaterials.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
      <h3>๖. กิจกรรมการเรียนรู้</h3>
      ${activity.teachingSteps
        .map((s) => `<div class="box"><strong>ขั้นที่ ${s.step}: ${escapeHtml(s.title)}</strong><br/>${escapeHtml(s.detail)}</div>`)
        .join('')}
      <h3>๗. การวัดและประเมินผล</h3>
      <p><strong>วิธีการ:</strong> ${escapeHtml(activity.assessment.methods.join(', '))}<br/><strong>เกณฑ์การผ่าน:</strong> ${escapeHtml(mergedCriteria)}</p>
      <h3>๘. บันทึกผลหลังการจัดการเรียนรู้</h3>
      <div class="box">
        <p><strong>ผลการจัดการเรียนรู้:</strong> ${escapeHtml(currentProgress.postNoteSuccess || '-')}</p>
        <p><strong>ปัญหาและอุปสรรค:</strong> ${escapeHtml(currentProgress.postNoteIssue || '-')}</p>
        <p><strong>ข้อเสนอแนะและแนวทางแก้ไข:</strong> ${escapeHtml(currentProgress.postNoteSuggestion || '-')}</p>
      </div>
      <table>
        <tr>
          <td style="text-align:center">ลงชื่อ......................................................ผู้สอน<br/>(${escapeHtml(settings.teacherName)})</td>
          <td style="text-align:center">ลงชื่อ......................................................ผู้บริหาร/ผู้ตรวจ<br/>(........................................................)</td>
        </tr>
      </table>
    `;

    const knowledgeSection = `
      <h1>ใบความรู้ที่ ${escapeHtml(knowledgeSheet.sheetNumber)} : ${escapeHtml(knowledgeSheet.title)}</h1>
      <div class="meta">
        รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ (AI) ชั้น ป.4–6 · กิจกรรมที่ ${activity.id}: ${escapeHtml(activity.title)}<br/>
        โรงเรียน: ${escapeHtml(settings.schoolName)} | ระดับชั้น: ${escapeHtml(settings.gradeLevel)} | ครูผู้สอน: ${escapeHtml(settings.teacherName)}
      </div>
      <div class="box">
        <strong>สาระน่ารู้เบื้องต้น:</strong> ${escapeHtml(knowledgeSheet.introSummary)}
      </div>
      ${knowledgeSheet.coreSections
        .map(
          (sec) => `
          <h3>${escapeHtml(sec.heading)}</h3>
          <p>${escapeHtml(sec.explanation)}</p>
          ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
          ${sec.example ? `<div class="box"><strong>ตัวอย่างประกอบ:</strong> ${escapeHtml(sec.example)}</div>` : ''}
        `
        )
        .join('')}
      <h3>คำศัพท์สำคัญประจำบทเรียน</h3>
      <table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;">
        <tr style="background:#f1f5f9;">
          <th style="text-align:left;width:35%;">คำศัพท์ (Term)</th>
          <th style="text-align:left;">ความหมาย (Meaning)</th>
        </tr>
        ${knowledgeSheet.vocabulary
          .map((v) => `<tr><td><strong>${escapeHtml(v.term)}</strong></td><td>${escapeHtml(v.meaning)}</td></tr>`)
          .join('')}
      </table>
      <h3>ตัวอย่างการประยุกต์ใช้ในชีวิตจริง</h3>
      <ul>${knowledgeSheet.realWorldExamples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')}</ul>
      <div class="box"><strong>จุดเน้นและข้อชวนคิด:</strong> ${escapeHtml(knowledgeSheet.thinkTip)}</div>
    `;

    const bodyHtml =
      viewMode === 'knowledge'
        ? knowledgeSection
        : viewMode === 'both'
        ? `${lessonPlanSection}<br clear="all" style="page-break-before:always" />${knowledgeSection}`
        : lessonPlanSection;

    const docTitle =
      viewMode === 'knowledge'
        ? `ใบความรู้ที่ ${knowledgeSheet.sheetNumber} กิจกรรมที่ ${activity.id}`
        : `แผนการจัดการเรียนรู้ กิจกรรมที่ ${activity.id}`;

    const fileName =
      viewMode === 'knowledge'
        ? `knowledge-sheet-ai-${knowledgeSheet.sheetNumber}.doc`
        : viewMode === 'both'
        ? `lesson-packet-ai-activity-${activity.id}.doc`
        : `lesson-plan-ai-activity-${activity.id}.doc`;

    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(docTitle)}</title>
        <style>
          body { font-family: 'Sarabun', 'TH Sarabun New', sans-serif; font-size: 14pt; line-height: 1.5; color: #111827; }
          h1 { font-size: 16pt; text-align: center; margin-bottom: 4pt; }
          h2 { font-size: 15pt; text-align: center; color: #312e81; margin-top: 0; }
          h3 { font-size: 14pt; margin-top: 14pt; margin-bottom: 4pt; border-bottom: 1px solid #cbd5e1; }
          .meta { text-align: center; font-size: 12pt; color: #475569; margin-bottom: 14pt; }
          .box { background: #f8fafc; border: 1px solid #cbd5e1; padding: 8pt; margin: 6pt 0; }
          table { width: 100%; border-collapse: collapse; margin-top: 8pt; }
          td, th { vertical-align: top; padding: 6pt; }
        </style>
      </head>
      <body>
        ${bodyHtml}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const completedCount = ACTIVITIES.filter((a) => progressMap[a.id]?.status === 'completed').length;
  const completedHours = ACTIVITIES.filter((a) => progressMap[a.id]?.status === 'completed').reduce(
    (sum, a) => sum + a.hours,
    0
  );

  return (
    <div className="space-y-6">
      {/* Configuration Header (Hidden on print) */}
      <div className="print:hidden bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-semibold text-indigo-700 mb-1">
              เครื่องมือจัดทำแผนการจัดการเรียนรู้และใบความรู้ · สอนแล้ว {completedCount}/15 กิจกรรม ({completedHours}/40 ชม.)
            </div>
            <h2 className="text-2xl font-bold text-slate-800">แผนการสอน & ใบความรู้ประจำบท</h2>
            <p className="text-sm text-slate-600 mt-1">
              สลับดูแผนการจัดการเรียนรู้และใบความรู้สำหรับแจกนักเรียน แก้ไขข้อมูล และส่งออกเป็น PDF หรือไฟล์ Word (.doc)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onStartPresentation && (
              <button
                onClick={() => onStartPresentation(activity)}
                className="px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200 transition"
              >
                <Presentation className="w-4 h-4 text-amber-700" />
                <span>นำเสนอหน้าชั้น</span>
              </button>
            )}

            <button
              onClick={() => setShowAiPanel((v) => !v)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                showAiPanel
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>ผู้ช่วย AI ปรับแผน</span>
            </button>

            <button
              onClick={handleExportWord}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              <Download className="w-4 h-4" />
              <span>ส่งออก Word (.doc)</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์ / บันทึก PDF</span>
            </button>
          </div>
        </div>

        {/* Document Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl w-full sm:w-fit">
          {[
            { id: 'plan' as const, label: 'แผนการจัดการเรียนรู้', icon: FileText },
            {
              id: 'knowledge' as const,
              label: `ใบความรู้ที่ ${knowledgeSheet.sheetNumber}`,
              icon: BookOpen,
            },
            { id: 'both' as const, label: 'ชุดรวม (แผน + ใบความรู้)', icon: Layers },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
                  active
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
          <div className="lg:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">เลือกกิจกรรมที่</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500"
            >
              {ACTIVITIES.map((a) => (
                <option key={a.id} value={a.id}>
                  กิจกรรมที่ {a.id}: {a.title} ({a.hours} ชม.)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">ชื่อสถานศึกษา / โรงเรียน</label>
            <input
              type="text"
              value={settings.schoolName}
              onChange={(e) => updateSettings({ schoolName: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">ชื่อ-สกุล ครูผู้สอน</label>
            <input
              type="text"
              value={settings.teacherName}
              onChange={(e) => updateSettings({ teacherName: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">ระดับชั้น</label>
            <input
              type="text"
              value={settings.gradeLevel}
              onChange={(e) => updateSettings({ gradeLevel: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">ภาคเรียน / ปีการศึกษา</label>
            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={settings.semester}
                onChange={(e) => updateSettings({ semester: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ภาคเรียนที่ 1">เทอม 1</option>
                <option value="ภาคเรียนที่ 2">เทอม 2</option>
              </select>
              <input
                type="text"
                value={settings.academicYear}
                onChange={(e) => updateSettings({ academicYear: e.target.value })}
                placeholder="ปีการศึกษา"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Teaching Status & Edit Controls */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> สถานะการสอนบทนี้:
            </span>
            {(
              [
                { id: 'not_started', label: 'ยังไม่สอน' },
                { id: 'in_progress', label: 'กำลังสอน' },
                { id: 'completed', label: 'สอนเสร็จแล้ว' },
              ] as { id: TeachingStatus; label: string }[]
            ).map((s) => (
              <button
                key={s.id}
                onClick={() => onUpdateProgress(activity.id, { status: s.id })}
                className={`px-3 py-1.5 rounded-lg font-semibold border transition ${
                  currentProgress.status === s.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s.label}
              </button>
            ))}

            <input
              type="text"
              value={currentProgress.classroom || ''}
              onChange={(e) => onUpdateProgress(activity.id, { classroom: e.target.value })}
              placeholder="ห้องเรียน (เช่น ป.5/1)"
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 w-36"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditingContent((v) => !v)}
              className={`px-3 py-1.5 rounded-lg font-semibold border flex items-center gap-1.5 transition ${
                isEditingContent
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingContent ? 'เสร็จสิ้นการแก้ไขเนื้อหา' : 'แก้ไขข้อความในแผน'}</span>
            </button>

            {Object.keys(currentOverride).length > 0 && (
              <button
                onClick={resetActivityOverride}
                className="px-3 py-1.5 rounded-lg font-semibold text-slate-600 hover:text-rose-600 border border-slate-200 bg-white flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>คืนค่า สสวท.</span>
              </button>
            )}
          </div>
        </div>

        {/* Optional AI Helper Panel */}
        {showAiPanel && <TeacherAssistantPanel activity={activity} />}

        {/* Inline Edit Form for Lesson Content */}
        {isEditingContent && (
          <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl space-y-3 text-xs">
            <div className="font-bold text-amber-900">
              ปรับแก้เนื้อหาเฉพาะกิจกรรมที่ {activity.id} (บันทึกอัตโนมัติในเบราว์เซอร์)
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">ผลการเรียนรู้</label>
              <textarea
                rows={2}
                value={mergedOutcome}
                onChange={(e) => updateOverride({ learningOutcome: e.target.value })}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">สาระสำคัญ</label>
              <textarea
                rows={3}
                value={mergedConcept}
                onChange={(e) => updateOverride({ keyConcept: e.target.value })}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  จุดประสงค์การเรียนรู้ (แยกบรรทัดละ 1 ข้อ)
                </label>
                <textarea
                  rows={4}
                  value={mergedObjectives.join('\n')}
                  onChange={(e) =>
                    updateOverride({
                      objectives: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                    })
                  }
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  สื่อและอุปกรณ์ (แยกบรรทัดละ 1 รายการ)
                </label>
                <textarea
                  rows={4}
                  value={mergedMaterials.join('\n')}
                  onChange={(e) =>
                    updateOverride({
                      materials: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                    })
                  }
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">เกณฑ์การตัดสินผ่านการประเมิน</label>
              <input
                type="text"
                value={mergedCriteria}
                onChange={(e) => updateOverride({ assessmentCriteria: e.target.value })}
                className="w-full p-2 bg-white border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        )}
      </div>

      {/* Printable Sheet: Lesson Plan */}
      {(viewMode === 'plan' || viewMode === 'both') && (
        <div className="bg-white rounded-2xl border border-slate-200 print:border-none print:shadow-none print:p-0 print:m-0 print:max-w-none print:w-full p-8 sm:p-12 max-w-4xl mx-auto text-slate-900 font-['Sarabun',sans-serif] leading-relaxed text-sm">
          <div className="text-center space-y-1 border-b pb-6 mb-6">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">
              แผนการจัดการเรียนรู้รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี
            </h1>
            <h2 className="text-base sm:text-lg font-bold text-indigo-900">
              วิชา ปัญญาประดิษฐ์ (Artificial Intelligence: AI)
            </h2>
            <p className="text-xs text-slate-600">
              ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พุทธศักราช ๒๕๕๑ (ฉบับปรับปรุง ๒๕๖๐) · สสวท.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-700 pt-3">
              <span>
                <strong>โรงเรียน:</strong> {settings.schoolName}
              </span>
              <span>·</span>
              <span>
                <strong>ระดับชั้น:</strong> {settings.gradeLevel}
                {currentProgress.classroom ? ` (${currentProgress.classroom})` : ''}
              </span>
              <span>·</span>
              <span>
                <strong>{settings.semester}</strong> ปีการศึกษา {settings.academicYear}
              </span>
              <span>·</span>
              <span>
                <strong>ครูผู้สอน:</strong> {settings.teacherName}
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border text-xs">
              <span>
                <strong>หน่วยการเรียนรู้/กิจกรรมที่ {activity.id}:</strong> {activity.title} ({activity.englishTitle})
              </span>
              <span>
                <strong>เวลาเรียน:</strong> {activity.hours} ชั่วโมง (คู่มือครูหน้า {activity.bookPageNumber})
              </span>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 mb-1">๑. ผลการเรียนรู้ (Learning Outcome)</h3>
              <p className="text-xs text-slate-700 pl-4">{mergedOutcome}</p>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 mb-1">๒. สาระสำคัญ (Key Concept)</h3>
              <p className="text-xs text-slate-700 pl-4 leading-relaxed">{mergedConcept}</p>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 mb-1">๓. จุดประสงค์การเรียนรู้ (Objectives)</h3>
              <ul className="text-xs text-slate-700 pl-8 list-decimal space-y-1">
                {mergedObjectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 mb-1">๔. สมรรถนะสำคัญของผู้เรียน</h3>
              <ul className="text-xs text-slate-700 pl-8 list-disc space-y-1">
                {activity.competencies.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 mb-1">๕. สื่อ อุปกรณ์ และแหล่งการเรียนรู้</h3>
              <ul className="text-xs text-slate-700 pl-8 list-disc space-y-1">
                {mergedMaterials.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            <h3 className="font-bold text-sm text-slate-900 border-b pb-1">
              ๖. กิจกรรมการเรียนรู้ (แนวทาง สสวท. ข้อ ๗.๒)
            </h3>
            <div className="space-y-3 text-xs pl-2">
              {activity.teachingSteps.map((s) => (
                <div key={s.step} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="font-bold text-indigo-900 mb-1">
                    ขั้นที่ {s.step}: {s.title}
                  </div>
                  <p className="text-slate-700 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 border-b pb-1">
              ๗. การวัดและประเมินผลการเรียนรู้
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pl-2">
              <div className="p-3 bg-slate-50 rounded-lg border">
                <strong>วิธีการและเครื่องมือวัดผล:</strong>
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-700">
                  {activity.assessment.methods.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border">
                <strong>เกณฑ์การตัดสินผ่านการประเมิน:</strong>
                <p className="mt-1 text-slate-700">{mergedCriteria}</p>
              </div>
            </div>
          </div>

          {/* Interactive Post-teaching notes (Saved per activity and printable!) */}
          <div className="space-y-4 pt-4 border-t border-slate-300 text-xs print:avoid-break">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">๘. บันทึกผลหลังการจัดการเรียนรู้</h3>
              <span className="print:hidden text-[11px] text-slate-500">
                พิมพ์บันทึกได้เลย (บันทึกอัตโนมัติ)
              </span>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ผลการจัดการเรียนรู้:</label>
                <textarea
                  rows={2}
                  value={currentProgress.postNoteSuccess || ''}
                  onChange={(e) => onUpdateProgress(activity.id, { postNoteSuccess: e.target.value })}
                  placeholder="บันทึกความเข้าใจของนักเรียนและผลการทำใบกิจกรรม..."
                  className="print:hidden w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <div className="hidden print:block border border-slate-300 rounded p-3 min-h-[42px] text-slate-800 whitespace-pre-line">
                  {currentProgress.postNoteSuccess || '....................................................................................................................'}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ปัญหาและอุปสรรค:</label>
                <textarea
                  rows={2}
                  value={currentProgress.postNoteIssue || ''}
                  onChange={(e) => onUpdateProgress(activity.id, { postNoteIssue: e.target.value })}
                  placeholder="บันทึกปัญหาที่พบระหว่างสอน (ถ้ามี)..."
                  className="print:hidden w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <div className="hidden print:block border border-slate-300 rounded p-3 min-h-[42px] text-slate-800 whitespace-pre-line">
                  {currentProgress.postNoteIssue || '....................................................................................................................'}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ข้อเสนอแนะและแนวทางแก้ไข:</label>
                <textarea
                  rows={2}
                  value={currentProgress.postNoteSuggestion || ''}
                  onChange={(e) => onUpdateProgress(activity.id, { postNoteSuggestion: e.target.value })}
                  placeholder="แนวทางปรับปรุงในการสอนครั้งถัดไป..."
                  className="print:hidden w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <div className="hidden print:block border border-slate-300 rounded p-3 min-h-[42px] text-slate-800 whitespace-pre-line">
                  {currentProgress.postNoteSuggestion || '....................................................................................................................'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 text-center text-xs">
              <div>
                <p>ลงชื่อ......................................................ผู้สอน</p>
                <p className="mt-1">({settings.teacherName})</p>
                <p className="text-slate-500">ตำแหน่ง ครูผู้สอน</p>
              </div>
              <div>
                <p>ลงชื่อ......................................................ผู้บริหาร/ผู้ตรวจ</p>
                <p className="mt-1">(........................................................)</p>
                <p className="text-slate-500">ตำแหน่ง ผู้อำนวยการโรงเรียน</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Printable Sheet: Knowledge Sheet */}
      {(viewMode === 'knowledge' || viewMode === 'both') && (
        <div className={viewMode === 'both' ? 'print:break-before-page mt-8 print:mt-0' : ''}>
          <KnowledgeSheetView
            sheet={knowledgeSheet}
            activityTitle={activity.title}
            englishTitle={activity.englishTitle}
            hours={activity.hours}
            schoolName={settings.schoolName}
            teacherName={settings.teacherName}
            gradeLevel={settings.gradeLevel}
            semester={settings.semester}
            academicYear={settings.academicYear}
            classroom={currentProgress.classroom}
            variant="printable"
          />
        </div>
      )}
    </div>
  );
}
