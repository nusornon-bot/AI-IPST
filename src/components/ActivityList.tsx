import React, { useState } from 'react';
import {
  Search,
  Clock,
  Tag,
  FileText,
  ChevronRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Presentation,
} from 'lucide-react';
import { ACTIVITIES, Activity } from '../data/curriculumData';
import { AI_COMPETENCY_MATRIX } from '../data/curriculumDataExtended';
import { ActivityProgressRecord, TeachingStatus } from '../utils/storage';

interface ActivityListProps {
  onSelectActivity: (activity: Activity) => void;
  onOpenPdf: (page: number) => void;
  onGoToWorksheets: (worksheetId?: string) => void;
  onStartPresentation?: (activity: Activity) => void;
  progressMap: Record<number, ActivityProgressRecord>;
  onUpdateStatus: (activityId: number, status: TeachingStatus) => void;
}

const STATUS_META: Record<
  TeachingStatus,
  { label: string; badgeClass: string; next: TeachingStatus }
> = {
  not_started: {
    label: 'ยังไม่สอน',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
    next: 'in_progress',
  },
  in_progress: {
    label: 'กำลังสอน',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    next: 'completed',
  },
  completed: {
    label: 'สอนแล้ว',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    next: 'not_started',
  },
};

export function ActivityList({
  onSelectActivity,
  onOpenPdf,
  onGoToWorksheets,
  onStartPresentation,
  progressMap,
  onUpdateStatus,
}: ActivityListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHours, setSelectedHours] = useState<number | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<TeachingStatus | 'all'>('all');
  const [showAllTags, setShowAllTags] = useState(false);

  const allTags = Array.from(new Set(ACTIVITIES.flatMap((a) => a.tags)));
  const visibleTags = showAllTags ? allTags : allTags.slice(0, 8);

  const completedActivities = ACTIVITIES.filter(
    (a) => progressMap[a.id]?.status === 'completed'
  );
  const completedHours = completedActivities.reduce((sum, a) => sum + a.hours, 0);
  const inProgressCount = ACTIVITIES.filter(
    (a) => progressMap[a.id]?.status === 'in_progress'
  ).length;
  const totalHours = ACTIVITIES.reduce((sum, a) => sum + a.hours, 0);

  const filteredActivities = ACTIVITIES.filter((act) => {
    const matchesSearch =
      act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.englishTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.learningOutcome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.keyConcept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.worksheets.some((w) => w.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesHours = selectedHours === 'all' || act.hours === selectedHours;
    const matchesTag = selectedTag === 'all' || act.tags.includes(selectedTag);
    const currentStatus: TeachingStatus = progressMap[act.id]?.status || 'not_started';
    const matchesStatus = statusFilter === 'all' || currentStatus === statusFilter;

    return matchesSearch && matchesHours && matchesTag && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Hero Curriculum Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="text-xs font-semibold text-indigo-200">
            โครงสร้างหลักสูตรรายวิชาเพิ่มเติม ป.4–6 · สถาบันส่งเสริมการสอนวิทยาศาสตร์และเทคโนโลยี (สสวท.)
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-balance">
            คู่มือครูปัญญาประดิษฐ์ (AI) ระดับประถมศึกษา
          </h2>
          <p className="text-sm sm:text-base text-indigo-100 leading-relaxed font-light max-w-3xl">
            สำรวจแผนการสอนครบ 15 กิจกรรม ใบงานพร้อมเฉลย ภาคผนวก ก–ข ห้องทดลอง AI เสมือนจริง 9 กิจกรรม แบบทดสอบท้ายบท และตัวช่วย AI สำหรับครูผู้สอน
          </p>

          {/* Metrics & Teaching Progress */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15 tabular-nums">
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-2xl font-bold font-mono text-amber-300">15</div>
              <div className="text-xs text-indigo-200">กิจกรรมการเรียนรู้</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-2xl font-bold font-mono text-emerald-300">
                {completedHours}/{totalHours}
              </div>
              <div className="text-xs text-indigo-200">ชั่วโมงที่สอนแล้ว</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-2xl font-bold font-mono text-sky-300">
                {completedActivities.length}/15
              </div>
              <div className="text-xs text-indigo-200">
                บทที่สอนเสร็จ ({inProgressCount} กำลังสอน)
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10">
              <div className="text-2xl font-bold font-mono text-purple-300">236</div>
              <div className="text-xs text-indigo-200">หน้าเอกสาร สสวท.</div>
            </div>
          </div>

          {/* 40-Hour Progress Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs text-indigo-200 tabular-nums">
              <span>ความคืบหน้าการสอนตลอดหลักสูตร (40 ชั่วโมง)</span>
              <span className="font-mono font-bold text-white">
                {Math.round((completedHours / totalHours) * 100)}%
              </span>
            </div>
            <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${(completedHours / totalHours) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* AI Competency Framework (5 Big Ideas) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800 text-base">
              กรอบการเรียนรู้ปัญญาประดิษฐ์สำหรับระดับประถมศึกษา (5 AI Domains)
            </h3>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline">อิงตามมาตรฐานสากลและแนวทาง สสวท.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {AI_COMPETENCY_MATRIX.map((matrix, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs flex flex-col justify-between"
            >
              <div>
                <div className="font-bold text-slate-900 mb-1">{matrix.domain}</div>
                <p className="text-slate-600 text-[11px] leading-relaxed mb-2">{matrix.description}</p>
              </div>
              <div className="pt-2 border-t border-slate-200/60 text-[10px] text-indigo-700 font-semibold">
                กิจกรรม: {matrix.relatedActivities.map((a) => `บ.${a}`).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นหาชื่อกิจกรรม, สาระสำคัญ, คำสำคัญ (เช่น ต้นไม้ตัดสินใจ, Scratch, ไดโนเสาร์)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Hour Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['all', 2, 3, 4, 5] as const).map((h) => (
                <button
                  key={h}
                  onClick={() => setSelectedHours(h)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    selectedHours === h
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {h === 'all' ? 'ทุกชั่วโมง' : `${h} ชม.`}
                </button>
              ))}
            </div>

            {/* Teaching Progress Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as TeachingStatus | 'all')}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">สถานะการสอน: ทั้งหมด</option>
              <option value="not_started">ยังไม่สอน</option>
              <option value="in_progress">กำลังสอน</option>
              <option value="completed">สอนแล้ว</option>
            </select>
          </div>
        </div>

        {/* Tag Filter Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-500 mr-1 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> หัวข้อ:
          </span>
          <button
            onClick={() => setSelectedTag('all')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
              selectedTag === 'all'
                ? 'bg-slate-800 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            ทั้งหมด ({ACTIVITIES.length})
          </button>
          {visibleTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                selectedTag === tag
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {tag}
            </button>
          ))}
          {allTags.length > 8 && (
            <button
              onClick={() => setShowAllTags((v) => !v)}
              className="px-2.5 py-1 text-[11px] font-semibold text-indigo-600 hover:underline"
            >
              {showAllTags ? 'ย่อหัวข้อ' : `ดูทั้งหมด (${allTags.length})`}
            </button>
          )}
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredActivities.map((act) => {
          const status: TeachingStatus = progressMap[act.id]?.status || 'not_started';
          const statusMeta = STATUS_META[status];

          return (
            <div
              key={act.id}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 transition-all duration-200 p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono tabular-nums">
                      {act.id}
                    </span>
                    <span className="text-xs text-slate-500 font-mono tabular-nums flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {act.hours} ชม.
                    </span>
                  </div>

                  {/* Interactive Progress Toggle */}
                  <button
                    onClick={() => onUpdateStatus(act.id, statusMeta.next)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition whitespace-nowrap ${statusMeta.badgeClass}`}
                    title="คลิกเพื่อเปลี่ยนสถานะการสอน"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{statusMeta.label}</span>
                  </button>
                </div>

                {/* Titles */}
                <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition">
                  {act.title}
                </h3>
                <p className="text-xs text-slate-500 font-normal mb-3">
                  {act.englishTitle} · คู่มือครูหน้า {act.bookPageNumber}
                </p>

                {/* Learning Outcome */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 mb-3 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  <span className="font-semibold text-slate-800">ผลการเรียนรู้:</span> {act.learningOutcome}
                </div>

                {/* Worksheets list with deep link */}
                {act.worksheets.length > 0 && (
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3 h-3 text-indigo-500" />
                        ใบกิจกรรม ({act.worksheets.length} ใบ)
                      </span>
                      <button
                        onClick={() => onGoToWorksheets(act.worksheets[0]?.id)}
                        className="text-indigo-600 hover:underline text-[11px] font-semibold"
                      >
                        เปิดคลังใบงาน →
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {act.worksheets.map((w) => (
                        <button
                          key={w.id}
                          onClick={() => onGoToWorksheets(w.id)}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200/70 font-medium transition cursor-pointer text-left"
                        >
                          ใบงาน {w.id}: {w.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onOpenPdf(act.startPage)}
                    className="text-xs text-slate-500 hover:text-indigo-600 font-medium flex items-center gap-1 transition"
                    title={`เปิดหน้า PDF ${act.startPage}`}
                  >
                    <FileText className="w-3.5 h-3.5" /> หน้า {act.startPage}
                  </button>

                  {onStartPresentation && (
                    <button
                      onClick={() => onStartPresentation(act)}
                      className="text-xs text-slate-500 hover:text-amber-700 font-medium flex items-center gap-1 transition"
                      title="เปิดสไลด์นำเสนอหน้าชั้นเรียน"
                    >
                      <Presentation className="w-3.5 h-3.5" /> สไลด์สอน
                    </button>
                  )}
                </div>

                <button
                  onClick={() => onSelectActivity(act)}
                  className="px-3.5 py-1.5 bg-indigo-50 group-hover:bg-indigo-600 text-indigo-700 group-hover:text-white rounded-xl text-xs font-semibold transition flex items-center gap-1"
                >
                  <span>ดูแผนการสอน</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h4 className="text-base font-bold text-slate-700">ไม่พบกิจกรรมที่ค้นหา</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            ลองปรับเปลี่ยนคำค้นหา หรือเลือกตัวกรองชั่วโมงและสถานะเป็น &ldquo;ทั้งหมด&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
