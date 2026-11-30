import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Layers,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { KNOWLEDGE_SHEETS } from '../data/knowledgeSheetsData';
import { ACTIVITIES } from '../data/curriculumData';

interface GlossaryEntry {
  id: string;
  activityId: number;
  activityTitle: string;
  sheetNumber: string;
  term: string;
  englishPart: string;
  meaning: string;
}

export function GlossaryView() {
  const [mode, setMode] = useState<'dictionary' | 'flashcards'>('dictionary');
  const [search, setSearch] = useState('');
  const [activityFilter, setActivityFilter] = useState<number | 'all'>('all');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});

  const allEntries: GlossaryEntry[] = useMemo(() => {
    const entries: GlossaryEntry[] = [];
    for (const sheet of KNOWLEDGE_SHEETS) {
      const act = ACTIVITIES.find((a) => a.id === sheet.activityId);
      sheet.vocabulary.forEach((v, idx) => {
        const parenMatch = v.term.match(/\(([^)]+)\)/);
        entries.push({
          id: `${sheet.activityId}-${idx}`,
          activityId: sheet.activityId,
          activityTitle: act?.title || sheet.title,
          sheetNumber: sheet.sheetNumber,
          term: v.term,
          englishPart: parenMatch ? parenMatch[1] : v.term,
          meaning: v.meaning,
        });
      });
    }
    return entries;
  }, []);

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEntries.filter((entry) => {
      const matchesActivity =
        activityFilter === 'all' || entry.activityId === activityFilter;
      const matchesSearch =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        entry.activityTitle.toLowerCase().includes(q);
      return matchesActivity && matchesSearch;
    });
  }, [allEntries, activityFilter, search]);

  const deckEntries = useMemo(() => {
    const base =
      activityFilter === 'all'
        ? allEntries
        : allEntries.filter((e) => e.activityId === activityFilter);
    if (!shuffledOrder) return base;
    const map = new Map(base.map((item) => [item.id, item]));
    const ordered: GlossaryEntry[] = [];
    for (const id of shuffledOrder) {
      const found = map.get(id);
      if (found) ordered.push(found);
    }
    for (const item of base) {
      if (!shuffledOrder.includes(item.id)) ordered.push(item);
    }
    return ordered;
  }, [allEntries, activityFilter, shuffledOrder]);

  const activeCard = deckEntries[cardIndex] || deckEntries[0];
  const masteredInDeck = deckEntries.filter((e) => masteredIds[e.id]).length;
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const handleSpeak = (text: string) => {
    if (!canSpeak) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = /[a-zA-Z]/.test(text) ? 'en-US' : 'th-TH';
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore browser speech synthesis failures
    }
  };

  const handleShuffle = () => {
    const ids = deckEntries.map((e) => e.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleSelectActivityFilter = (next: number | 'all') => {
    setActivityFilter(next);
    setCardIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-indigo-700 mb-1">
              คำศัพท์สำคัญครบ 15 กิจกรรม · ภาษาไทยและภาษาอังกฤษ
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              คลังคำศัพท์ AI ป.4–6 & บัตรคำทบทวน
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              รวบรวม {allEntries.length} คำศัพท์หลักจากใบความรู้ทุกบทเรียน พร้อมโหมดแฟลชการ์ดสำหรับทบทวนหน้าชั้นเรียน
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start md:self-auto">
            <button
              onClick={() => setMode('dictionary')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                mode === 'dictionary'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>คลังคำศัพท์ ({filteredEntries.length})</span>
            </button>
            <button
              onClick={() => setMode('flashcards')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
                mode === 'flashcards'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>บัตรคำทบทวน</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          {mode === 'dictionary' && (
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาคำศัพท์ไทย/อังกฤษ หรือความหมาย (เช่น Machine Learning, Pixel)..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          <div className={mode === 'flashcards' ? 'sm:col-span-2' : ''}>
            <select
              value={activityFilter}
              onChange={(e) =>
                handleSelectActivityFilter(
                  e.target.value === 'all' ? 'all' : Number(e.target.value)
                )
              }
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">ทุกบทเรียน (15 กิจกรรม · {allEntries.length} คำ)</option>
              {ACTIVITIES.map((a) => (
                <option key={a.id} value={a.id}>
                  กิจกรรมที่ {a.id}: {a.title}
                </option>
              ))}
            </select>
          </div>

          {mode === 'flashcards' && (
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={handleShuffle}
                className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>สลับลำดับบัตรคำ</span>
              </button>
              {masteredInDeck > 0 && (
                <button
                  onClick={() => setMasteredIds({})}
                  className="px-3 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ล้างสถานะจำได้</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Dictionary Mode */}
      {mode === 'dictionary' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {filteredEntries.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">
              ไม่พบคำศัพท์ที่ตรงกับคำค้นหา
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-3 px-4 font-semibold w-28">บทเรียน</th>
                    <th className="py-3 px-4 font-semibold w-1/3">คำศัพท์ (ไทย / อังกฤษ)</th>
                    <th className="py-3 px-4 font-semibold">ความหมายสำหรับนักเรียน ป.4–6</th>
                    {canSpeak && <th className="py-3 px-4 font-semibold w-20 text-center">ฟังเสียง</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEntries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 align-top text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        กิจกรรม {entry.activityId}
                      </td>
                      <td className="py-3.5 px-4 align-top font-semibold text-indigo-950">
                        {entry.term}
                      </td>
                      <td className="py-3.5 px-4 align-top text-slate-700 leading-relaxed">
                        {entry.meaning}
                      </td>
                      {canSpeak && (
                        <td className="py-3.5 px-4 align-top text-center">
                          <button
                            onClick={() => handleSpeak(entry.englishPart)}
                            className="p-2 rounded-lg text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 transition"
                            title={`ออกเสียง: ${entry.englishPart}`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Flashcard Mode */}
      {mode === 'flashcards' && activeCard && (
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
            <span>
              บัตรที่ <strong className="text-slate-900">{cardIndex + 1}</strong> จาก{' '}
              {deckEntries.length}
            </span>
            <span>
              ทบทวนจำได้แล้ว <strong className="text-emerald-700">{masteredInDeck}</strong> /{' '}
              {deckEntries.length} คำ
            </span>
          </div>

          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-200"
              style={{ width: `${((cardIndex + 1) / deckEntries.length) * 100}%` }}
            />
          </div>

          {/* Interactive Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            className={`w-full min-h-[300px] sm:min-h-[340px] rounded-3xl border p-8 sm:p-12 flex flex-col justify-between cursor-pointer select-none transition-colors ${
              isFlipped
                ? 'bg-indigo-950 text-white border-indigo-900'
                : 'bg-white text-slate-900 border-slate-200 hover:border-indigo-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className={isFlipped ? 'text-indigo-200' : 'text-slate-500'}>
                กิจกรรมที่ {activeCard.activityId}: {activeCard.activityTitle} ·{' '}
                {isFlipped ? 'คำอธิบายความหมาย' : 'คำศัพท์ (คลิกเพื่อพลิกดูความหมาย)'}
              </span>
              {canSpeak && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeak(isFlipped ? activeCard.meaning : activeCard.englishPart);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1 text-xs font-semibold transition ${
                    isFlipped
                      ? 'bg-white/10 hover:bg-white/20 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>ฟังเสียง</span>
                </button>
              )}
            </div>

            <div className="my-auto py-6 text-center space-y-3">
              {!isFlipped ? (
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                  {activeCard.term}
                </h3>
              ) : (
                <>
                  <div className="text-sm font-semibold text-indigo-200">{activeCard.term}</div>
                  <p className="text-lg sm:text-2xl leading-relaxed font-medium text-balance">
                    {activeCard.meaning}
                  </p>
                </>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs opacity-75">
              <RotateCw className="w-3.5 h-3.5" />
              <span>{isFlipped ? 'คลิกเพื่อกลับไปดูคำศัพท์' : 'คลิกเพื่อเปิดเฉลยความหมาย'}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setCardIndex((i) => Math.max(0, i - 1));
                setIsFlipped(false);
              }}
              disabled={cardIndex === 0}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 disabled:opacity-40 hover:bg-slate-50 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>คำก่อนหน้า</span>
            </button>

            <button
              onClick={() => {
                setMasteredIds((prev) => ({
                  ...prev,
                  [activeCard.id]: !prev[activeCard.id],
                }));
              }}
              className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition ${
                masteredIds[activeCard.id]
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{masteredIds[activeCard.id] ? 'จำได้แล้ว' : 'ทำเครื่องหมายว่าจำได้'}</span>
            </button>

            <button
              onClick={() => {
                setCardIndex((i) => Math.min(deckEntries.length - 1, i + 1));
                setIsFlipped(false);
              }}
              disabled={cardIndex >= deckEntries.length - 1}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
            >
              <span>คำถัดไป</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
