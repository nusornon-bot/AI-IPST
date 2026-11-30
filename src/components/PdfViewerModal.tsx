import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { ACTIVITIES, BOOK_METADATA } from '../data/curriculumData';
import {
  loadExternalPdfUrl,
  saveExternalPdfUrl,
  getGoogleDrivePreviewUrl,
  sanitizeSafeUrl,
} from '../utils/storage';

interface PdfViewerModalProps {
  isOpen: boolean;
  initialPage?: number;
  onClose: () => void;
}

export function PdfViewerModal({ isOpen, initialPage = 1, onClose }: PdfViewerModalProps) {
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [inputPage, setInputPage] = useState<string>(String(initialPage));
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);
  const [externalPdfUrl, setExternalPdfUrl] = useState<string>(() => loadExternalPdfUrl());
  const [draftExternalUrl, setDraftExternalUrl] = useState<string>(() => loadExternalPdfUrl());
  const [urlError, setUrlError] = useState<string>('');

  // Sync currentPage whenever initialPage or isOpen changes
  useEffect(() => {
    if (isOpen) {
      const pageToSet = Math.max(1, Math.min(BOOK_METADATA.totalPages, initialPage || 1));
      setCurrentPage(pageToSet);
      setInputPage(String(pageToSet));
      const storedUrl = loadExternalPdfUrl();
      setExternalPdfUrl(storedUrl);
      setDraftExternalUrl(storedUrl);
      setUrlError('');

      let cancelled = false;
      fetch(BOOK_METADATA.pdfAssetPath, { method: 'HEAD' })
        .then((res) => {
          if (cancelled) return;
          const ct = res.headers.get('content-type') || '';
          setPdfAvailable(res.ok && !ct.includes('text/html'));
        })
        .catch(() => {
          if (!cancelled) setPdfAvailable(false);
        });

      return () => {
        cancelled = true;
      };
    }
  }, [isOpen, initialPage]);

  if (!isOpen) return null;

  const quickBookmarks = [
    { name: 'หน้าปก & สารบัญ', page: 1 },
    { name: 'คำชี้แจง & คำแนะนำ', page: 5 },
    { name: 'โครงสร้างรายวิชา (40 ชม.)', page: 6 },
    ...ACTIVITIES.map((a) => ({ name: `กิจกรรมที่ ${a.id}: ${a.title}`, page: a.startPage })),
    { name: 'ภาคผนวก ก: เฉลยใบกิจกรรม (1.1-15.1)', page: 170 },
    { name: 'ภาคผนวก ข: เฉลยแบบฝึกหัดท้ายบท', page: 212 },
  ];

  const handlePageChange = (p: number) => {
    const clamped = Math.max(1, Math.min(BOOK_METADATA.totalPages, p));
    setCurrentPage(clamped);
    setInputPage(String(clamped));
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(inputPage, 10);
    if (!isNaN(parsed)) {
      handlePageChange(parsed);
    }
  };

  const handleSaveInlineUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const safe = sanitizeSafeUrl(draftExternalUrl);
    if (!safe && draftExternalUrl.trim()) {
      setUrlError('กรุณาระบุ URL ที่ขึ้นต้นด้วย https:// หรือ http://');
      return;
    }
    setUrlError('');
    saveExternalPdfUrl(safe);
    setExternalPdfUrl(safe);
  };

  const effectiveOpenUrl =
    pdfAvailable === true
      ? `${BOOK_METADATA.pdfAssetPath}#page=${currentPage}`
      : externalPdfUrl
      ? externalPdfUrl
      : '';

  const effectiveIframeUrl =
    pdfAvailable === true
      ? `${BOOK_METADATA.pdfAssetPath}#page=${currentPage}&toolbar=1&navpanes=1`
      : externalPdfUrl
      ? getGoogleDrivePreviewUrl(externalPdfUrl)
      : '';

  const hasRenderablePdf = pdfAvailable === true || Boolean(externalPdfUrl);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-6xl w-full h-[95vh] flex flex-col overflow-hidden border border-slate-700">
        {/* Top Control Bar */}
        <div className="p-3 sm:p-4 bg-slate-800 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-xs sm:text-sm text-slate-100 flex items-center gap-2 flex-wrap">
                <span>PDF คู่มือครู สสวท.</span>
                <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-indigo-300 font-mono">
                  {BOOK_METADATA.totalPages} หน้า
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                กำลังเปิดหน้า <strong className="text-amber-400 font-mono">{currentPage}</strong> จาก {BOOK_METADATA.totalPages}
              </p>
            </div>
          </div>

          {/* Page Controls & Jumper */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <div className="relative max-w-[180px] sm:max-w-xs">
              <select
                value={currentPage}
                onChange={(e) => handlePageChange(Number(e.target.value))}
                className="w-full bg-slate-700 hover:bg-slate-650 border border-slate-600 text-white text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-400 cursor-pointer"
                title="ไปยังบทเรียนสำคัญ"
              >
                {quickBookmarks.map((bm, i) => (
                  <option key={i} value={bm.page}>
                    {bm.name} (น.{bm.page})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center bg-slate-700 rounded-xl border border-slate-600 overflow-hidden text-xs">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-2 py-1.5 hover:bg-slate-600 disabled:opacity-40 transition"
                title="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <form onSubmit={handleInputSubmit} className="flex items-center px-1">
                <input
                  type="text"
                  inputMode="numeric"
                  value={inputPage}
                  onChange={(e) => setInputPage(e.target.value)}
                  className="w-9 sm:w-10 text-center bg-slate-800 text-amber-300 font-mono font-bold rounded py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-amber-400"
                  title="พิมพ์เลขหน้าแล้วกด Enter"
                />
                <span className="text-slate-400 px-1 font-mono">/ {BOOK_METADATA.totalPages}</span>
              </form>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= BOOK_METADATA.totalPages}
                className="px-2 py-1.5 hover:bg-slate-600 disabled:opacity-40 transition"
                title="หน้าถัดไป"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {effectiveOpenUrl && (
              <a
                href={effectiveOpenUrl}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-xl text-xs text-slate-200 hover:text-white flex items-center gap-1 transition"
                title="เปิดไฟล์นี้ในแท็บใหม่ของเบราว์เซอร์"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden md:inline">เปิดแท็บใหม่</span>
              </a>
            )}

            {pdfAvailable === true && (
              <a
                href={BOOK_METADATA.pdfAssetPath}
                download="ai-teacher-guide-p4-6.pdf"
                className="px-2.5 sm:px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition shadow"
                title="ดาวน์โหลดไฟล์ PDF ต้นฉบับ (73 MB)"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ดาวน์โหลด</span>
              </a>
            )}

            <button
              onClick={onClose}
              className="p-1.5 bg-slate-700 hover:bg-rose-600 rounded-xl text-slate-300 hover:text-white transition"
              title="ปิดหน้าต่าง PDF"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile PDF hint bar */}
        {hasRenderablePdf && effectiveOpenUrl && (
          <div className="sm:hidden bg-indigo-950/90 border-b border-indigo-800 px-3 py-2 text-[11px] text-indigo-100 flex items-center justify-between gap-2">
            <span>บนมือถือแนะนำเปิดเต็มจอหรือดาวน์โหลดเพื่อเลื่อนหน้าได้สะดวก</span>
            <a
              href={effectiveOpenUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg font-semibold shrink-0"
            >
              เปิดเต็มจอ
            </a>
          </div>
        )}

        {/* Embedded PDF iframe or clean fallback */}
        <div className="flex-1 bg-slate-950 relative w-full h-full flex items-center justify-center">
          {!hasRenderablePdf && pdfAvailable === false ? (
            <div className="max-w-lg mx-auto p-6 sm:p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-white">
                เชื่อมต่อลิงก์ไฟล์ PDF คู่มือครูต้นฉบับ (73 MB)
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                ไฟล์ PDF ต้นฉบับขนาด 73 MB ถูกนำออกจากคลังโค้ดเพื่อให้รองรับการอัปโหลดขึ้น GitHub และ Cloudflare Workers
                แต่เนื้อหาทั้ง 15 กิจกรรม ใบความรู้ ใบงาน 18 ชุด และแนวคำตอบ ก–ข ครบถ้วนในแอปแล้ว
                หากคุณครูอัปโหลดไฟล์ PDF ไว้บน Google Drive สามารถวางลิงก์ด้านล่างเพื่อเปิดอ่านได้ทันที
              </p>

              <form onSubmit={handleSaveInlineUrl} className="space-y-2 text-left">
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={draftExternalUrl}
                    onChange={(e) => setDraftExternalUrl(e.target.value)}
                    placeholder="วางลิงก์ Google Drive หรือ URL ของ PDF (https://...)"
                    className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shrink-0"
                  >
                    เชื่อมต่อ
                  </button>
                </div>
                {urlError && <div className="text-xs text-rose-400">{urlError}</div>}
              </form>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={BOOK_METADATA.officialResourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>เปิดเว็บไซต์สื่อประกอบ สสวท.</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition"
                >
                  กลับสู่เนื้อหาในแอป
                </button>
              </div>
            </div>
          ) : effectiveIframeUrl ? (
            <iframe
              key={`pdf-${currentPage}-${effectiveIframeUrl}`}
              src={effectiveIframeUrl}
              className="w-full h-full border-0"
              title={`คู่มือครู สสวท. หน้า ${currentPage}`}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
