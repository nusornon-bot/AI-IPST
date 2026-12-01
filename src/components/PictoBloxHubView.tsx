import React, { useState, useEffect } from 'react';
import {
  Blocks,
  ExternalLink,
  Download,
  Copy,
  Check,
  Camera,
  Mic,
  Clock,
  BookOpen,
  FlaskConical,
  Lightbulb,
  ListChecks,
  Puzzle,
} from 'lucide-react';
import {
  PICTOBLOX_LINKS,
  PICTOBLOX_CATEGORY_FILTERS,
  PICTOBLOX_PROJECTS,
  PictoBloxCategory,
  PictoBloxBlockStep,
  PictoBloxProject,
} from '../data/pictobloxData';

interface PictoBloxHubViewProps {
  initialProjectId?: string;
  onGoToPlanner?: (activityId: number) => void;
  onOpenLab?: (labId: number) => void;
}

const BLOCK_STYLES: Record<
  PictoBloxBlockStep['category'],
  { bg: string; label: string }
> = {
  events: { bg: 'bg-amber-600 text-white', label: 'Events' },
  control: { bg: 'bg-orange-600 text-white', label: 'Control' },
  ai: { bg: 'bg-indigo-600 text-white', label: 'AI Ext' },
  looks: { bg: 'bg-violet-700 text-white', label: 'Looks' },
  sound: { bg: 'bg-pink-700 text-white', label: 'Speech' },
  sensing: { bg: 'bg-sky-700 text-white', label: 'Sensing' },
};

export function PictoBloxHubView({
  initialProjectId,
  onGoToPlanner,
  onOpenLab,
}: PictoBloxHubViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<PictoBloxCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId || PICTOBLOX_PROJECTS[0].id
  );
  const [copiedProjectId, setCopiedProjectId] = useState<string | null>(null);

  useEffect(() => {
    if (initialProjectId) {
      const exists = PICTOBLOX_PROJECTS.some((p) => p.id === initialProjectId);
      if (exists) {
        setSelectedCategory('all');
        setSelectedProjectId(initialProjectId);
      }
    }
  }, [initialProjectId]);

  const filteredProjects =
    selectedCategory === 'all'
      ? PICTOBLOX_PROJECTS
      : PICTOBLOX_PROJECTS.filter((p) => p.category === selectedCategory);

  const activeProject: PictoBloxProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ||
    filteredProjects[0] ||
    PICTOBLOX_PROJECTS[0];

  const handleCopyGuide = async (project: PictoBloxProject) => {
    const lines = [
      `สื่อเสริม PictoBlox — ${project.activityLabel}: ${project.title} (${project.englishTitle})`,
      `เว็บไซต์ใช้งาน: ${PICTOBLOX_LINKS.webEditor}`,
      `ส่วนเสริม (Add Extension): ${project.extensions.join(', ')}`,
      `เวลาโดยประมาณ: ${project.durationMinutes} นาที | ระดับ: ${project.difficulty}`,
      '',
      'ขั้นตอนการเตรียมโปรเจกต์:',
      ...project.setupSteps.map((s, idx) => `${idx + 1}. ${s}`),
      '',
      'ชุดบล็อกคำสั่งตัวอย่าง:',
      ...project.blockRecipe.map(
        (b) => `${'  '.repeat(b.indent || 0)}[${BLOCK_STYLES[b.category].label}] ${b.text}`
      ),
      '',
      `ข้อแนะนำสำหรับชั้นเรียน: ${project.classroomTip}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedProjectId(project.id);
      window.setTimeout(() => {
        setCopiedProjectId((prev) => (prev === project.id ? null : prev));
      }, 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = lines.join('\n');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedProjectId(project.id);
      window.setTimeout(() => {
        setCopiedProjectId((prev) => (prev === project.id ? null : prev));
      }, 2200);
    }
  };

  return (
    <div className="space-y-6">
      {/* Launch Banner */}
      <section className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-blue-900 text-white rounded-2xl p-6 sm:p-8 border border-indigo-900">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold text-indigo-200">
              สื่อเสริมภาคปฏิบัติ · Block-Based AI & Machine Learning · ป.4–6 สสวท.
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-balance">
              เชื่อมโยงบทเรียน AI สสวท. สู่การต่อบล็อกจริงบน PictoBlox
            </h3>
            <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
              คัดสรร 10 โครงงานขนาดเล็กที่สอดคล้องกับแผนการสอน สสวท. พร้อมรายชื่อส่วนเสริม (AI Extensions)
              และชุดบล็อกคำสั่งที่นักเรียนเปิดทำตามผ่านเว็บเบราว์เซอร์ได้ทันทีโดยไม่ต้องติดตั้งโปรแกรม
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={PICTOBLOX_LINKS.webEditor}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white text-indigo-950 hover:bg-indigo-50 text-xs sm:text-sm font-semibold flex items-center gap-2 transition whitespace-nowrap shrink-0"
            >
              <Blocks className="w-4 h-4 text-indigo-600" />
              <span>เปิด PictoBlox บนเว็บ</span>
              <ExternalLink className="w-3.5 h-3.5 text-indigo-600" />
            </a>

            <a
              href={PICTOBLOX_LINKS.downloadPage}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>ดาวน์โหลด (PC / แท็บเล็ต)</span>
            </a>
          </div>
        </div>

        {/* 3-step quick-start strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/15 text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-white">01. เปิดผ่านเบราว์เซอร์ Chrome หรือ Edge</div>
            <p className="text-indigo-200 leading-relaxed">
              เข้าเว็บ pictoblox.ai แล้วเลือกโหมด Block Coding ใช้งานได้ทั้งคอมพิวเตอร์และ Chromebook
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-white">02. เพิ่มส่วนเสริม AI (Add Extension)</div>
            <p className="text-indigo-200 leading-relaxed">
              กดปุ่ม Add Extension มุมล่างซ้าย เลือก Face Detection, Object Detection, Translate หรือ ML
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-white">03. ต่อบล็อกตามใบงานเสริม</div>
            <p className="text-indigo-200 leading-relaxed">
              อนุญาตสิทธิ์กล้องหรือไมค์เมื่อระบบถาม แล้วคัดลอกสูตรบล็อกด้านล่างแจกให้นักเรียนทดลอง
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {PICTOBLOX_CATEGORY_FILTERS.map((filter) => {
          const isActive = selectedCategory === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setSelectedCategory(filter.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Educational Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation List */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-500 px-1">
            เลือกกิจกรรมเสริม ({filteredProjects.length} โครงงาน)
          </div>

          <div className="space-y-2">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-indigo-50/70 border-indigo-600'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                    <span className="font-semibold text-indigo-700">{project.activityLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.durationMinutes} นาที</span>
                  </div>

                  <div className="font-bold text-sm text-slate-900 leading-snug">
                    {project.title}
                  </div>

                  <div className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Stage */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-6">
          {/* Header */}
          <div className="space-y-3 pb-5 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-indigo-700">{activeProject.activityLabel}</span>
              <span aria-hidden="true">·</span>
              <span>ระดับ: {activeProject.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeProject.durationMinutes} นาที
              </span>
              {activeProject.requiresCamera && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-slate-700">
                    <Camera className="w-3.5 h-3.5 text-indigo-600" />
                    ใช้กล้องเว็บแคม
                  </span>
                </>
              )}
              {activeProject.requiresMic && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-slate-700">
                    <Mic className="w-3.5 h-3.5 text-indigo-600" />
                    ใช้ไมโครโฟน
                  </span>
                </>
              )}
            </div>

            <div>
              <h4 className="text-xl font-bold text-slate-900">{activeProject.title}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{activeProject.englishTitle}</p>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{activeProject.summary}</p>
          </div>

          {/* Curriculum Link + Required Extensions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>ความเชื่อมโยงกับหลักสูตร สสวท.</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeProject.learningConnection}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Puzzle className="w-4 h-4 text-indigo-600" />
                <span>ส่วนเสริมที่ต้องเพิ่ม (Add Extension)</span>
              </div>
              <ul className="space-y-1 text-xs text-slate-700">
                {activeProject.extensions.map((ext) => (
                  <li key={ext} className="font-mono font-semibold text-indigo-800">
                    {ext}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Setup Steps */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <ListChecks className="w-4 h-4 text-indigo-600" />
              <span>ขั้นตอนการจัดกิจกรรมบน PictoBlox</span>
            </div>
            <ol className="space-y-2">
              {activeProject.setupSteps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs text-slate-700 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-md bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Block Recipe Preview */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Blocks className="w-4 h-4 text-indigo-600" />
                <span>ตัวอย่างลำดับบล็อกคำสั่ง (Block Recipe)</span>
              </div>

              <button
                type="button"
                onClick={() => handleCopyGuide(activeProject)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedProjectId === activeProject.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">คัดลอกขั้นตอนแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>คัดลอกขั้นตอนแจกนักเรียน</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 space-y-1.5 overflow-x-auto">
              {activeProject.blockRecipe.map((block, idx) => {
                const style = BLOCK_STYLES[block.category];
                const indentPx = (block.indent || 0) * 20;
                return (
                  <div
                    key={idx}
                    style={{ marginLeft: `${indentPx}px` }}
                    className="flex items-center gap-2 min-w-max"
                  >
                    <span className="text-[10px] font-mono text-slate-400 w-12 shrink-0 select-none">
                      {style.label}
                    </span>
                    <div
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium ${style.bg}`}
                    >
                      {block.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Classroom Tip */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
            <Lightbulb className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">ข้อแนะนำสำหรับคุณครู: </span>
              {activeProject.classroomTip}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {onGoToPlanner && (
                <button
                  type="button"
                  onClick={() => onGoToPlanner(activeProject.activityIds[0])}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>ดูแผนการสอนบทนี้</span>
                </button>
              )}

              {activeProject.labId && onOpenLab && (
                <button
                  type="button"
                  onClick={() => onOpenLab(activeProject.labId!)}
                  className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>ทดสอบในห้องทดลองจำลอง</span>
                </button>
              )}
            </div>

            <a
              href={PICTOBLOX_LINKS.webEditor}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
            >
              <span>เริ่มต่อบล็อกบน PictoBlox</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
