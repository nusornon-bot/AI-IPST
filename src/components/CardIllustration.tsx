import React from 'react';
import { KitIllustrationKey } from '../data/unpluggedKitsData';

interface CardIllustrationProps {
  type: KitIllustrationKey;
  pixelRows?: string[];
  showAnswer?: boolean;
  className?: string;
}

export function CardIllustration({
  type,
  pixelRows,
  showAnswer = false,
  className = 'w-full h-36',
}: CardIllustrationProps) {
  // Kit 2: Interactive / Printable 8x8 Pixel Binary Matrix
  if (pixelRows && pixelRows.length === 8) {
    return (
      <div className="w-full flex flex-col items-center gap-2">
        <div className="grid grid-cols-8 border border-slate-700 bg-white w-36 h-36 shrink-0">
          {pixelRows.map((row, rIdx) =>
            row.split('').map((bit, cIdx) => {
              const isFilled = showAnswer && bit === '1';
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`border-[0.5px] border-slate-300 ${
                    isFilled ? 'bg-slate-900' : 'bg-white'
                  }`}
                />
              );
            })
          )}
        </div>
        <div className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 font-mono text-[10px] leading-tight text-slate-800 grid grid-cols-2 gap-x-2 gap-y-0.5 tabular-nums">
          {pixelRows.map((row, idx) => (
            <div key={idx} className="truncate">
              <span className="text-slate-400 mr-1">R{idx + 1}:</span>
              <span className="tracking-wider font-semibold">{row}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 180 120"
      className={className}
      role="img"
      aria-label={type}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {renderIllustration(type)}
    </svg>
  );
}

function renderIllustration(type: KitIllustrationKey): React.ReactNode {
  switch (type) {
    // ---------------------------------------------------
    // KIT 1: AI vs Non-AI Devices
    // ---------------------------------------------------
    case 'robot-vacuum':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F1F5F9" />
          <ellipse cx="90" cy="70" rx="52" ry="30" fill="#1E293B" />
          <ellipse cx="90" cy="64" rx="48" ry="26" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="90" cy="62" r="14" fill="#4F46E5" />
          <circle cx="90" cy="62" r="6" fill="#E0E7FF" />
          <path d="M58 34C72 24 108 24 122 34" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
          <path d="M48 26C68 14 112 14 132 26" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />
        </>
      );

    case 'smart-speaker':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F1F5F9" />
          <rect x="64" y="34" width="52" height="62" rx="22" fill="#1E293B" />
          <ellipse cx="90" cy="38" rx="26" ry="8" fill="#334155" />
          <ellipse cx="90" cy="38" rx="18" ry="4.5" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="80" cy="62" r="2" fill="#94A3B8" />
          <circle cx="90" cy="62" r="2" fill="#94A3B8" />
          <circle cx="100" cy="62" r="2" fill="#94A3B8" />
          <circle cx="85" cy="70" r="2" fill="#94A3B8" />
          <circle cx="95" cy="70" r="2" fill="#94A3B8" />
          <path d="M46 48C41 56 41 68 46 76" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M134 48C139 56 139 68 134 76" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 42C29 54 29 70 36 82" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          <path d="M144 42C151 54 151 70 144 82" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'self-driving-car':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F1F5F9" />
          <line x1="20" y1="92" x2="160" y2="92" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M40 78H140V64C140 58 135 54 128 54H116L104 38H74L60 54H50C44 54 40 58 40 64V78Z" fill="#0F172A" />
          <path d="M77 43H101L110 54H66L77 43Z" fill="#BAE6FD" />
          <circle cx="62" cy="80" r="10" fill="#334155" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="118" cy="80" r="10" fill="#334155" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="84" y="30" width="12" height="8" rx="3" fill="#4F46E5" />
          <path d="M142 56L160 48M142 64L162 64M142 72L160 78" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'face-unlock':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F1F5F9" />
          <rect x="62" y="18" width="56" height="84" rx="10" fill="#0F172A" />
          <rect x="67" y="25" width="46" height="70" rx="6" fill="#EEF2FF" />
          <path d="M74 42V34H82M106 42V34H98M74 74V82H82M106 74V82H98" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="90" cy="54" r="10" fill="#CBD5E1" />
          <path d="M78 74C80 67 100 67 102 74" fill="#94A3B8" />
          <line x1="72" y1="56" x2="108" y2="56" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" />
        </>
      );

    case 'desk-fan':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F8FAFC" />
          <circle cx="90" cy="48" r="28" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
          <path d="M90 48C84 32 96 24 100 38C103 46 95 48 90 48Z" fill="#64748B" />
          <path d="M90 48C106 44 112 58 98 62C90 64 90 54 90 48Z" fill="#64748B" />
          <path d="M90 48C76 58 66 48 78 38C85 33 88 42 90 48Z" fill="#64748B" />
          <circle cx="90" cy="48" r="5" fill="#1E293B" />
          <rect x="85" y="76" width="10" height="16" fill="#475569" />
          <rect x="64" y="90" width="52" height="10" rx="5" fill="#334155" />
          <circle cx="78" cy="95" r="2" fill="#F8FAFC" />
          <circle cx="90" cy="95" r="2" fill="#F8FAFC" />
          <circle cx="102" cy="95" r="2" fill="#F8FAFC" />
        </>
      );

    case 'electric-kettle':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F8FAFC" />
          <path d="M64 36H110L116 90H58L64 36Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M64 36L52 46L60 56" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M111 46H122C127 46 130 50 130 56V72C130 78 126 82 120 82H115" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <rect x="66" y="28" width="42" height="8" rx="4" fill="#475569" />
          <rect x="54" y="90" width="66" height="8" rx="4" fill="#1E293B" />
          <rect x="83" y="48" width="8" height="28" rx="3" fill="#FFFFFF" />
        </>
      );

    case 'desk-lamp':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F8FAFC" />
          <path d="M66 94H116C116 86 105 82 91 82C77 82 66 86 66 94Z" fill="#334155" />
          <path d="M91 82L74 52L102 32" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96 24L122 36L112 54L86 42L96 24Z" fill="#1E293B" />
          <path d="M108 56L116 70M118 52L130 62M98 54L100 68" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="86" y="86" width="10" height="4" rx="2" fill="#EF4444" />
        </>
      );

    case 'toaster':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#F8FAFC" />
          <rect x="62" y="26" width="22" height="26" rx="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <rect x="92" y="26" width="22" height="26" rx="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <rect x="48" y="44" width="84" height="50" rx="12" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <rect x="132" y="56" width="10" height="8" rx="3" fill="#1E293B" />
          <circle cx="66" cy="76" r="6" fill="#475569" />
          <line x1="66" y1="76" x2="70" y2="73" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // ---------------------------------------------------
    // KIT 3: Facial Expressions (Feature Extraction)
    // ---------------------------------------------------
    case 'emotion-happy':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3" />
          <path d="M64 42Q72 36 80 42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M100 42Q108 36 116 42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="54" r="5" fill="#1E293B" />
          <circle cx="108" cy="54" r="5" fill="#1E293B" />
          <path d="M68 72Q90 92 112 72" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'emotion-sad':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
          <path d="M62 45L80 38" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M118 45L100 38" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="55" r="5" fill="#1E293B" />
          <circle cx="108" cy="55" r="5" fill="#1E293B" />
          <path d="M113 64C116 70 116 74 113 76C110 74 110 70 113 64Z" fill="#0284C7" />
          <path d="M70 84Q90 68 110 84" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'emotion-angry':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#FEE2E2" stroke="#1E293B" strokeWidth="3" />
          <path d="M62 39L82 48" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M118 39L98 48" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="73" cy="56" r="5" fill="#1E293B" />
          <circle cx="107" cy="56" r="5" fill="#1E293B" />
          <path d="M70 82Q90 72 110 82" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'emotion-surprised':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#EDE9FE" stroke="#1E293B" strokeWidth="3" />
          <path d="M63 37Q72 28 81 37" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M99 37Q108 28 117 37" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="53" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="72" cy="53" r="3" fill="#1E293B" />
          <circle cx="108" cy="53" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="108" cy="53" r="3" fill="#1E293B" />
          <ellipse cx="90" cy="79" rx="10" ry="13" fill="#1E293B" />
        </>
      );

    case 'emotion-neutral':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#F1F5F9" stroke="#1E293B" strokeWidth="3" />
          <line x1="63" y1="42" x2="81" y2="42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="99" y1="42" x2="117" y2="42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="55" r="5" fill="#1E293B" />
          <circle cx="108" cy="55" r="5" fill="#1E293B" />
          <line x1="72" y1="78" x2="108" y2="78" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </>
      );

    case 'emotion-sleepy':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3" />
          <path d="M62 54Q72 62 82 54" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M98 54Q108 62 118 54" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="90" cy="78" rx="7" ry="8" fill="#475569" />
          <text x="128" y="34" fill="#4338CA" fontSize="14" fontWeight="700">Z</text>
          <text x="139" y="24" fill="#6366F1" fontSize="11" fontWeight="700">z</text>
        </>
      );

    case 'emotion-shy':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#FCE7F3" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="62" cy="68" rx="9" ry="5" fill="#F472B6" opacity="0.6" />
          <ellipse cx="118" cy="68" rx="9" ry="5" fill="#F472B6" opacity="0.6" />
          <circle cx="75" cy="54" r="4.5" fill="#1E293B" />
          <circle cx="111" cy="54" r="4.5" fill="#1E293B" />
          <path d="M80 76Q90 83 100 76" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );

    case 'emotion-excited':
      return (
        <>
          <circle cx="90" cy="60" r="46" fill="#DCFCE7" stroke="#1E293B" strokeWidth="3" />
          <path d="M62 38Q72 30 82 38" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M98 38Q108 30 118 38" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="52" r="6" fill="#1E293B" />
          <circle cx="70" cy="50" r="2" fill="#FFFFFF" />
          <circle cx="108" cy="52" r="6" fill="#1E293B" />
          <circle cx="106" cy="50" r="2" fill="#FFFFFF" />
          <path d="M68 70H112C110 88 70 88 68 70Z" fill="#1E293B" />
        </>
      );

    // ---------------------------------------------------
    // KIT 4: Thai Musical Instruments
    // ---------------------------------------------------
    case 'thai-ranat':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <path d="M26 52C44 72 136 72 154 52L144 76C124 88 56 88 36 76L26 52Z" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <rect x="74" y="84" width="32" height="14" rx="4" fill="#78350F" />
          {[36, 48, 60, 72, 84, 96, 108, 120, 132, 142].map((x, i) => (
            <rect key={i} x={x} y={42 + Math.abs(4.5 - i) * 1.8} width="6" height="14" rx="2" fill="#D97706" stroke="#451A03" strokeWidth="1" />
          ))}
          <line x1="56" y1="22" x2="76" y2="42" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="77" cy="43" r="4" fill="#451A03" />
          <line x1="124" y1="22" x2="104" y2="42" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="103" cy="43" r="4" fill="#451A03" />
        </>
      );

    case 'thai-khong':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <path d="M44 86C30 62 46 28 90 28C134 28 150 62 136 86" stroke="#92400E" strokeWidth="10" strokeLinecap="round" />
          {[
            [46, 72],
            [48, 52],
            [62, 36],
            [82, 29],
            [100, 29],
            [120, 36],
            [133, 52],
            [134, 72],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="2.5" fill="#78350F" />
            </g>
          ))}
          <text x="90" y="88" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="600">โลหะ 16 ลูก</text>
        </>
      );

    case 'thai-klong':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <path d="M44 42L122 50L142 40V80L122 70L44 78V42Z" fill="#B45309" stroke="#451A03" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="44" cy="60" rx="10" ry="20" fill="#FEF3C7" stroke="#451A03" strokeWidth="2.5" />
          <path d="M56 44L70 76M72 46L86 74M88 47L102 72" stroke="#FEF3C7" strokeWidth="2" />
          <path d="M44 40C54 24 88 22 104 42" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 3" />
        </>
      );

    case 'thai-saw-duang':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <rect x="86" y="20" width="6" height="72" rx="2" fill="#78350F" />
          <rect x="74" y="72" width="30" height="22" rx="5" fill="#B45309" stroke="#451A03" strokeWidth="2" />
          <line x1="87" y1="28" x2="87" y2="82" stroke="#1E293B" strokeWidth="1.2" />
          <line x1="91" y1="28" x2="91" y2="82" stroke="#1E293B" strokeWidth="1.2" />
          <path d="M54 66Q94 58 134 68" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="68" x2="132" y2="70" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="96" cy="28" r="3" fill="#451A03" />
          <circle cx="96" cy="37" r="3" fill="#451A03" />
        </>
      );

    case 'thai-saw-samsai':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <rect x="87" y="16" width="6" height="86" rx="2" fill="#78350F" />
          <path d="M72 68C72 58 108 58 108 68C108 82 96 92 90 92C84 92 72 82 72 68Z" fill="#D97706" stroke="#451A03" strokeWidth="2" />
          <line x1="86" y1="26" x2="86" y2="84" stroke="#1E293B" strokeWidth="1" />
          <line x1="90" y1="26" x2="90" y2="84" stroke="#1E293B" strokeWidth="1" />
          <line x1="94" y1="26" x2="94" y2="84" stroke="#1E293B" strokeWidth="1" />
          <path d="M46 74Q90 58 138 74" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1="76" x2="136" y2="76" stroke="#94A3B8" strokeWidth="1.5" />
        </>
      );

    case 'thai-jakhe':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <path d="M32 62C32 48 54 44 74 52L148 58V70L74 74C54 80 32 76 32 62Z" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          <line x1="44" y1="58" x2="146" y2="61" stroke="#FEF3C7" strokeWidth="1.4" />
          <line x1="44" y1="62" x2="146" y2="64" stroke="#FEF3C7" strokeWidth="1.4" />
          <line x1="44" y1="66" x2="146" y2="67" stroke="#FEF3C7" strokeWidth="1.4" />
          <rect x="46" y="76" width="8" height="10" rx="2" fill="#78350F" />
          <rect x="128" y="72" width="8" height="14" rx="2" fill="#78350F" />
        </>
      );

    case 'thai-khim':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <polygon points="52,36 128,36 146,84 34,84" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          {[46, 54, 62, 70, 78].map((y, idx) => (
            <line key={idx} x1={52 - idx * 3} y1={y} x2={128 + idx * 3} y2={y} stroke="#FDE68A" strokeWidth="1.5" />
          ))}
          <line x1="72" y1="38" x2="64" y2="82" stroke="#FEF3C7" strokeWidth="3" />
          <line x1="108" y1="38" x2="116" y2="82" stroke="#FEF3C7" strokeWidth="3" />
          <line x1="56" y1="20" x2="78" y2="56" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="124" y1="20" x2="102" y2="56" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'thai-khlui':
      return (
        <>
          <rect x="10" y="10" width="160" height="100" rx="14" fill="#FFFBEB" />
          <rect x="28" y="54" width="124" height="14" rx="6" fill="#D97706" stroke="#451A03" strokeWidth="2.5" />
          {[62, 74, 86, 98, 110, 122, 134].map((x, idx) => (
            <circle key={idx} cx={x} cy="61" r="2.8" fill="#451A03" />
          ))}
          <path d="M22 61H14M20 55L13 52M20 67L13 70" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // ---------------------------------------------------
    // KIT 5: Dinosaur Footprints (High-contrast for webcam ML training!)
    // ---------------------------------------------------
    case 'dino-trex':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M90 14L99 54L90 66L81 54L90 14Z" fill="#0F172A" />
          <path d="M44 30L76 62L74 74L60 66L44 30Z" fill="#0F172A" />
          <path d="M136 30L104 62L106 74L120 66L136 30Z" fill="#0F172A" />
          <ellipse cx="90" cy="84" rx="18" ry="18" fill="#0F172A" />
        </>
      );

    case 'dino-raptor':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M92 14L98 56L90 70L84 56L92 14Z" fill="#0F172A" />
          <path d="M54 22C62 34 74 52 80 68L68 72C60 54 54 38 54 22Z" fill="#0F172A" />
          <path d="M128 28L102 64L106 74L118 64L128 28Z" fill="#0F172A" />
          <ellipse cx="90" cy="88" rx="13" ry="15" fill="#0F172A" />
        </>
      );

    case 'dino-allosaurus':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M90 12L102 52L90 64L78 52L90 12Z" fill="#0F172A" />
          <path d="M36 44L74 62L70 76L52 68L36 44Z" fill="#0F172A" />
          <path d="M144 44L106 62L110 76L128 68L144 44Z" fill="#0F172A" />
          <path d="M74 72H106L96 102H84L74 72Z" fill="#0F172A" />
        </>
      );

    case 'dino-spinosaurus':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M90 16L97 56L90 66L83 56L90 16Z" fill="#0F172A" />
          <path d="M46 26L78 60L72 72L56 58L46 26Z" fill="#0F172A" />
          <path d="M134 26L102 60L108 72L124 58L134 26Z" fill="#0F172A" />
          <path d="M78 72L90 104L102 72H78Z" fill="#0F172A" />
        </>
      );

    case 'dino-brachiosaurus':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <ellipse cx="90" cy="66" rx="38" ry="32" fill="#0F172A" />
          <circle cx="64" cy="34" r="9" fill="#0F172A" />
          <circle cx="82" cy="27" r="10" fill="#0F172A" />
          <circle cx="101" cy="28" r="10" fill="#0F172A" />
          <circle cx="118" cy="36" r="8" fill="#0F172A" />
        </>
      );

    case 'dino-triceratops':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <ellipse cx="90" cy="74" rx="34" ry="24" fill="#0F172A" />
          <ellipse cx="56" cy="46" rx="10" ry="13" transform="rotate(-22 56 46)" fill="#0F172A" />
          <ellipse cx="78" cy="36" rx="11" ry="14" transform="rotate(-8 78 36)" fill="#0F172A" />
          <ellipse cx="102" cy="36" rx="11" ry="14" transform="rotate(8 102 36)" fill="#0F172A" />
          <ellipse cx="124" cy="46" rx="10" ry="13" transform="rotate(22 124 46)" fill="#0F172A" />
        </>
      );

    case 'dino-stegosaurus':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M52 72C52 52 128 52 128 72C128 92 112 102 90 102C68 102 52 92 52 72Z" fill="#0F172A" />
          <ellipse cx="62" cy="42" rx="12" ry="14" transform="rotate(-18 62 42)" fill="#0F172A" />
          <ellipse cx="90" cy="34" rx="14" ry="15" fill="#0F172A" />
          <ellipse cx="118" cy="42" rx="12" ry="14" transform="rotate(18 118 42)" fill="#0F172A" />
        </>
      );

    case 'dino-iguanodon':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="76" y="20" width="28" height="44" rx="14" fill="#0F172A" />
          <rect x="44" y="34" width="24" height="40" rx="12" transform="rotate(-24 56 54)" fill="#0F172A" />
          <rect x="112" y="34" width="24" height="40" rx="12" transform="rotate(24 124 54)" fill="#0F172A" />
          <ellipse cx="90" cy="84" rx="30" ry="18" fill="#0F172A" />
        </>
      );

    // ---------------------------------------------------
    // KIT 6: Wildlife Camera Trap (Snow Leopard & Mountains)
    // ---------------------------------------------------
    case 'wildlife-leopard-1':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#E2E8F0" />
          <path d="M8 82L46 44L84 74L126 36L172 82V112H8V82Z" fill="#CBD5E1" />
          <rect x="8" y="84" width="164" height="28" rx="4" fill="#F8FAFC" />
          {/* Snow Leopard silhouette with spots & long thick tail */}
          <path d="M116 74C132 76 144 82 154 72" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="88" cy="70" rx="28" ry="13" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <circle cx="56" cy="60" r="11" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <circle cx="50" cy="51" r="3.5" fill="#64748B" />
          <circle cx="62" cy="51" r="3.5" fill="#64748B" />
          <rect x="66" y="78" width="6" height="18" rx="3" fill="#64748B" />
          <rect x="78" y="78" width="6" height="18" rx="3" fill="#64748B" />
          <rect x="98" y="78" width="6" height="18" rx="3" fill="#64748B" />
          <rect x="108" y="78" width="6" height="18" rx="3" fill="#64748B" />
          <circle cx="78" cy="68" r="2.5" fill="#1E293B" />
          <circle cx="90" cy="65" r="2.5" fill="#1E293B" />
          <circle cx="100" cy="71" r="2.5" fill="#1E293B" />
          <circle cx="84" cy="74" r="2" fill="#1E293B" />
          <circle cx="52" cy="59" r="1.5" fill="#0F172A" />
        </>
      );

    case 'wildlife-leopard-2':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#CBD5E1" />
          <path d="M24 96L54 62H132L158 96H24Z" fill="#94A3B8" />
          {/* Crouching leopard camouflaged on rock */}
          <path d="M118 68C136 72 146 62 152 54" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="90" cy="66" rx="26" ry="11" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
          <circle cx="66" cy="58" r="10" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
          <circle cx="61" cy="50" r="3" fill="#475569" />
          <circle cx="71" cy="50" r="3" fill="#475569" />
          <circle cx="82" cy="64" r="2.5" fill="#1E293B" />
          <circle cx="94" cy="62" r="2.5" fill="#1E293B" />
          <circle cx="104" cy="67" r="2.5" fill="#1E293B" />
          <circle cx="88" cy="70" r="2" fill="#1E293B" />
        </>
      );

    case 'wildlife-leopard-3':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#0F172A" />
          <text x="18" y="24" fill="#94A3B8" fontSize="9" fontFamily="monospace">IR NIGHT CAM</text>
          <path d="M64 78C46 82 34 74 28 62" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="94" cy="72" rx="28" ry="13" fill="#E2E8F0" />
          <circle cx="124" cy="60" r="11" fill="#E2E8F0" />
          <circle cx="120" cy="51" r="3.5" fill="#CBD5E1" />
          <circle cx="130" cy="51" r="3.5" fill="#CBD5E1" />
          <circle cx="128" cy="59" r="2" fill="#10B981" />
          <rect x="74" y="80" width="6" height="16" rx="3" fill="#CBD5E1" />
          <rect x="86" y="80" width="6" height="16" rx="3" fill="#CBD5E1" />
          <rect x="104" y="80" width="6" height="16" rx="3" fill="#CBD5E1" />
          <rect x="114" y="80" width="6" height="16" rx="3" fill="#CBD5E1" />
          <circle cx="84" cy="70" r="2.5" fill="#475569" />
          <circle cx="96" cy="67" r="2.5" fill="#475569" />
          <circle cx="106" cy="73" r="2.5" fill="#475569" />
        </>
      );

    case 'wildlife-ibex':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#E0F2FE" />
          <path d="M8 90L62 56L112 84L172 62V112H8V90Z" fill="#CBD5E1" />
          <ellipse cx="92" cy="72" rx="24" ry="12" fill="#92400E" />
          <circle cx="64" cy="56" r="9" fill="#92400E" />
          <path d="M66 48C74 28 96 26 106 42" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 49C68 34 86 32 94 44" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <rect x="74" y="80" width="5" height="20" rx="2" fill="#78350F" />
          <rect x="84" y="80" width="5" height="20" rx="2" fill="#78350F" />
          <rect x="100" y="80" width="5" height="20" rx="2" fill="#78350F" />
          <rect x="109" y="80" width="5" height="20" rx="2" fill="#78350F" />
        </>
      );

    case 'wildlife-eagle':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#E0F2FE" />
          <path d="M8 94L52 62L94 86L138 56L172 94V112H8V94Z" fill="#CBD5E1" />
          <path d="M36 44C56 30 74 36 90 48C106 36 124 30 144 44C126 52 108 58 90 58C72 58 54 52 36 44Z" fill="#451A03" />
          <circle cx="90" cy="46" r="7" fill="#FFFFFF" />
          <path d="M90 46L98 49L90 52Z" fill="#F59E0B" />
        </>
      );

    case 'wildlife-fox':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#F1F5F9" />
          <rect x="8" y="86" width="164" height="26" rx="4" fill="#E2E8F0" />
          <path d="M110 74C132 76 144 64 150 56C146 74 134 86 114 82Z" fill="#EA580C" />
          <circle cx="147" cy="59" r="5" fill="#FFFFFF" />
          <ellipse cx="90" cy="74" rx="22" ry="11" fill="#EA580C" />
          <polygon points="54,60 66,48 76,62 62,68" fill="#EA580C" />
          <polygon points="62,49 66,38 71,50" fill="#9A3412" />
          <rect x="74" y="82" width="5" height="16" rx="2" fill="#431407" />
          <rect x="102" y="82" width="5" height="16" rx="2" fill="#431407" />
        </>
      );

    case 'wildlife-empty-snow':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#E2E8F0" />
          <path d="M8 82L48 40L90 74L134 34L172 82V112H8V82Z" fill="#CBD5E1" />
          <path d="M36 52L48 40L60 52H36Z" fill="#FFFFFF" />
          <path d="M122 46L134 34L146 46H122Z" fill="#FFFFFF" />
          <rect x="8" y="84" width="164" height="28" rx="4" fill="#F8FAFC" />
          <circle cx="34" cy="30" r="2.5" fill="#FFFFFF" />
          <circle cx="72" cy="24" r="2" fill="#FFFFFF" />
          <circle cx="110" cy="28" r="2.5" fill="#FFFFFF" />
          <circle cx="150" cy="36" r="2" fill="#FFFFFF" />
        </>
      );

    case 'wildlife-empty-rock':
      return (
        <>
          <rect x="8" y="8" width="164" height="104" rx="12" fill="#E2E8F0" />
          <path d="M22 98L56 58L94 76L128 52L162 98H22Z" fill="#94A3B8" />
          <path d="M74 98L94 76L120 98H74Z" fill="#64748B" />
          <path d="M38 96C40 84 48 80 54 78M44 96C48 88 54 86 60 85" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    default:
      return null;
  }
}
