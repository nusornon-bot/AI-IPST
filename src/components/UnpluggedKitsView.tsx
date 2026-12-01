import React, { useState, useEffect, useMemo } from 'react';
import {
  Printer,
  Scissors,
  Eye,
  EyeOff,
  Shuffle,
  RotateCcw,
  Presentation,
  ChevronLeft,
  ChevronRight,
  X,
  BookOpen,
  Layers,
  CheckCircle2,
  Grid2x2,
  LayoutGrid,
} from 'lucide-react';
import { UNPLUGGED_KITS, UnpluggedKit, UnpluggedCard } from '../data/unpluggedKitsData';
import { CardIllustration } from './CardIllustration';

interface UnpluggedKitsViewProps {
  initialKitId?: string;
  onGoToPlanner?: (activityId: number) => void;
}

export function UnpluggedKitsView({
  initialKitId,
  onGoToPlanner,
}: UnpluggedKitsViewProps) {
  const [selectedKitId, setSelectedKitId] = useState<string>(
    initialKitId || UNPLUGGED_KITS[0].id
  );
  const [showTeacherAnswer, setShowTeacherAnswer] = useState<boolean>(false);
  const [cardsPerPage, setCardsPerPage] = useState<4 | 8>(
    UNPLUGGED_KITS[0].recommendedPerPage
  );
  const [showCutLines, setShowCutLines] = useState<boolean>(true);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [presenterIndex, setPresenterIndex] = useState<number | null>(null);
  const [presenterReveal, setPresenterReveal] = useState<boolean>(false);

  useEffect(() => {
    if (initialKitId && UNPLUGGED_KITS.some((k) => k.id === initialKitId)) {
      const target = UNPLUGGED_KITS.find((k) => k.id === initialKitId)!;
      setSelectedKitId(target.id);
      setCardsPerPage(target.recommendedPerPage);
      setShuffledOrder(null);
      setPresenterIndex(null);
    }
  }, [initialKitId]);

  const activeKit: UnpluggedKit =
    UNPLUGGED_KITS.find((k) => k.id === selectedKitId) || UNPLUGGED_KITS[0];

  const handleSelectKit = (kit: UnpluggedKit) => {
    setSelectedKitId(kit.id);
    setCardsPerPage(kit.recommendedPerPage);
    setShuffledOrder(null);
    setPresenterIndex(null);
    setPresenterReveal(false);
  };

  const orderedCards: UnpluggedCard[] = useMemo(() => {
    if (!shuffledOrder) return activeKit.cards;
    const byId = new Map(activeKit.cards.map((c) => [c.id, c]));
    return shuffledOrder
      .map((id) => byId.get(id))
      .filter((c): c is UnpluggedCard => Boolean(c));
  }, [activeKit.cards, shuffledOrder]);

  const handleShuffle = () => {
    const ids = activeKit.cards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
  };

  const handlePrint = () => {
    window.print();
  };

  // Keyboard navigation in classroom presenter modal
  useEffect(() => {
    if (presenterIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPresenterIndex(null);
      } else if (e.key === 'ArrowRight') {
        setPresenterIndex((prev) =>
          prev === null ? null : (prev + 1) % orderedCards.length
        );
        setPresenterReveal(false);
      } else if (e.key === 'ArrowLeft') {
        setPresenterIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + orderedCards.length) % orderedCards.length
        );
        setPresenterReveal(false);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setPresenterReveal((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presenterIndex, orderedCards.length]);

  const presenterCard =
    presenterIndex !== null ? orderedCards[presenterIndex] : null;

  return (
    <div className="space-y-6 print:space-y-4">
      {/* Kit Selector Grid (Hidden on print) */}
      <div className="print:hidden bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-indigo-700">
              ชุดอุปกรณ์การสอน Unplugged · พร้อมเส้นประตัด A4 · 6 ชุด (46 ใบ)
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              ชุดบัตรภาพและอุปกรณ์กิจกรรม AI ป.4–6
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              ใช้สอนแบบ Unplugged ได้แม้ไม่มีคอมพิวเตอร์ หรือพิมพ์บัตรรอยเท้าและภาพสัตว์เพื่อส่องกล้องเทรน AI บน Teachable Machine / PictoBlox
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setPresenterIndex(0);
                setPresenterReveal(false);
              }}
              className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>ฉายบัตรทีละใบหน้าชั้น</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์ชุดบัตร A4 / PDF</span>
            </button>
          </div>
        </div>

        {/* 6 Kit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {UNPLUGGED_KITS.map((kit) => {
            const isSelected = kit.id === activeKit.id;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => handleSelectKit(kit)}
                className={`p-4 rounded-xl border text-left transition cursor-pointer space-y-1 ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div
                  className={`text-[11px] font-semibold tabular-nums ${
                    isSelected ? 'text-indigo-100' : 'text-indigo-700'
                  }`}
                >
                  {kit.activityLabel} · {kit.cards.length} ใบ
                </div>
                <div className="font-bold text-xs sm:text-sm leading-snug">
                  {kit.title}
                </div>
                <div
                  className={`text-[11px] line-clamp-1 ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {kit.skillFocus}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls & Teacher Instructions (Hidden on print) */}
      <div className="print:hidden bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-indigo-700">{activeKit.activityLabel}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{activeKit.englishTitle}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{activeKit.cards.length} ใบ</span>
            </div>
            <h4 className="text-lg font-bold text-slate-900">{activeKit.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
              {activeKit.description}
            </p>
          </div>

          {onGoToPlanner && (
            <button
              type="button"
              onClick={() => onGoToPlanner(activeKit.activityIds[0])}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>ดูแผนการสอนบทนี้</span>
            </button>
          )}
        </div>

        {/* Interactive Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Student vs Teacher Key toggle */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setShowTeacherAnswer(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                  !showTeacherAnswer
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>ชุดนักเรียน (ซ่อนเฉลย)</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTeacherAnswer(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                  showTeacherAnswer
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>ชุดครู (แสดงเฉลย)</span>
              </button>
            </div>

            {/* Cards per A4 Page */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setCardsPerPage(8)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                  cardsPerPage === 8
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>8 ใบ / หน้า A4</span>
              </button>
              <button
                type="button"
                onClick={() => setCardsPerPage(4)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                  cardsPerPage === 4
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Grid2x2 className="w-3.5 h-3.5" />
                <span>4 ใบ / หน้า A4 (ขนาดใหญ่)</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCutLines((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                showCutLines
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>เส้นประตัด: {showCutLines ? 'เปิด' : 'ปิด'}</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-indigo-600" />
              <span>สุ่มลำดับบัตร</span>
            </button>

            {shuffledOrder && (
              <button
                type="button"
                onClick={() => setShuffledOrder(null)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>เรียงตามเดิม</span>
              </button>
            )}
          </div>
        </div>

        {/* How to use in classroom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {activeKit.howToUse.map((step, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
            >
              <span className="w-5 h-5 rounded-md bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Printable A4 Sheet Container */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 print:border-none print:p-0 print:rounded-none space-y-5">
        {/* Print-only Formal A4 Header */}
        <div className="hidden print:flex items-end justify-between border-b-2 border-slate-800 pb-2.5 mb-3">
          <div>
            <div className="text-[10px] font-semibold text-slate-600">
              คู่มือครูรายวิชาเพิ่มเติม ปัญญาประดิษฐ์ ป.4–6 (สสวท.) · {activeKit.activityLabel}
            </div>
            <h2 className="text-base font-bold text-black">{activeKit.title}</h2>
          </div>
          <div className="text-right text-[10px] text-slate-700">
            <div className="font-bold">
              {showTeacherAnswer ? 'ชุดเฉลยสำหรับครูผู้สอน' : 'ชุดบัตรภาพสำหรับนักเรียน (ตัดตามเส้นประ)'}
            </div>
            <div>จำนวน {orderedCards.length} ใบ · จัดหน้า {cardsPerPage} ใบ/หน้า A4</div>
          </div>
        </div>

        {/* Card Grid */}
        <div
          className={`grid gap-4 print:gap-3 ${
            cardsPerPage === 4
              ? 'grid-cols-1 sm:grid-cols-2 print:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2'
          }`}
        >
          {orderedCards.map((card, index) => (
            <div
              key={card.id}
              onClick={() => {
                setPresenterIndex(index);
                setPresenterReveal(showTeacherAnswer);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPresenterIndex(index);
                  setPresenterReveal(showTeacherAnswer);
                }
              }}
              className={`bg-white rounded-2xl print:rounded-xl p-4 flex flex-col justify-between gap-3 transition cursor-pointer print:cursor-default print:avoid-break group ${
                showCutLines
                  ? 'border-2 border-dashed border-slate-300 hover:border-indigo-500 print:border-slate-500'
                  : 'border border-slate-200 hover:border-indigo-400 print:border-slate-300'
              } ${cardsPerPage === 4 ? 'min-h-[280px] print:min-h-[11.2cm]' : 'min-h-[240px] print:min-h-[5.9cm]'}`}
            >
              {/* Top Row */}
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
                <span className="font-mono font-bold text-indigo-700 print:text-slate-900">
                  {card.code}
                </span>
                <span className="truncate">{activeKit.activityLabel}</span>
                {showCutLines && (
                  <Scissors className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </div>

              {/* Illustration */}
              <div className="flex items-center justify-center py-1">
                <CardIllustration
                  type={card.illustration}
                  pixelRows={card.pixelRows}
                  showAnswer={showTeacherAnswer}
                  className={
                    cardsPerPage === 4
                      ? 'w-full h-40 sm:h-44 print:h-48'
                      : 'w-full h-28 sm:h-32 print:h-28'
                  }
                />
              </div>

              {/* Card Text */}
              <div className="space-y-1.5 text-center">
                <div className="font-bold text-slate-900 text-sm leading-snug">
                  {card.title}
                </div>
                {card.subtitle && (
                  <div className="text-[11px] text-slate-500">{card.subtitle}</div>
                )}
                {card.studentPrompt && !showTeacherAnswer && (
                  <p className="text-[11px] text-slate-600 leading-relaxed pt-0.5">
                    {card.studentPrompt}
                  </p>
                )}
              </div>

              {/* Teacher Answer Footer (when enabled) */}
              {showTeacherAnswer ? (
                <div className="pt-2.5 border-t border-emerald-200 bg-emerald-50/70 -mx-4 -mb-4 px-4 py-2.5 rounded-b-xl space-y-1 text-left">
                  <div className="text-[11px] font-bold text-emerald-900 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>เฉลย: {card.answerCategory}</span>
                  </div>
                  <p className="text-[10px] text-emerald-800 leading-relaxed">
                    {card.answerExplanation}
                  </p>
                  {card.attributes && card.attributes.length > 0 && (
                    <div className="text-[10px] text-slate-600 pt-0.5">
                      คุณลักษณะ: {card.attributes.join(' · ')}
                    </div>
                  )}
                </div>
              ) : (
                <div className="print:hidden pt-1 text-center text-[10px] text-slate-400 group-hover:text-indigo-600 transition">
                  คลิกเพื่อขยายดูหน้าชั้นเรียน
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Printable Sorting Zone Labels (ป้ายแยกกองสำหรับตัดวางบนโต๊ะ) */}
        {activeKit.sortingZones && activeKit.sortingZones.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5 print:avoid-break">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Layers className="w-4 h-4 text-indigo-600 print:text-slate-800" />
              <span>ป้ายหัวข้อแยกกองสำหรับตัดวางบนโต๊ะกลุ่ม (Sorting Labels)</span>
            </div>
            <div
              className={`grid gap-3 ${
                activeKit.sortingZones.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2 print:grid-cols-2'
                  : activeKit.sortingZones.length === 3
                  ? 'grid-cols-1 sm:grid-cols-3 print:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-4 print:grid-cols-4'
              }`}
            >
              {activeKit.sortingZones.map((zone, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border-2 border-dashed border-slate-400 bg-slate-50/70 text-center space-y-1"
                >
                  <div className="text-[10px] text-slate-500 font-semibold">
                    ป้ายวางบนโต๊ะ · {activeKit.activityLabel}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">{zone}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Classroom Projector Flashcard Modal */}
      {presenterCard && presenterIndex !== null && (
        <div
          className="print:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="ฉายบัตรภาพหน้าชั้นเรียน"
        >
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-indigo-950 text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs text-indigo-200 tabular-nums">
                  {activeKit.activityLabel} · บัตรใบที่ {presenterIndex + 1} / {orderedCards.length} ({presenterCard.code})
                </div>
                <div className="font-bold text-base truncate">{activeKit.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setPresenterIndex(null)}
                aria-label="ปิดหน้าต่างฉายบัตร"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Flashcard Body */}
            <div className="p-6 sm:p-8 flex flex-col items-center text-center space-y-5">
              <div className="w-full max-w-md flex justify-center">
                <CardIllustration
                  type={presenterCard.illustration}
                  pixelRows={presenterCard.pixelRows}
                  showAnswer={presenterReveal}
                  className="w-full h-56"
                />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {presenterCard.title}
                </h4>
                {presenterCard.subtitle && (
                  <div className="text-xs sm:text-sm text-slate-500">
                    {presenterCard.subtitle}
                  </div>
                )}
                {presenterCard.studentPrompt && (
                  <p className="text-sm text-slate-700 max-w-lg mx-auto pt-1">
                    {presenterCard.studentPrompt}
                  </p>
                )}
              </div>

              {presenterReveal ? (
                <div className="w-full p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-1.5">
                  <div className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>เฉลย: {presenterCard.answerCategory}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                    {presenterCard.answerExplanation}
                  </p>
                  {presenterCard.attributes && presenterCard.attributes.length > 0 && (
                    <div className="text-xs text-slate-600 pt-1">
                      จุดสังเกต: {presenterCard.attributes.join(' · ')}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPresenterReveal(true)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>กดเพื่อเฉลยคำตอบ (Space)</span>
                </button>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setPresenterIndex(
                    (presenterIndex - 1 + orderedCards.length) % orderedCards.length
                  );
                  setPresenterReveal(false);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>บัตรก่อนหน้า</span>
              </button>

              <button
                type="button"
                onClick={() => setPresenterReveal((prev) => !prev)}
                className="px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition cursor-pointer"
              >
                {presenterReveal ? 'ซ่อนเฉลย' : 'แสดงเฉลย'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPresenterIndex((presenterIndex + 1) % orderedCards.length);
                  setPresenterReveal(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>บัตรถัดไป</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
