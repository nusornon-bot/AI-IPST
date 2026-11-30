import React, { useState } from 'react';
import { Sparkles, RefreshCw, AlertCircle, Lightbulb, HelpCircle, CheckCircle2 } from 'lucide-react';
import { Activity } from '../data/curriculumData';

interface TeacherAssistantPanelProps {
  activity: Activity;
}

interface DifferentiateResponse {
  adaptedSummary: string;
  analogyForKids: string;
  classroomActivities: string[];
  extraChallengeQuestions: string[];
  teachingTip: string;
}

export function TeacherAssistantPanel({ activity }: TeacherAssistantPanelProps) {
  const [targetGrade, setTargetGrade] = useState<'ป.4' | 'ป.5' | 'ป.6'>('ป.5');
  const [learnerNeed, setLearnerNeed] = useState<'พื้นฐาน (เน้นเข้าใจง่าย)' | 'ปานกลาง (ตามคู่มือ สสวท.)' | 'ท้าทาย (สำหรับผู้เรียนเร็ว)'>('ปานกลาง (ตามคู่มือ สสวท.)');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DifferentiateResponse | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/teacher-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'differentiate',
          activityId: activity.id,
          activityTitle: `กิจกรรมที่ ${activity.id}: ${activity.title}`,
          learningOutcome: activity.learningOutcome,
          keyConcept: activity.keyConcept,
          targetGrade,
          learnerNeed,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'ไม่สามารถเรียกผู้ช่วย AI ได้');
      }
      setResult(data as DifferentiateResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            ผู้ช่วย AI ออกแบบกิจกรรมเฉพาะระดับชั้น (อิงเนื้อหา สสวท.)
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            ปรับคำอธิบาย ตัวอย่างเปรียบเทียบ และคำถามเสริมสำหรับกิจกรรมที่ {activity.id}: {activity.title}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold text-slate-700 mb-1">ระดับชั้นผู้เรียน</label>
          <select
            value={targetGrade}
            onChange={(e) => setTargetGrade(e.target.value as typeof targetGrade)}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ป.4">ประถมศึกษาปีที่ 4</option>
            <option value="ป.5">ประถมศึกษาปีที่ 5</option>
            <option value="ป.6">ประถมศึกษาปีที่ 6</option>
          </select>
        </div>

        <div className="sm:col-span-6">
          <label className="block text-xs font-semibold text-slate-700 mb-1">ระดับความพร้อมของกลุ่มผู้เรียน</label>
          <select
            value={learnerNeed}
            onChange={(e) => setLearnerNeed(e.target.value as typeof learnerNeed)}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="พื้นฐาน (เน้นเข้าใจง่าย)">พื้นฐาน (เน้นตัวอย่างใกล้ตัวและเข้าใจง่าย)</option>
            <option value="ปานกลาง (ตามคู่มือ สสวท.)">ปานกลาง (ตามแนวทางคู่มือครู สสวท.)</option>
            <option value="ท้าทาย (สำหรับผู้เรียนเร็ว)">ท้าทาย (โจทย์ต่อยอดสำหรับนักเรียนที่ทำเสร็จเร็ว)</option>
          </select>
        </div>

        <div className="sm:col-span-3">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-semibold text-xs rounded-xl transition flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>กำลังสร้าง...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>ขอคำแนะนำ AI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="space-y-3 pt-2">
          <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5">
            <div className="text-xs font-bold text-indigo-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              แนวทางปรับกิจกรรมสำหรับ {targetGrade} ({learnerNeed})
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{result.adaptedSummary}</p>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5">
            <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              คำเปรียบเทียบให้เด็กเข้าใจง่าย (Analogy)
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{result.analogyForKids}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
              <div className="text-xs font-bold text-slate-800">กิจกรรมเสริมในห้องเรียน</div>
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                {result.classroomActivities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
                คำถามชวนคิดเพิ่มเติม
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 list-decimal pl-4">
                {result.extraChallengeQuestions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900">
            <strong>เคล็ดลับสำหรับครู:</strong> {result.teachingTip}
          </div>
        </div>
      )}
    </div>
  );
}
