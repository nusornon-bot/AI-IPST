import React from 'react';
import { KnowledgeSheet } from '../data/knowledgeSheetsData';

interface KnowledgeSheetViewProps {
  sheet: KnowledgeSheet;
  activityTitle: string;
  englishTitle: string;
  hours: number;
  schoolName?: string;
  teacherName?: string;
  gradeLevel?: string;
  semester?: string;
  academicYear?: string;
  classroom?: string;
  variant?: 'printable' | 'embedded';
}

export function KnowledgeSheetView({
  sheet,
  activityTitle,
  englishTitle,
  hours,
  schoolName,
  teacherName,
  gradeLevel,
  semester,
  academicYear,
  classroom,
  variant = 'printable',
}: KnowledgeSheetViewProps) {
  const isPrintable = variant === 'printable';

  return (
    <div
      className={
        isPrintable
          ? "bg-white rounded-2xl border border-slate-200 print:border-none print:shadow-none print:p-0 print:m-0 print:max-w-none print:w-full p-8 sm:p-12 max-w-4xl mx-auto text-slate-900 font-['Sarabun',sans-serif] leading-relaxed text-sm space-y-5"
          : 'space-y-5 text-slate-900 leading-relaxed text-xs sm:text-sm'
      }
    >
      {/* Document Header */}
      <div className="border-b border-slate-300 pb-4 space-y-1.5">
        {isPrintable && (
          <div className="text-center space-y-1 pb-2">
            <div className="text-xs font-semibold text-slate-600">
              เอกสารประกอบการเรียนรู้ รายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ (AI) ชั้น ป.4–6
            </div>
            {(schoolName || gradeLevel || semester) && (
              <div className="text-xs text-slate-600 flex flex-wrap justify-center gap-2">
                {schoolName && <span>{schoolName}</span>}
                {gradeLevel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {gradeLevel}
                      {classroom ? ` (${classroom})` : ''}
                    </span>
                  </>
                )}
                {semester && academicYear && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {semester} ปีการศึกษา {academicYear}
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h2
              className={
                isPrintable
                  ? 'text-lg sm:text-xl font-bold text-slate-900'
                  : 'text-base sm:text-lg font-bold text-slate-900'
              }
            >
              ใบความรู้ที่ {sheet.sheetNumber} : {sheet.title}
            </h2>
            <div className="text-xs text-slate-600 mt-0.5">{sheet.subtitle}</div>
          </div>

          <div className="text-xs text-slate-600 sm:text-right shrink-0 tabular-nums">
            <div>
              กิจกรรมที่ {sheet.activityId}: {activityTitle} ({englishTitle})
            </div>
            <div>
              เวลาเรียน {hours} ชั่วโมง · คู่มือครูหน้า {sheet.bookPageRef}
            </div>
          </div>
        </div>
      </div>

      {/* Intro Summary */}
      <div className="p-4 bg-slate-50 print:bg-slate-50 border border-slate-200 print:border-slate-300 rounded-xl space-y-1">
        <div className="text-xs font-bold text-slate-900">สาระน่ารู้เบื้องต้น</div>
        <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">
          {sheet.introSummary}
        </p>
      </div>

      {/* Core Knowledge Sections */}
      <div className="space-y-4">
        {sheet.coreSections.map((sec, idx) => (
          <div
            key={idx}
            className="p-4 bg-white border border-slate-200 print:border-slate-300 rounded-xl space-y-2 print:avoid-break"
          >
            <h3 className="font-bold text-sm text-indigo-950 print:text-black">
              {sec.heading}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-700 print:text-black leading-relaxed">
              {sec.explanation}
            </p>
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-slate-800 print:text-black">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
            {sec.example && (
              <div className="mt-2 p-3 bg-indigo-50/50 print:bg-slate-50 border border-indigo-200/80 print:border-slate-300 rounded-lg text-xs text-slate-800">
                <strong>ตัวอย่างประกอบ:</strong> {sec.example}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bilingual Vocabulary Table */}
      <div className="space-y-2 print:avoid-break">
        <h3 className="font-bold text-sm text-slate-900">คำศัพท์สำคัญประจำบทเรียน</h3>
        <div className="overflow-x-auto border border-slate-300 rounded-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="py-2 px-3 font-bold w-2/5 border-r border-slate-300">คำศัพท์ (Term)</th>
                <th className="py-2 px-3 font-bold">ความหมาย (Meaning)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sheet.vocabulary.map((v, vIdx) => (
                <tr key={vIdx}>
                  <td className="py-2 px-3 font-semibold text-indigo-950 print:text-black border-r border-slate-200 align-top">
                    {v.term}
                  </td>
                  <td className="py-2 px-3 text-slate-800 print:text-black align-top">
                    {v.meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Real-world Examples & Think Tip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 print:avoid-break">
        <div className="p-4 bg-slate-50 border border-slate-200 print:border-slate-300 rounded-xl space-y-1.5">
          <h4 className="font-bold text-xs sm:text-[13px] text-slate-900">
            ตัวอย่างการประยุกต์ใช้ในชีวิตจริง
          </h4>
          <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 print:text-black">
            {sheet.realWorldExamples.map((ex, exIdx) => (
              <li key={exIdx}>{ex}</li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-amber-50/60 print:bg-slate-50 border border-amber-200 print:border-slate-300 rounded-xl space-y-1.5">
          <h4 className="font-bold text-xs sm:text-[13px] text-amber-950 print:text-black">
            จุดเน้นและข้อชวนคิด
          </h4>
          <p className="text-xs text-slate-800 print:text-black leading-relaxed">
            {sheet.thinkTip}
          </p>
        </div>
      </div>

      {/* Printable Footer */}
      {isPrintable && (
        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <span>
            จัดทำประกอบการสอนวิชาปัญญาประดิษฐ์ ป.4–6 (สสวท.)
            {teacherName ? ` · ครูผู้สอน: ${teacherName}` : ''}
          </span>
          <span>ใบความรู้ที่ {sheet.sheetNumber}</span>
        </div>
      )}
    </div>
  );
}
