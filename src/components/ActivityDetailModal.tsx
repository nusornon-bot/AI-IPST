import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  Target,
  Award,
  CheckCircle2,
  Layers,
  FileText,
  Printer,
  Sparkles,
  ListOrdered,
  HelpCircle,
  ChevronRight,
  BookOpen,
  Presentation,
  Blocks,
  ExternalLink,
} from 'lucide-react';
import { Activity } from '../data/curriculumData';
import { APPENDIX_B_DATA } from '../data/curriculumDataExtended';
import { KNOWLEDGE_SHEETS } from '../data/knowledgeSheetsData';
import {
  PICTOBLOX_LINKS,
  getPictoBloxProjectByActivityId,
} from '../data/pictobloxData';
import { getUnpluggedKitByActivityId } from '../data/unpluggedKitsData';
import { TeacherAssistantPanel } from './TeacherAssistantPanel';
import { KnowledgeSheetView } from './KnowledgeSheetView';

interface ActivityDetailModalProps {
  activity: Activity | null;
  onClose: () => void;
  onOpenPdf: (page: number) => void;
  onGoToPlanner: (activityId: number, viewMode?: 'plan' | 'knowledge') => void;
  onGoToWorksheets?: (worksheetId?: string) => void;
  onStartPresentation?: (activity: Activity) => void;
  onOpenPictoBlox?: (projectId: string) => void;
  onOpenUnpluggedKit?: (kitId: string) => void;
}

export function ActivityDetailModal({
  activity,
  onClose,
  onOpenPdf,
  onGoToPlanner,
  onGoToWorksheets,
  onStartPresentation,
  onOpenPictoBlox,
  onOpenUnpluggedKit,
}: ActivityDetailModalProps) {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'steps' | 'knowledge' | 'worksheets' | 'answers' | 'ai-helper'
  >('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [activity?.id]);

  if (!activity) return null;

  const appBItem = APPENDIX_B_DATA.find((b) => b.chapterId === activity.id);
  const knowledgeSheet =
    KNOWLEDGE_SHEETS.find((k) => k.activityId === activity.id) || KNOWLEDGE_SHEETS[0];
  const pictoBloxProject = getPictoBloxProjectByActivityId(activity.id);
  const unpluggedKit = getUnpluggedKitByActivityId(activity.id);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-indigo-200 text-xs font-mono">
              <span>กิจกรรมที่ {activity.id}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activity.hours} ชั่วโมง (คู่มือครูหน้า {activity.bookPageNumber})
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {activity.title}
            </h2>
            <p className="text-xs text-indigo-200 font-light">
              {activity.englishTitle} · กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี (สสวท.)
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Subnav */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-6 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'overview', label: 'ภาพรวม & จุดประสงค์', icon: Target },
            { id: 'steps', label: 'ขั้นตอนการจัดกิจกรรม', icon: ListOrdered },
            { id: 'knowledge', label: 'ใบความรู้', icon: BookOpen },
            { id: 'worksheets', label: `ใบกิจกรรม (${activity.worksheets.length})`, icon: FileText },
            { id: 'answers', label: 'แนวคำตอบ & เฉลย', icon: CheckCircle2 },
            { id: 'ai-helper', label: 'ผู้ช่วย AI ครู', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-3 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                  isSel
                    ? 'border-indigo-600 text-indigo-700 bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 text-xs sm:text-sm">
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-1.5">
                <div className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-indigo-600" /> ผลการเรียนรู้ตามหลักสูตร
                </div>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {activity.learningOutcome}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" /> สาระสำคัญ (Key Concept)
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {activity.keyConcept}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> จุดประสงค์การเรียนรู้
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activity.objectives.map((obj, i) => (
                    <div key={i} className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-slate-700 text-xs leading-relaxed">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-purple-600" /> สมรรถนะสำคัญของผู้เรียน
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activity.competencies.map((comp, i) => (
                    <div key={i} className="p-3 bg-purple-50/50 border border-purple-100 rounded-xl text-xs text-purple-950">
                      • {comp}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-600" /> สื่อ อุปกรณ์ และแหล่งเรียนรู้
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activity.materials.map((mat, i) => (
                    <li key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 flex items-center gap-2">
                      <span className="text-indigo-500 font-bold">✓</span>
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pictoBloxProject && (
                <div className="p-4 bg-indigo-50/60 border border-indigo-200 rounded-2xl space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold text-indigo-700">
                        สื่อเสริมภาคปฏิบัติ · PictoBlox ({pictoBloxProject.extensions.join(' + ')})
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {pictoBloxProject.title}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {pictoBloxProject.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onOpenPictoBlox && (
                      <button
                        type="button"
                        onClick={() => onOpenPictoBlox(pictoBloxProject.id)}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Blocks className="w-3.5 h-3.5" />
                        <span>ดูคู่มือและสูตรบล็อก PictoBlox</span>
                      </button>
                    )}
                    <a
                      href={PICTOBLOX_LINKS.webEditor}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
                    >
                      <span>เปิด pictoblox.ai</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {unpluggedKit && onOpenUnpluggedKit && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-indigo-700">
                      ชุดบัตรภาพและอุปกรณ์ Unplugged พร้อมพิมพ์ A4 · {unpluggedKit.cards.length} ใบ
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {unpluggedKit.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {unpluggedKit.skillFocus}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenUnpluggedKit(unpluggedKit.id)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>เปิดชุดบัตรภาพพร้อมพิมพ์</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'steps' && (
            <div className="space-y-4">
              <div className="text-xs text-slate-500">
                แนวทางการจัดกิจกรรมการเรียนรู้ 3 ขั้นตอน อิงตามคู่มือครู สสวท. หัวข้อ 7.2:
              </div>

              <div className="space-y-4">
                {activity.teachingSteps.map((step) => (
                  <div key={step.step} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold">
                        ขั้นที่ {step.step}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm">{step.title}</h4>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed pl-1">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2 mt-6">
                <div className="text-xs font-bold text-emerald-900">
                  การวัดและประเมินผล (Assessment Rubrics)
                </div>
                <div className="text-xs text-emerald-800">
                  <strong>วิธีการประเมิน:</strong> {activity.assessment.methods.join(', ')}
                </div>
                <div className="text-xs text-emerald-800">
                  <strong>เกณฑ์การผ่าน:</strong> {activity.assessment.criteria}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="text-xs text-slate-600">
                  ใบความรู้ประกอบการจัดกิจกรรมการเรียนรู้ สำหรับแจกนักเรียนหรือสรุปก่อนเริ่มบทเรียน
                </div>
                <button
                  onClick={() => onGoToPlanner(activity.id, 'knowledge')}
                  className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>พิมพ์ / ส่งออกใบความรู้ (.doc / PDF)</span>
                </button>
              </div>

              <KnowledgeSheetView
                sheet={knowledgeSheet}
                activityTitle={activity.title}
                englishTitle={activity.englishTitle}
                hours={activity.hours}
                variant="embedded"
              />
            </div>
          )}

          {activeTab === 'worksheets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  ใบกิจกรรมที่ใช้ในการจัดการเรียนรู้สำหรับนักเรียน ป.4–6:
                </div>
                {onGoToWorksheets && (
                  <button
                    onClick={() => {
                      onClose();
                      onGoToWorksheets(activity.worksheets[0]?.id);
                    }}
                    className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 transition"
                  >
                    <span>ไปที่คลังใบงาน & พิมพ์แจกนักเรียน</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {activity.worksheets.map((ws) => (
                <div key={ws.id} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-mono font-bold">
                        ใบกิจกรรม {ws.id}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm">{ws.title}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500 font-mono">เวลา {ws.time}</span>
                      {onGoToWorksheets && (
                        <button
                          onClick={() => {
                            onClose();
                            onGoToWorksheets(ws.id);
                          }}
                          className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[11px] font-semibold transition"
                        >
                          เปิดใบงานนี้ →
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">
                    {ws.description}
                  </p>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-700">ประเด็นคำถามสำคัญในการทำกิจกรรม:</div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {ws.keyQuestions.map((q, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-indigo-600 font-bold">•</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'answers' && (
            <div className="space-y-5">
              <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    เฉลยภาคผนวก ก: แนวคำตอบใบกิจกรรม
                  </div>
                  <span className="text-[11px] text-emerald-700 font-mono">คู่มือครูหน้า 161–211</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  {activity.answerKeySummary}
                </p>
              </div>

              {appBItem && (
                <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      เฉลยภาคผนวก ข: แบบฝึกหัดท้ายบทและร่วมคิดร่วมทำ
                    </div>
                    <span className="text-[11px] text-blue-700 font-mono">คู่มือครูหน้า 212–234</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-blue-100 text-xs text-slate-700 space-y-1">
                    <div className="font-bold text-slate-800">ร่วมคิดร่วมทำ:</div>
                    <p className="text-slate-600 whitespace-pre-line">{appBItem.collaborativeTask.answer}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="font-bold text-xs text-slate-800">{appBItem.exercise.title}:</div>
                    {appBItem.exercise.items.map((item, idx) => (
                      <div key={idx} className="bg-white p-3.5 rounded-xl border border-blue-100 text-xs space-y-1">
                        <div className="font-semibold text-slate-800">ถาม: {item.question}</div>
                        <div className="text-emerald-800 font-medium">ตอบ: {item.answer}</div>
                        {item.explanation && (
                          <div className="text-[11px] text-slate-500 italic mt-1">
                            หมายเหตุ: {item.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'ai-helper' && <TeacherAssistantPanel activity={activity} />}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onOpenPdf(activity.startPage)}
              className="flex-1 sm:flex-initial px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>เปิดหน้า PDF ({activity.startPage})</span>
            </button>

            {onStartPresentation && (
              <button
                onClick={() => onStartPresentation(activity)}
                className="flex-1 sm:flex-initial px-4 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>นำเสนอหน้าชั้น</span>
              </button>
            )}

            <button
              onClick={() => onGoToPlanner(activity.id, 'knowledge')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>ส่งออกใบความรู้</span>
            </button>

            <button
              onClick={() => onGoToPlanner(activity.id, 'plan')}
              className="flex-1 sm:flex-initial px-4 py-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>ส่งออกแผนการสอน</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold transition"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
