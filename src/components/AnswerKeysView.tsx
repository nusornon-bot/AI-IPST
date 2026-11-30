import React, { useState } from 'react';
import { 
  CheckCircle2, 
  HelpCircle, 
  Search, 
  Copy, 
  Check, 
  FileText, 
  BookOpen, 
  Filter,
  ExternalLink
} from 'lucide-react';
import { ACTIVITIES } from '../data/curriculumData';
import { APPENDIX_B_DATA } from '../data/curriculumDataExtended';

export function AnswerKeysView() {
  const [search, setSearch] = useState('');
  const [selectedActId, setSelectedActId] = useState<number | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'appendixA' | 'appendixB'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredItems = ACTIVITIES.filter(act => {
    const matchesAct = selectedActId === 'all' || act.id === selectedActId;
    const bData = APPENDIX_B_DATA.find(b => b.chapterId === act.id);

    const matchText = 
      act.title.toLowerCase().includes(search.toLowerCase()) ||
      act.answerKeySummary.toLowerCase().includes(search.toLowerCase()) ||
      (bData && (
        bData.collaborativeTask.answer.toLowerCase().includes(search.toLowerCase()) ||
        bData.exercise.items.some(i => i.question.toLowerCase().includes(search.toLowerCase()) || i.answer.toLowerCase().includes(search.toLowerCase()))
      ));

    return matchesAct && (search === '' || matchText);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-full mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> ภาคผนวก ก & ภาคผนวก ข
            </div>
            <h2 className="text-2xl font-bold text-slate-800">คลังเฉลยใบกิจกรรม & แบบฝึกหัดท้ายบท</h2>
            <p className="text-sm text-slate-600 mt-1">
              แนวคำตอบอย่างเป็นทางการจากคู่มือครู สสวท. ชั้นประถมศึกษาปีที่ 4-6 หน้า 161 - 234
            </p>
          </div>

          {/* Section filter */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ทั้งหมด
            </button>
            <button
              onClick={() => setActiveTab('appendixA')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'appendixA' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ภาคผนวก ก (ใบงาน)
            </button>
            <button
              onClick={() => setActiveTab('appendixB')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'appendixB' ? 'bg-white text-blue-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ภาคผนวก ข (แบบฝึกหัด)
            </button>
          </div>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-6">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ค้นหาเฉลย, คำถาม, หรือคำสำคัญ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedActId}
              onChange={(e) => setSelectedActId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">เลือกทุกกิจกรรม (1-15)</option>
              {ACTIVITIES.map(a => (
                <option key={a.id} value={a.id}>
                  กิจกรรมที่ {a.id}: {a.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Answer items list */}
      <div className="space-y-6">
        {filteredItems.map(act => {
          const bData = APPENDIX_B_DATA.find(b => b.chapterId === act.id);

          return (
            <div key={act.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              {/* Card Header */}
              <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                    {act.id}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      กิจกรรมที่ {act.id}: {act.title}
                    </h3>
                    <p className="text-xs text-slate-500">{act.englishTitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 font-mono">เวลา {act.hours} ชม.</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-6">
                {/* Appendix A */}
                {(activeTab === 'all' || activeTab === 'appendixA') && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <h4 className="font-bold text-xs text-emerald-900 uppercase tracking-wide">
                          ภาคผนวก ก: แนวคำตอบใบกิจกรรมประจำบท
                        </h4>
                      </div>
                      <button
                        onClick={() => handleCopy(`appA-${act.id}`, act.answerKeySummary)}
                        className="text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1 transition"
                      >
                        {copiedId === `appA-${act.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-medium">คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>คัดลอกเฉลย</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                      {act.answerKeySummary}
                    </div>
                  </div>
                )}

                {/* Appendix B */}
                {(activeTab === 'all' || activeTab === 'appendixB') && bData && (
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <h4 className="font-bold text-xs text-blue-900 uppercase tracking-wide">
                          ภาคผนวก ข: {bData.exercise.title}
                        </h4>
                      </div>
                    </div>

                    {/* Collaborative Task Answer */}
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                      <div className="font-bold text-slate-700">ร่วมคิดร่วมทำ:</div>
                      <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                        {bData.collaborativeTask.answer}
                      </p>
                    </div>

                    {/* Exercise Questions */}
                    <div className="space-y-2">
                      {bData.exercise.items.map((item, idx) => (
                        <div key={idx} className="p-4 bg-blue-50/40 rounded-xl border border-blue-100 space-y-1.5 text-xs sm:text-sm">
                          <div className="font-semibold text-slate-900">
                            ข้อที่ {idx + 1}: {item.question}
                          </div>
                          <div className="text-emerald-900 font-medium pl-2 border-l-2 border-emerald-500">
                            เฉลย: {item.answer}
                          </div>
                          {item.explanation && (
                            <div className="text-[11px] text-slate-500 italic pl-2">
                              หมายเหตุ: {item.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
