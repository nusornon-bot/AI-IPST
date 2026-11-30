import React from 'react';
import {
  BookOpen,
  FlaskConical,
  CheckSquare,
  FileText,
  Printer,
  GraduationCap,
  Award,
  ExternalLink,
  BookA,
  ClipboardList,
  Palette,
} from 'lucide-react';
import { BOOK_METADATA } from '../data/curriculumData';

export type ActiveTab =
  | 'curriculum'
  | 'worksheets'
  | 'labs'
  | 'answers'
  | 'glossary'
  | 'quiz'
  | 'planner'
  | 'classroom';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenPdf: (page?: number) => void;
  onOpenThemePicker: () => void;
}

export function Navbar({
  activeTab,
  onTabChange,
  onOpenPdf,
  onOpenThemePicker,
}: NavbarProps) {
  const navItems: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'curriculum', label: '15 บทเรียน', icon: BookOpen },
    { id: 'worksheets', label: 'ใบกิจกรรม (18)', icon: FileText },
    { id: 'labs', label: 'ห้องทดลอง AI', icon: FlaskConical },
    { id: 'answers', label: 'เฉลย ก & ข', icon: CheckSquare },
    { id: 'glossary', label: 'คำศัพท์ AI', icon: BookA },
    { id: 'quiz', label: 'แบบทดสอบ', icon: Award },
    { id: 'planner', label: 'แผนการสอน', icon: Printer },
    { id: 'classroom', label: 'จัดการชั้นเรียน', icon: ClipboardList },
  ];

  return (
    <header className="print:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Info Strip */}
      <div className="bg-indigo-950 text-indigo-100 px-4 py-1.5 text-[11px]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="truncate">
            สถาบันส่งเสริมการสอนวิทยาศาสตร์และเทคโนโลยี (สสวท.) · คู่มือครูรายวิชาเพิ่มเติม ปัญญาประดิษฐ์ ป.4–6
          </div>
          <a
            href={BOOK_METADATA.officialResourceUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white underline flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>สื่อประกอบ สสวท.</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-4 gap-y-2">
        {/* Brand */}
        <button
          onClick={() => onTabChange('curriculum')}
          className="flex items-center gap-2.5 text-left shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-bold text-slate-900 text-sm sm:text-base whitespace-nowrap">
            คู่มือครู AI ป.4–6
          </span>
        </button>

        {/* Navigation Tabs */}
        <nav className="order-last w-full md:order-none md:w-auto flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Primary Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenThemePicker}
            title="ปรับเปลี่ยนโทนสีแอปพลิเคชัน"
            aria-label="เลือกโทนสีแอปพลิเคชัน"
            className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
          >
            <Palette className="w-4 h-4 text-indigo-600" />
            <span className="hidden sm:inline">ธีมสี</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPdf(1)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 text-indigo-600" />
            <span className="hidden sm:inline">เปิด PDF (236 หน้า)</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
