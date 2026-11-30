import React from 'react';
import { X, Palette, Check, RotateCcw } from 'lucide-react';
import {
  APP_THEMES,
  DEFAULT_THEME_ID,
  ThemeId,
} from '../data/themesData';

interface ThemePickerModalProps {
  isOpen: boolean;
  activeThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  onClose: () => void;
}

export function ThemePickerModal({
  isOpen,
  activeThemeId,
  onSelectTheme,
  onClose,
}: ThemePickerModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-picker-title"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-indigo-950 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="theme-picker-title" className="text-base sm:text-lg font-bold truncate">
                เลือกโทนสีแอปพลิเคชัน (Color Palette)
              </h2>
              <p className="text-xs text-indigo-200 truncate">
                ปรับเปลี่ยนธีมสีคู่มือครูและห้องเรียนตามความชอบและความเหมาะสมของสายตา
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างเลือกธีมสี"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Palette Grid */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-slate-50/70">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {APP_THEMES.map((theme) => {
              const isSelected = theme.id === activeThemeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  className={`text-left p-5 rounded-2xl border bg-white transition-all flex flex-col justify-between gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-indigo-700">
                          {theme.categoryLabel}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                          {theme.name} ({theme.englishName})
                        </h3>
                        <div className="text-xs text-slate-500 mt-0.5">{theme.subtitle}</div>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-slate-50 border-slate-300 text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* 3-swatch color bar */}
                    <div className="grid grid-cols-3 gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80">
                      {theme.swatches.map((hex, idx) => (
                        <div
                          key={idx}
                          className="h-8 rounded-lg border border-black/10"
                          style={{ backgroundColor: hex }}
                          aria-label={`สีตัวอย่าง ${hex}`}
                        />
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{theme.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectTheme(DEFAULT_THEME_ID)}
            disabled={activeThemeId === DEFAULT_THEME_ID}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-45 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>คืนค่าเริ่มต้น</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition"
          >
            ตกลงและปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
