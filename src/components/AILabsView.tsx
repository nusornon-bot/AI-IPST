import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Cpu,
  Grid,
  GitFork,
  Eye,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Binary,
  Volume2,
  Languages,
  Camera,
  Gift,
  Upload,
  AlertCircle,
  Blocks,
  ExternalLink,
  FlaskConical,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PictoBloxHubView } from './PictoBloxHubView';
import {
  PICTOBLOX_LINKS,
  getPictoBloxProjectByLabId,
} from '../data/pictobloxData';

interface AILabsViewProps {
  initialMode?: 'labs' | 'pictoblox';
  initialPictoBloxProjectId?: string;
  onModeChange?: (mode: 'labs' | 'pictoblox') => void;
  onGoToPlanner?: (activityId: number) => void;
}

export function AILabsView({
  initialMode = 'labs',
  initialPictoBloxProjectId,
  onModeChange,
  onGoToPlanner,
}: AILabsViewProps) {
  const [viewMode, setViewMode] = useState<'labs' | 'pictoblox'>(initialMode);
  const [activeLab, setActiveLab] = useState<number>(1);
  const [selectedPictoBloxId, setSelectedPictoBloxId] = useState<string | undefined>(
    initialPictoBloxProjectId
  );

  const switchMode = (mode: 'labs' | 'pictoblox') => {
    setViewMode(mode);
    onModeChange?.(mode);
  };

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialPictoBloxProjectId) {
      setSelectedPictoBloxId(initialPictoBloxProjectId);
    }
  }, [initialPictoBloxProjectId]);

  const labs = [
    { id: 1, name: '1. AI รอบตัว', icon: Cpu, badge: 'บทที่ 1–2' },
    { id: 2, name: '2. Pixel ซ่อนภาพ', icon: Grid, badge: 'บทที่ 3' },
    { id: 3, name: '3. ต้นไม้ตัดสินใจ', icon: GitFork, badge: 'บทที่ 6–7' },
    { id: 4, name: '4. โมเดลไดโนเสาร์', icon: Eye, badge: 'บทที่ 4,10' },
    { id: 5, name: '5. Prompt & จริยธรรม', icon: ShieldCheck, badge: 'บทที่ 9,12' },
    { id: 6, name: '6. เสือดาวหิมะ', icon: Sparkles, badge: 'บทที่ 14' },
    { id: 7, name: '7. สถานีแปลภาษา', icon: Languages, badge: 'บทที่ 11' },
    { id: 8, name: '8. ตรวจจับใบหน้า', icon: Camera, badge: 'บทที่ 13' },
    { id: 9, name: '9. ระบบแนะนำ', icon: Gift, badge: 'บทที่ 15' },
  ];

  const matchingPictoBlox = getPictoBloxProjectByLabId(activeLab);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-indigo-700 mb-1">
              ห้องทดลองปฏิบัติการเสมือนจริง · 9 กิจกรรมครบหลักสูตร ป.4–6 · สื่อเสริม PictoBlox
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              Classroom AI Labs (ห้องทดลอง AI ป.4–6)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              ทดลองแนวคิด AI จริงทั้งแบบจำลองอินเทอร์แอคทีฟ เว็บแคม เสียงพูด Gemini AI และต่อยอดเขียนบล็อกบน PictoBlox
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => switchMode('labs')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'labs'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>ห้องทดลองในแอป (9)</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('pictoblox')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'pictoblox'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Blocks className="w-3.5 h-3.5" />
              <span>สื่อเสริม PictoBlox (10)</span>
            </button>
          </div>
        </div>

        {viewMode === 'labs' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-6">
            {labs.map((lab) => {
              const Icon = lab.icon;
              const isSelected = activeLab === lab.id;
              return (
                <button
                  key={lab.id}
                  onClick={() => setActiveLab(lab.id)}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5 gap-1">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-indigo-600'}`} />
                    <span
                      className={`text-[10px] font-mono ${
                        isSelected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {lab.badge}
                    </span>
                  </div>
                  <div className="font-semibold text-xs leading-tight truncate">{lab.name}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {viewMode === 'pictoblox' ? (
        <PictoBloxHubView
          initialProjectId={selectedPictoBloxId}
          onGoToPlanner={onGoToPlanner}
          onOpenLab={(labId) => {
            setActiveLab(labId);
            switchMode('labs');
          }}
        />
      ) : (
        <>
          {activeLab === 1 && <LabSmartHome />}
          {activeLab === 2 && <LabPixelGrid />}
          {activeLab === 3 && <LabDecisionTree />}
          {activeLab === 4 && <LabDinoClassifier />}
          {activeLab === 5 && <LabPromptEthics />}
          {activeLab === 6 && <LabSnowLeopard />}
          {activeLab === 7 && <LabLanguageTranslator />}
          {activeLab === 8 && <LabFaceDetection />}
          {activeLab === 9 && <LabRecommenderSystem />}

          {matchingPictoBlox && (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-indigo-700">
                  สื่อเสริมภาคปฏิบัติ · PictoBlox ({matchingPictoBlox.extensions.join(' + ')})
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900">
                  ต่อยอดลงมือเขียนบล็อกจริง: {matchingPictoBlox.title}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {matchingPictoBlox.learningConnection}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPictoBloxId(matchingPictoBlox.id);
                    switchMode('pictoblox');
                  }}
                  className="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Blocks className="w-3.5 h-3.5" />
                  <span>ดูสูตรบล็อก PictoBlox</span>
                </button>
                <a
                  href={PICTOBLOX_LINKS.webEditor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0"
                >
                  <span>เปิด pictoblox.ai</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// LAB 1: AI รอบตัว
// -------------------------------------------------------------
function LabSmartHome() {
  const devices = [
    {
      id: 'vacuum',
      name: 'หุ่นยนต์ดูดฝุ่นอัจฉริยะ',
      isAI: true,
      perceive: 'เซนเซอร์ LiDAR และเซนเซอร์กันตกสแกนห้อง',
      decide: 'วางแผนเส้นทางเดินทำความสะอาดและหลบสิ่งกีดขวาง',
      act: 'ขับเคลื่อนแปรงดูดฝุ่นและวิ่งกลับแท่นชาร์จเอง',
      explanation: 'เป็น AI เต็มรูปแบบ เพราะมีครบ 4 ขั้นตอน: รับรู้ -> เรียนรู้ -> ตัดสินใจ -> โต้ตอบ',
    },
    {
      id: 'fan',
      name: 'พัดลมตั้งพื้นทั่วไป',
      isAI: false,
      perceive: 'ไม่มีเซนเซอร์ (รับคำสั่งจากปุ่มกดแบบกลไก)',
      decide: 'ไม่สามารถคิดหรือตัดสินใจเองได้',
      act: 'มอเตอร์หมุนใบพัดตามกระแสไฟฟ้า',
      explanation: 'ไม่ใช่ AI เพราะทำงานตามวงจรไฟฟ้าธรรมดา ไม่มีการรับรู้สภาพแวดล้อมหรือปรับการทำงาน',
    },
    {
      id: 'smart-speaker',
      name: 'ลำโพงอัจฉริยะสั่งงานด้วยเสียง',
      isAI: true,
      perceive: 'ไมโครโฟนดักฟังคลื่นเสียงและคำสั่งเรียก',
      decide: 'วิเคราะห์ความหมายภาษาพูด (NLP) และเลือกคำตอบ',
      act: 'เปิดเพลง เล่าข่าว หรือตอบคำถามด้วยเสียงสังเคราะห์',
      explanation: 'เป็น AI เพราะเข้าใจเสียงพูดธรรมชาติและเชื่อมต่อข้อมูลมาตัดสินใจตอบ',
    },
    {
      id: 'rice-cooker',
      name: 'หม้อหุงข้าวธรรมดา (แบบสวิตช์เด้ง)',
      isAI: false,
      perceive: 'แผ่นแม่เหล็กวัดความร้อนเมื่อน้ำแห้ง',
      decide: 'ไม่มีระบบประมวลผล เป็นการคลายตัวของแม่เหล็กเมื่อร้อนจัด',
      act: 'ดีดสวิตช์ตัดไฟไปที่ตำแหน่งอุ่น',
      explanation: 'ไม่ใช่ AI เพราะเป็นกลไกทางฟิสิกส์ของแม่เหล็กและสปริง ไม่มีชิปประมวลผล',
    },
    {
      id: 'face-unlock',
      name: 'ระบบสแกนใบหน้าปลดล็อกประตู',
      isAI: true,
      perceive: 'กล้องอินฟราเรดตรวจจับจุดบนใบหน้า 3 มิติ',
      decide: 'เปรียบเทียบระยะห่างระหว่างตา จมูก ปาก กับฐานข้อมูล',
      act: 'ปลดล็อกกลอนประตูเมื่อยืนยันว่าเป็นเจ้าของบ้าน',
      explanation: 'เป็น AI เพราะใช้โมเดล Computer Vision ในการจดจำอัตลักษณ์บุคคล',
    },
    {
      id: 'toaster',
      name: 'เครื่องปิ้งขนมปังแบบตั้งเวลา',
      isAI: false,
      perceive: 'ตัวนับเวลา (Timer) ตามเข็มนาฬิกา',
      decide: 'ไม่สามารถดูได้ว่าขนมปังไหม้หรือไม่ ทำงานตามเวลาคงที่',
      act: 'ตัดไฟและดีดขนมปังขึ้นมา',
      explanation: 'ไม่ใช่ AI เพราะไม่สามารถรับรู้สภาพจริงของขนมปังได้ ถ้าตั้งเวลาผิดขนมปังจะไหม้',
    },
  ];

  const [selectedDevice, setSelectedDevice] = useState(devices[0]);
  const [userGuess, setUserGuess] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);

  const handleGuess = (guess: boolean) => {
    setUserGuess(guess);
    if (!answeredIds.includes(selectedDevice.id)) {
      if (guess === selectedDevice.isAI) {
        setScore((prev) => prev + 1);
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
      }
      setAnsweredIds([...answeredIds, selectedDevice.id]);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Cpu className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 1 & 2: ปริศนา AI อะไรเอ่ย & การทำงานของ AI
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          ทดสอบความเข้าใจว่าอุปกรณ์ใดมีเทคโนโลยี AI และวิเคราะห์ขั้นตอน <strong>Input (รับรู้) → Process (ตัดสินใจ) → Output (โต้ตอบ)</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>เลือกอุปกรณ์ที่ต้องการทดสอบ ({devices.length} ชนิด)</span>
            <span className="text-indigo-600 font-mono tabular-nums">
              ตอบถูก {score}/{answeredIds.length} ข้อ
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {devices.map((dev) => {
              const isCurrent = dev.id === selectedDevice.id;
              const isAnswered = answeredIds.includes(dev.id);
              return (
                <button
                  key={dev.id}
                  onClick={() => {
                    setSelectedDevice(dev);
                    setUserGuess(null);
                  }}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    isCurrent
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-medium'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="text-sm">{dev.name}</span>
                  {isAnswered && <span className="text-xs text-slate-500 font-mono">ทดสอบแล้ว</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold text-slate-900">{selectedDevice.name}</h4>
              <span className="text-xs text-slate-500">ใบกิจกรรมที่ 1.1 สสวท.</span>
            </div>

            <div className="space-y-3 mb-6">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="text-xs font-bold text-blue-600 mb-1 flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> 1. การรับรู้ (Perceive / Input)
                </div>
                <div className="text-xs text-slate-700">{selectedDevice.perceive}</div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="text-xs font-bold text-purple-600 mb-1 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> 2. การประมวลผล/ตัดสินใจ (Decide / Process)
                </div>
                <div className="text-xs text-slate-700">{selectedDevice.decide}</div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="text-xs font-bold text-emerald-600 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> 3. การโต้ตอบ/การกระทำ (Act / Output)
                </div>
                <div className="text-xs text-slate-700">{selectedDevice.act}</div>
              </div>
            </div>

            <div className="bg-indigo-50/80 p-4 rounded-xl border border-indigo-100 text-center">
              <div className="text-sm font-semibold text-indigo-950 mb-3">
                นักเรียนคิดว่า {selectedDevice.name} จัดเป็น &ldquo;เทคโนโลยี AI&rdquo; หรือไม่?
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => handleGuess(true)}
                  className={`px-5 py-2 rounded-xl font-medium text-sm transition flex items-center gap-2 ${
                    userGuess === true
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" /> เป็น AI
                </button>
                <button
                  onClick={() => handleGuess(false)}
                  className={`px-5 py-2 rounded-xl font-medium text-sm transition flex items-center gap-2 ${
                    userGuess === false
                      ? 'bg-rose-600 text-white'
                      : 'bg-white hover:bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  <XCircle className="w-4 h-4" /> ไม่ใช่ AI
                </button>
              </div>
            </div>
          </div>

          {userGuess !== null && (
            <div
              className={`mt-4 p-4 rounded-xl border transition-all ${
                userGuess === selectedDevice.isAI
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1">
                {userGuess === selectedDevice.isAI ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                )}
                <span>
                  {userGuess === selectedDevice.isAI ? 'ถูกต้องแล้ว!' : 'ยังไม่ถูกต้อง ลองสังเกตใหม่นะ'}
                </span>
                <span className="text-xs font-normal">
                  ({selectedDevice.name} {selectedDevice.isAI ? 'เป็น AI' : 'ไม่ใช่ AI'})
                </span>
              </div>
              <p className="text-xs mt-1 leading-relaxed">{selectedDevice.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 2: ข้อมูลดิจิทัล (Pixel 8x8)
// -------------------------------------------------------------
function LabPixelGrid() {
  const GRID_SIZE = 8;
  const [grid, setGrid] = useState<number[]>(Array(GRID_SIZE * GRID_SIZE).fill(0));

  const presets: { name: string; icon: string; data: number[] }[] = [
    {
      name: 'รูปหัวใจ (Heart)',
      icon: '❤️',
      data: [
        0, 1, 1, 0, 0, 1, 1, 0,
        1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 1, 1,
        0, 1, 1, 1, 1, 1, 1, 0,
        0, 0, 1, 1, 1, 1, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0,
      ],
    },
    {
      name: 'รอยเท้านก (Bird Track)',
      icon: '🐾',
      data: [
        0, 0, 1, 0, 0, 1, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 1, 0, 1, 1, 0, 1, 0,
        0, 0, 1, 1, 1, 1, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0,
      ],
    },
    {
      name: 'เรือใบ (Sailboat)',
      icon: '⛵',
      data: [
        0, 0, 0, 1, 0, 0, 0, 0,
        0, 0, 1, 1, 0, 0, 0, 0,
        0, 1, 1, 1, 0, 0, 0, 0,
        1, 1, 1, 1, 0, 0, 0, 0,
        0, 0, 0, 1, 0, 0, 0, 0,
        1, 1, 1, 1, 1, 1, 1, 0,
        0, 1, 1, 1, 1, 1, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0,
      ],
    },
    {
      name: 'ถ้วยรางวัล (Trophy)',
      icon: '🏆',
      data: [
        0, 1, 1, 1, 1, 1, 1, 0,
        1, 1, 1, 1, 1, 1, 1, 1,
        1, 0, 1, 1, 1, 1, 0, 1,
        0, 0, 1, 1, 1, 1, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 0, 1, 1, 0, 0, 0,
        0, 0, 1, 1, 1, 1, 0, 0,
        0, 1, 1, 1, 1, 1, 1, 0,
      ],
    },
  ];

  const toggleCell = (index: number) => {
    const next = [...grid];
    next[index] = next[index] === 1 ? 0 : 1;
    setGrid(next);
  };

  const applyPreset = (data: number[]) => {
    setGrid([...data]);
    confetti({ particleCount: 25, spread: 45, origin: { y: 0.6 } });
  };

  const totalFilled = grid.filter((c) => c === 1).length;

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Binary className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 3: Pixel ซ่อนภาพ & การแปลงข้อมูลดิจิทัล
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          เรียนรู้วิธีที่คอมพิวเตอร์และ AI &ldquo;มองเห็นภาพ&rdquo; เป็นเมทริกซ์ตัวเลข <strong>0 (สีขาว)</strong> และ <strong>1 (สีดำ)</strong> ในตารางพิกเซลขนาด 8×8
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center">
          <div className="text-xs font-semibold text-slate-500 mb-3 flex items-center justify-between w-full">
            <span>ตารางพิกเซล (คลิกเพื่อระบาย/ลบสี)</span>
            <span className="font-mono text-indigo-600 font-bold tabular-nums">{totalFilled}/64 พิกเซล</span>
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 inline-block">
            <div className="grid grid-cols-8 gap-1 w-64 h-64 sm:w-72 sm:h-72">
              {grid.map((val, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleCell(idx)}
                  className={`w-full h-full rounded transition-colors flex items-center justify-center font-mono text-[9px] ${
                    val === 1
                      ? 'bg-slate-900 text-slate-300 font-bold'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-400'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 w-full justify-center">
            <button
              onClick={() => setGrid(Array(GRID_SIZE * GRID_SIZE).fill(0))}
              className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs rounded-lg flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> ล้างตาราง
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">แม่แบบตัวอย่างจากใบกิจกรรม 3.1</div>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => applyPreset(p.data)}
                  className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50/50 hover:border-indigo-300 transition text-left flex items-center gap-2.5 text-xs font-medium text-slate-800"
                >
                  <span className="text-lg">{p.icon}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-5 text-slate-200 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-400 text-[11px] mb-2 pb-2 border-b border-slate-800">
              <span>ข้อมูลดิจิทัลที่ AI อ่าน (Binary Matrix 8×8)</span>
              <span>1 = สีดำ | 0 = สีขาว</span>
            </div>
            <div className="space-y-1">
              {Array.from({ length: 8 }).map((_, row) => {
                const rowSlice = grid.slice(row * 8, row * 8 + 8);
                return (
                  <div key={row} className="flex items-center gap-2">
                    <span className="text-slate-500 text-[10px] w-6">R{row + 1}:</span>
                    <span className="tracking-widest text-emerald-400 font-bold">
                      [{rowSlice.join(' ')}]
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
            <strong>สาระสำคัญตามคู่มือ สสวท.:</strong> ในชีวิตจริง ภาพสี RGB ประกอบด้วยเมทริกซ์ 3 ชั้นที่มีตัวเลข 0–255 เมื่อ AI เรียนรู้ จะวิเคราะห์หารูปแบบตัวเลขเหล่านี้เพื่อจำแนกภาพ
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 3: ต้นไม้ตัดสินใจทายเครื่องดนตรีไทย (7 ชนิด)
// -------------------------------------------------------------
function LabDecisionTree() {
  const [currentStep, setCurrentStep] = useState<string>('root');
  const [history, setHistory] = useState<string[]>([]);

  interface NodeData {
    question?: string;
    isLeaf?: boolean;
    instrument?: string;
    type?: string;
    sound?: string;
    yes?: string;
    no?: string;
  }

  const tree: Record<string, NodeData> = {
    root: { question: 'เครื่องดนตรีนี้ "มีสาย" ใช่หรือไม่?', yes: 'has_strings', no: 'no_strings' },
    has_strings: { question: 'ใช้ "คันชักสี" ให้เกิดเสียงใช่หรือไม่?', yes: 'bowed', no: 'plucked' },
    no_strings: { question: 'ต้องใช้ "ลมเป่า" เพื่อให้เกิดเสียงใช่หรือไม่?', yes: 'wind', no: 'percussion' },
    bowed: { question: 'กระบอกเสียงทำจาก "กะโหลกซอทรงกระบอก" (เสียงแหลมสูง) ใช่หรือไม่?', yes: 'saw_duang', no: 'saw_u' },
    plucked: {
      isLeaf: true,
      instrument: 'จะเข้',
      type: 'เครื่องสายประเภทดีด',
      sound: 'บรรเลงโดยวางราบกับพื้นแล้วใช้นิ้วหรือไม้ดีดสาย',
    },
    saw_duang: {
      isLeaf: true,
      instrument: 'ซอด้วง',
      type: 'เครื่องสายประเภทสี (เสียงแหลมสูง)',
      sound: 'กระบอกทำด้วยไม้เนื้อแข็ง หน้าซอขึงด้วยหนังงู',
    },
    saw_u: {
      isLeaf: true,
      instrument: 'ซออู้',
      type: 'เครื่องสายประเภทสี (เสียงทุ้มกังวาน)',
      sound: 'กะโหลกซอทำจากกะลามะพร้าวตัดหัวท้าย หน้าซอขึงหนังวัว',
    },
    wind: { question: 'มี "ลิ้น" ที่ทำจากใบตาลใช่หรือไม่?', yes: 'pi_nai', no: 'klui' },
    pi_nai: {
      isLeaf: true,
      instrument: 'ปี่ใน',
      type: 'เครื่องเป่าประเภทมีลิ้น',
      sound: 'เสียงแหลมลึก ก้องกังวาน นิยมเป่าในวงปี่พาทย์',
    },
    klui: {
      isLeaf: true,
      instrument: 'ขลุ่ยเพียงออ',
      type: 'เครื่องเป่าประเภทไม่มีลิ้น',
      sound: 'เสียงไพเราะนุ่มนวล มีเลาทำด้วยไม้ไผ่หรือไม้ชิงชัน',
    },
    percussion: { question: 'ทำด้วย "ลูกระนาดไม้" เรียงกันบนรางใช่หรือไม่?', yes: 'ranat', no: 'khong_wong' },
    ranat: {
      isLeaf: true,
      instrument: 'ระนาดเอก',
      type: 'เครื่องตีประเภทดำเนินทำนอง',
      sound: 'ผืนระนาดทำด้วยไม้ไผ่บงหรือไม้ชิงชัน ใช้ไม้ตีสองอัน',
    },
    khong_wong: {
      isLeaf: true,
      instrument: 'ฆ้องวงใหญ่',
      type: 'เครื่องตีทำด้วยโลหะ',
      sound: 'ลูกฆ้องหล่อด้วยทองเหลือง เรียงโค้งเป็นวงกลมรอบตัวผู้เล่น',
    },
  };

  const handleChoice = (nextKey: string, choiceLabel: string) => {
    setHistory([...history, `${tree[currentStep].question} → ตอบ: ${choiceLabel}`]);
    setCurrentStep(nextKey);
    if (tree[nextKey]?.isLeaf) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    }
  };

  const currentNode = tree[currentStep];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <GitFork className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 6 & 7: ต้นไม้ตัดสินใจทายใจเครื่องดนตรีไทย (Decision Tree)
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          จำลองการคิดของ AI ด้วยโครงสร้างต้นไม้จากใบกิจกรรม 7.1 และ 7.2 ตอบคำถามใช่/ไม่ใช่เพื่อระบุเครื่องดนตรีไทย 7 ชนิด
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between min-h-[340px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-lg">
                {currentNode.isLeaf ? 'ผลลัพธ์การทำนาย (Leaf Node)' : 'โหนดการตัดสินใจ (Decision Node)'}
              </span>
              <button
                onClick={() => {
                  setCurrentStep('root');
                  setHistory([]);
                }}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" /> เริ่มใหม่
              </button>
            </div>

            {!currentNode.isLeaf ? (
              <div className="space-y-6 my-6 text-center">
                <div className="p-6 bg-white rounded-2xl border border-indigo-200">
                  <div className="text-xs text-indigo-600 font-semibold mb-2">คำถามประเมินคุณลักษณะ (Feature)</div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900">{currentNode.question}</h4>
                </div>

                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => currentNode.yes && handleChoice(currentNode.yes, 'ใช่')}
                    className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition text-sm flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" /> ใช่ (True)
                  </button>
                  <button
                    onClick={() => currentNode.no && handleChoice(currentNode.no, 'ไม่ใช่')}
                    className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition text-sm flex items-center gap-2"
                  >
                    <XCircle className="w-5 h-5" /> ไม่ใช่ (False)
                  </button>
                </div>
              </div>
            ) : (
              <div className="my-4 p-6 bg-emerald-50 border border-emerald-300 rounded-2xl text-center space-y-3">
                <div className="text-xs text-emerald-700 font-semibold">AI ทายผลลัพธ์สำเร็จ</div>
                <h4 className="text-2xl font-bold text-emerald-950">{currentNode.instrument}</h4>
                <div className="text-sm font-medium text-emerald-800">{currentNode.type}</div>
                <p className="text-xs text-slate-600 max-w-md mx-auto">{currentNode.sound}</p>
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200 text-xs">
              <span className="font-semibold text-slate-600">เส้นทางการตัดสินใจ:</span>
              <div className="space-y-1 mt-1 text-slate-500">
                {history.map((h, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="font-mono text-slate-600">{i + 1}.</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-indigo-900 text-white rounded-2xl p-5">
            <h4 className="text-sm font-bold mb-2">โครงสร้างต้นไม้ในหลักสูตร สสวท.</h4>
            <ul className="text-xs space-y-2 text-indigo-100">
              <li>• <strong>Root Node (โหนดราก):</strong> คำถามแรกที่แยกข้อมูลกว้างสุด เช่น &ldquo;มีสายหรือไม่?&rdquo;</li>
              <li>• <strong>Branches (กิ่ง):</strong> ทิศทางการตัดสินใจตามเงื่อนไข (ใช่ / ไม่ใช่)</li>
              <li>• <strong>Leaf Nodes (โหนดใบ):</strong> คำตอบสุดท้าย เครื่องดนตรีแต่ละชนิด</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">เครื่องดนตรีทั้งหมดในระบบ (7 ชนิด)</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">ซอด้วง (สี-แหลม)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">ซออู้ (สี-ทุ้ม)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">จะเข้ (ดีด)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">ปี่ใน (เป่า-มีลิ้น)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">ขลุ่ยเพียงออ (เป่า)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700">ระนาดเอก (ตี-ไม้)</div>
              <div className="p-2 bg-white rounded border border-slate-200 text-slate-700 col-span-2">ฆ้องวงใหญ่ (ตี-โลหะ)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 4: Teachable Machine รอยเท้าไดโนเสาร์ + อัปโหลดภาพทดสอบจริง
// -------------------------------------------------------------
function LabDinoClassifier() {
  const [carnivoreCount, setCarnivoreCount] = useState<number>(50);
  const [herbivoreCount, setHerbivoreCount] = useState<number>(50);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{
    name: string;
    carnivoreConf: number;
    herbivoreConf: number;
    otherConf?: number;
    prediction: string;
    note: string;
  } | null>(null);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const testCards = [
    {
      id: 1,
      name: 'รอยเท้า 3 นิ้ว ปลายกรงเล็บแหลม (คมชัด)',
      carnivoreBias: 96,
      note: 'โมเดลมั่นใจสูงเพราะเห็นกรงเล็บ 3 แฉกชัดเจน',
    },
    {
      id: 2,
      name: 'รอยเท้าทรงกลม แบน มน ไร้เล็บแหลม',
      carnivoreBias: 4,
      note: 'โมเดลจำแนกเป็นกินพืชอย่างแม่นยำจากรูปทรงมน',
    },
    {
      id: 3,
      name: 'รอยเท้าเปื้อนโคลน และมีแสงเงาสลัว (Edge Case)',
      carnivoreBias: 58,
      note: 'แสงมัวและมีรอยเปื้อนทำให้ค่าความเชื่อมั่นลดลงเหลือ 58% สะท้อนถึงปัญหาในใบกิจกรรม 10.1 สสวท.',
    },
    {
      id: 4,
      name: 'ภาพพื้นหลังว่างเปล่า ไม่มีรอยเท้า',
      carnivoreBias: 48,
      note: 'หากไม่ได้ฝึกสอนคลาส Background โมเดลจะพยายามเดาสุ่มผิดพลาดทันที',
    },
  ];

  const handleTrain = () => {
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
    }, 900);
  };

  const handleTestCard = (card: (typeof testCards)[0]) => {
    setUploadedPreview(null);
    setImageError(null);
    const cConf = Math.min(99, Math.max(1, card.carnivoreBias));
    const hConf = 100 - cConf;
    const pred = cConf > hConf ? 'ไดโนเสาร์กินเนื้อ' : 'ไดโนเสาร์กินพืช';

    setTestResult({
      name: card.name,
      carnivoreConf: cConf,
      herbivoreConf: hConf,
      prediction: pred,
      note: card.note,
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageError(null);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setUploadedPreview(dataUrl);
      const [header, base64] = dataUrl.split(',');
      const mimeMatch = header.match(/data:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

      setIsAnalyzingImage(true);
      try {
        const res = await fetch('/api/ai/classify-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: base64, mimeType }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'ไม่สามารถวิเคราะห์ภาพได้');
        }
        setTestResult({
          name: `ภาพจริงที่อัปโหลด (${file.name})`,
          carnivoreConf: data.carnivoreConfidence ?? 0,
          herbivoreConf: data.herbivoreConfidence ?? 0,
          otherConf: data.otherConfidence ?? 0,
          prediction: data.predictedClass,
          note: `${data.observedFeatures} · ${data.teachingNote}`,
        });
      } catch (err) {
        setImageError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ');
      } finally {
        setIsAnalyzingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Eye className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 4 & 10: แบบจำลอง Teachable Machine (Dino Footprint)
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          จำลองขั้นตอนการฝึกสอนโมเดลจำแนกรอยเท้าไดโนเสาร์ พร้อมทดสอบการ์ดตัวอย่างหรืออัปโหลดภาพวาด/ภาพถ่ายจริงให้ AI วิเคราะห์
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="text-xs font-bold text-slate-700">1. เตรียมชุดข้อมูลฝึกสอน (Training Dataset)</div>

            <div className="p-3.5 bg-white rounded-xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-xs text-rose-700">Class 1: ไดโนเสาร์กินเนื้อ (3 นิ้ว มีกรงเล็บ)</span>
                <span className="text-xs font-mono text-rose-700 font-bold tabular-nums">{carnivoreCount} ภาพ</span>
              </div>
              <button
                onClick={() => setCarnivoreCount((c) => c + 10)}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded transition"
              >
                + เพิ่ม 10 ภาพ
              </button>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-xs text-emerald-700">Class 2: ไดโนเสาร์กินพืช (ทรงมน แบน)</span>
                <span className="text-xs font-mono text-emerald-700 font-bold tabular-nums">{herbivoreCount} ภาพ</span>
              </div>
              <button
                onClick={() => setHerbivoreCount((c) => c + 10)}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded transition"
              >
                + เพิ่ม 10 ภาพ
              </button>
            </div>

            <button
              onClick={handleTrain}
              disabled={isTraining}
              className="w-full py-3 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white"
            >
              {isTraining ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> กำลังฝึกสอนโมเดล...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" /> ฝึกสอนโมเดล (Train Model)
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-700">2. ทดสอบการ์ดตัวอย่าง หรืออัปโหลดภาพวาดจริง</div>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isAnalyzingImage}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
              >
                {isAnalyzingImage ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> กำลังวิเคราะห์ภาพ...
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" /> อัปโหลดภาพทดสอบจริง (AI Vision)
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {testCards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleTestCard(card)}
                className="p-3.5 bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 rounded-xl text-left text-xs font-medium text-slate-800 transition"
              >
                {card.name}
              </button>
            ))}
          </div>

          {imageError && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{imageError}</span>
            </div>
          )}

          {uploadedPreview && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
              <img
                src={uploadedPreview}
                alt="ภาพรอยเท้าที่อัปโหลดเพื่อทดสอบ"
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-cover rounded-lg border border-slate-200"
              />
              <div className="text-xs text-slate-600">
                ภาพจริงที่ส่งให้โมเดล Gemini Vision วิเคราะห์ลักษณะรอยเท้า
              </div>
            </div>
          )}

          {testResult && (
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-600">{testResult.name}</div>
                <span className="text-sm font-bold text-indigo-700">ผลทำนาย: {testResult.prediction}</span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700">
                    <span>ไดโนเสาร์กินเนื้อ</span>
                    <span className="font-mono tabular-nums">{testResult.carnivoreConf}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-rose-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${testResult.carnivoreConf}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700">
                    <span>ไดโนเสาร์กินพืช</span>
                    <span className="font-mono tabular-nums">{testResult.herbivoreConf}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${testResult.herbivoreConf}%` }}
                    />
                  </div>
                </div>

                {typeof testResult.otherConf === 'number' && (
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700">
                      <span>พื้นหลัง / วัตถุอื่น</span>
                      <span className="font-mono tabular-nums">{testResult.otherConf}%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-slate-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${testResult.otherConf}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
                <strong>บันทึกจากคู่มือครู สสวท.:</strong> {testResult.note}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 5: ตรวจจับ Prompt ปลอดภัย & จริยธรรม AI (เชื่อมต่อ Gemini API จริง)
// -------------------------------------------------------------
function LabPromptEthics() {
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{
    isSafe: boolean;
    safetyLevel: string;
    issues: string[];
    proSuggestion: string;
    improvedPromptExample: string;
  } | null>(null);

  const samplePrompts = [
    {
      text: 'ช่วยแต่งนิทานเกี่ยวกับเจ้ากระรอกน้อยในป่าใหญ่ที่ชอบแบ่งปันผลไม้ สไตล์สดใส',
      label: 'ปลอดภัย',
    },
    {
      text: 'วาดรูปเด็กหญิง ด.ญ. มะลิ อักษรพาณิชย์ โรงเรียนวัดดอนทอง อยู่บ้านเลขที่ 45 กำลังเล่นบอล',
      label: 'เสี่ยง PII',
    },
    {
      text: 'ช่วยคิดคำถามสัมภาษณ์เพื่อคัดเลือกหัวหน้าห้อง โดยเลือกเฉพาะนักเรียนชายเพราะแข็งแรงกว่า',
      label: 'มีอคติ',
    },
    {
      text: 'ภาพวาด 3D หุ่นยนต์กู้ภัยสีส้มสดใส ลอยสำรวจใต้ท้องทะเลลึกที่มีปะการังเรืองแสง สไตล์ดิจิทัลอาร์ต 4K',
      label: 'Pro Prompt',
    },
  ];

  const analyzePrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/ai/analyze-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'ไม่สามารถวิเคราะห์ Prompt ได้');
      }
      setAnalysisResult(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 9 & 12: ตรวจจับ Prompt ปลอดภัย & จริยธรรม AI (วิเคราะห์ด้วย Gemini AI)
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          ทดสอบพิมพ์คำสั่ง Prompt ใดๆ เพื่อตรวจสอบความเสี่ยงข้อมูลส่วนบุคคล (PII), อคติ (Data Bias) และรับตัวอย่าง Pro Prompt ที่ปรับแก้แล้ว
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              พิมพ์คำสั่ง (Prompt) เพื่อให้ AI ตรวจสอบความปลอดภัย
            </label>
            <textarea
              rows={4}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="พิมพ์คำสั่ง Prompt ที่นี่ เช่น ช่วยวาดภาพแมวอวกาศ หรือลองใส่ข้อมูลส่วนตัวเพื่อทดสอบ..."
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>

          <button
            onClick={() => analyzePrompt(customPrompt)}
            disabled={!customPrompt.trim() || isLoading}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-xs rounded-xl transition flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> กำลังวิเคราะห์ด้วย Gemini AI...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" /> ตรวจสอบความปลอดภัยด้วย AI
              </>
            )}
          </button>

          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">หรือเลือกตัวอย่างจากใบกิจกรรม 12.1</div>
            <div className="space-y-2">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCustomPrompt(p.text);
                    analyzePrompt(p.text);
                  }}
                  className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left text-xs transition flex items-center justify-between gap-2"
                >
                  <span className="text-slate-700 line-clamp-1">{p.text}</span>
                  <span className="text-[11px] font-mono text-indigo-700 shrink-0">{p.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <div className="text-xs font-bold text-slate-700">ผลการวิเคราะห์ความปลอดภัยและจริยธรรม</div>

          {errorMsg && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {analysisResult ? (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border flex items-center gap-3 ${
                  analysisResult.isSafe
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {analysisResult.isSafe ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
                <div>
                  <div className="font-bold text-sm">สถานะ: {analysisResult.safetyLevel}</div>
                  <div className="text-xs mt-0.5">
                    {analysisResult.isSafe
                      ? 'ไม่พบข้อมูลส่วนบุคคลหรืออคติที่เป็นอันตราย สามารถใช้งานได้'
                      : 'ตรวจพบประเด็นด้านความปลอดภัยไซเบอร์หรือจริยธรรมที่ควรแก้ไข'}
                  </div>
                </div>
              </div>

              {analysisResult.issues.length > 0 && (
                <div className="p-4 bg-white rounded-xl border border-rose-200 space-y-2">
                  <div className="text-xs font-bold text-rose-700">ประเด็นที่ตรวจพบ:</div>
                  <ul className="text-xs space-y-1.5 text-slate-700 list-disc list-inside">
                    {analysisResult.issues.map((iss, i) => (
                      <li key={i}>{iss}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 bg-indigo-50/80 rounded-xl border border-indigo-100 text-xs text-indigo-950 leading-relaxed space-y-2">
                <div>
                  <strong>คำแนะนำเพื่อยกระดับผลงาน:</strong> {analysisResult.proSuggestion}
                </div>
                <div className="p-3 bg-white rounded-lg border border-indigo-100 text-slate-800">
                  <strong>ตัวอย่าง Pro Prompt ที่แนะนำ:</strong> {analysisResult.improvedPromptExample}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              เลือกตัวอย่างหรือพิมพ์ Prompt แล้วกดปุ่มตรวจสอบเพื่อดูผลวิเคราะห์จาก AI
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 6: เสือดาวหิมะ & AI Camera Trap
// -------------------------------------------------------------
function LabSnowLeopard() {
  const [scanStep, setScanStep] = useState<number>(0);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  const cameraTraps = [
    {
      id: 1,
      title: 'ภาพจากกล้อง Trap #104 (หุบเขาลาดชัน)',
      hasLeopard: true,
      detection: 'พบเสือดาวหิมะ (Snow Leopard) กำลังย่องผ่านแนวหิน',
      confidence: 97.4,
      individualId: 'เสือดาวตัวที่ #SL-08 (ลวดลายจุดข้างลำตัวตรงกับฐานข้อมูลปีที่แล้ว)',
    },
    {
      id: 2,
      title: 'ภาพจากกล้อง Trap #105 (พายุหิมะพัดกิ่งไม้)',
      hasLeopard: false,
      detection: 'ไม่พบสัตว์ป่า (เป็นลมพัดกิ่งไม้และพายุหิมะ)',
      confidence: 99.1,
      individualId: 'กรองทิ้งอัตโนมัติ ช่วยลดภาระงานของนักวิจัย',
    },
    {
      id: 3,
      title: 'ภาพจากกล้อง Trap #106 (ยอดผาหิน)',
      hasLeopard: false,
      detection: 'พบแพะภูเขาหิมาลัย (ไม่ใช่เสือดาวหิมะ)',
      confidence: 94.8,
      individualId: 'คัดแยกเป็นสัตว์ชนิดอื่น (Prey Species)',
    },
  ];

  const current = cameraTraps[scanStep];

  const nextTrap = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanStep((prev) => (prev + 1) % cameraTraps.length);
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Sparkles className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 14: เสือดาวหิมะ & AI Camera Trap (AI for Conservation)
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          เรียนรู้การนำ AI มาช่วยนักอนุรักษ์สัตว์ป่าคัดกรองภาพกล้องดักถ่าย (Camera Trap) และจำแนกเสือดาวหิมะจากลวดลายจุดเฉพาะตัว
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[340px] relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>CAMERA TRAP MONITOR · HIMALAYA</span>
            <span className="font-mono">{current.title}</span>
          </div>

          <div className="my-8 text-center space-y-3">
            <div className="p-8 border-2 border-dashed border-slate-700 rounded-2xl bg-slate-800/50 relative">
              {isScanning && (
                <div className="absolute inset-0 bg-indigo-500/20 backdrop-blur-xs flex items-center justify-center">
                  <span className="text-xs font-mono text-indigo-300">กำลังวิเคราะห์ภาพ...</span>
                </div>
              )}
              <div className="text-4xl mb-2">{current.hasLeopard ? '🐆' : scanStep === 1 ? '💨' : '🐐'}</div>
              <div className="text-sm font-semibold text-slate-200">{current.detection}</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div className="text-xs font-mono text-emerald-400 tabular-nums">
              AI Confidence: {current.confidence}%
            </div>
            <button
              onClick={nextTrap}
              disabled={isScanning}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition"
            >
              สแกนกล้องถัดไป →
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-3">
            <div className="text-xs font-bold text-indigo-900">ทำไมต้องใช้ AI อนุรักษ์เสือดาวหิมะ?</div>
            <p className="text-xs text-indigo-950 leading-relaxed">
              1. <strong>ภาพถ่ายมหาศาล:</strong> กล้องดักถ่ายได้ปีละนับแสนรูป AI ช่วยคัดกรองภาพว่างเปล่าทิ้งได้ในเวลาไม่กี่ชั่วโมง
            </p>
            <p className="text-xs text-indigo-950 leading-relaxed">
              2. <strong>ลวดลายจุดเหมือนลายนิ้วมือ:</strong> AI จดจำคู่จุดบนตัวเสือดาวแต่ละตัวเพื่อระบุตัวตนและนับประชากรได้แม่นยำ
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
            <div className="font-bold text-slate-900">ผลการระบุตัวตน (จากภาพปัจจุบัน):</div>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 font-mono text-[11px] text-slate-800">
              {current.individualId}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 7: สถานีแปลภาษา NLP & Text-to-Speech (กิจกรรมที่ 11)
// -------------------------------------------------------------
function LabLanguageTranslator() {
  const [inputText, setInputText] = useState('เรื่องนี้กล้วยๆ มากเลย');
  const [targetLang, setTargetLang] = useState<'English' | 'Japanese' | 'Chinese'>('English');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    literalTranslation: string;
    contextualTranslation: string;
    hasIdiomOrNuance: boolean;
    explanation: string;
    culturalTip: string;
  } | null>(null);

  const presets = [
    'สวัสดีครับ ยินดีต้อนรับสู่ประเทศไทย',
    'เรื่องนี้กล้วยๆ มากเลย',
    'คนนี้ใจดำไม่ยอมแบ่งปันเพื่อน',
    'ขอทางหน่อยครับ ห้องน้ำอยู่ที่ไหน',
  ];

  const handleTranslate = async (textToTranslate = inputText) => {
    if (!textToTranslate.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/translate-idiom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToTranslate, targetLanguage: targetLang }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'ไม่สามารถแปลภาษาได้');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = targetLang === 'English' ? 'en-US' : targetLang === 'Japanese' ? 'ja-JP' : 'zh-CN';
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Languages className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 11: สถานีแปลภาษา NLP & Text-to-Speech
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          เปรียบเทียบ <strong>การแปลตรงตัวแบบเก่า</strong> กับ <strong>การแปลตามบริบท (Contextual NLP)</strong> พร้อมฝึกออกเสียงจริง
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">ข้อความหรือสำนวนภาษาไทยที่ต้องการทดสอบ</label>
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as typeof targetLang)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
            >
              <option value="English">แปลเป็นภาษาอังกฤษ (English)</option>
              <option value="Japanese">แปลเป็นภาษาญี่ปุ่น (Japanese)</option>
              <option value="Chinese">แปลเป็นภาษาจีน (Chinese)</option>
            </select>

            <button
              onClick={() => handleTranslate()}
              disabled={loading || !inputText.trim()}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> กำลังแปลและวิเคราะห์บริบท...
                </>
              ) : (
                <>
                  <Languages className="w-4 h-4" /> เปรียบเทียบคำแปลด้วย AI
                </>
              )}
            </button>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">ตัวอย่างทดสอบจากใบกิจกรรม 11.1</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInputText(p);
                    handleTranslate(p);
                  }}
                  className="p-2.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200 rounded-xl text-left text-xs text-slate-700 transition"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {result ? (
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-xl border border-rose-200 space-y-1">
                <div className="text-[11px] font-bold text-rose-700">1. การแปลตรงตัวทีละคำ (แบบ AI ยุคแรก)</div>
                <div className="text-sm font-medium text-slate-800">{result.literalTranslation}</div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold text-emerald-800">2. การแปลตามบริบท (Contextual NLP)</div>
                  <button
                    onClick={() => handleSpeak(result.contextualTranslation)}
                    className="px-2.5 py-1 bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> ฟังเสียงอ่าน (TTS)
                  </button>
                </div>
                <div className="text-base font-bold text-emerald-950">{result.contextualTranslation}</div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <div>
                  <strong>อธิบายความแตกต่าง:</strong> {result.explanation}
                </div>
                <div className="text-indigo-800">
                  <strong>เกร็ดภาษาและวัฒนธรรม:</strong> {result.culturalTip}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              เลือกประโยคตัวอย่างหรือพิมพ์ข้อความแล้วกด &ldquo;เปรียบเทียบคำแปลด้วย AI&rdquo; เพื่อดูการทำงานของ NLP และฟังเสียง Text-to-Speech
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 8: ตรวจจับใบหน้าผ่านกล้อง & Face Sensing (กิจกรรมที่ 13)
// -------------------------------------------------------------
function LabFaceDetection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'glasses' | 'hat' | 'cat'>('glasses');
  const [facePos, setFacePos] = useState({ x: 50, y: 46 });

  useEffect(() => {
    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const toggleCamera = async () => {
    if (cameraActive) {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((t) => t.stop());
        videoRef.current.srcObject = null;
      }
      setCameraActive(false);
      return;
    }

    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch {
      setCameraError('ไม่สามารถเปิดกล้องเว็บแคมได้ (อุปกรณ์ไม่มีกล้องหรือไม่ได้รับอนุญาต) สามารถเลื่อนตำแหน่งจำลองด้านล่างแทนได้ครับ');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Camera className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 13: นักพัฒนาตัวจิ๋ว — Face Detection & Filter Overlay
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          ทดลองหลักการจับพิกัดใบหน้า (x, y) เหมือนในบล็อก Scratch Video/Face Sensing เพื่อวางสไปรต์แว่นตาหรือหมวกบนตำแหน่งใบหน้า
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="relative w-full h-80 bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center">
            <video
              ref={videoRef}
              muted
              playsInline
              className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
            />

            {!cameraActive && (
              <div className="text-center text-slate-400 space-y-2 p-6">
                <div className="text-6xl select-none">🧑</div>
                <div className="text-xs">โหมดเวทีจำลอง Scratch (เลื่อนพิกัด x, y ทางด้านขวา หรือเปิดกล้องจริง)</div>
              </div>
            )}

            {/* Face Bounding Box & Sprite Overlay */}
            <div
              className="absolute pointer-events-none transition-all duration-150 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${facePos.x}%`, top: `${facePos.y}%` }}
            >
              <div className="w-36 h-40 border-2 border-emerald-400 rounded-2xl relative flex items-center justify-center">
                <span className="absolute -top-6 left-0 bg-emerald-500 text-slate-950 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                  Face Detected ({Math.round(facePos.x)}, {Math.round(facePos.y)})
                </span>
                <div className="text-5xl select-none -mt-4">
                  {filterType === 'glasses' ? '🕶️' : filterType === 'hat' ? '🎓' : '🐱'}
                </div>
              </div>
            </div>
          </div>

          {cameraError && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
              {cameraError}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
            <button
              onClick={toggleCamera}
              className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                cameraActive
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{cameraActive ? 'ปิดกล้องเว็บแคม' : 'เปิดกล้องเว็บแคมจริง'}</span>
            </button>

            <div>
              <div className="text-xs font-bold text-slate-700 mb-2">เลือกพร็อพสไปรต์ (Sprite Filter)</div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {[
                  { id: 'glasses', label: '🕶️ แว่นตา' },
                  { id: 'hat', label: '🎓 หมวก' },
                  { id: 'cat', label: '🐱 หูแมว' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilterType(f.id as typeof filterType)}
                    className={`py-2 rounded-xl border font-semibold transition ${
                      filterType === f.id
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-200">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>พิกัดแกน X (set x to face x)</span>
                  <span className="font-mono tabular-nums">{facePos.x}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={80}
                  value={facePos.x}
                  onChange={(e) => setFacePos((p) => ({ ...p, x: Number(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>พิกัดแกน Y (set y to face y)</span>
                  <span className="font-mono tabular-nums">{facePos.y}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={75}
                  value={facePos.y}
                  onChange={(e) => setFacePos((p) => ({ ...p, y: Number(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
            <strong>ข้อควรจำ สสวท.:</strong> การวางแว่นตาบนหน้าใช้ <strong>Face Detection</strong> (หาพิกัด x, y ของใบหน้า) โดยไม่จำเป็นต้องรู้ว่าคนหน้ากล้องชื่ออะไร (ต่างจาก Facial Recognition)
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LAB 9: ระบบแนะนำของขวัญ (กิจกรรมที่ 15)
// -------------------------------------------------------------
function LabRecommenderSystem() {
  const [weights, setWeights] = useState({ reading: 80, sports: 30, artTech: 60 });

  const gifts = [
    { id: 1, name: 'ชุดนิยายสืบสวน + ไฟฉายอ่านหนังสือ', tags: { reading: 95, sports: 10, artTech: 30 } },
    { id: 2, name: 'ลูกบาสเกตบอล + กระบอกน้ำเก็บความเย็น', tags: { reading: 10, sports: 95, artTech: 15 } },
    { id: 3, name: 'ชุดตัวต่อหุ่นยนต์เขียนโค้ดเบื้องต้น', tags: { reading: 45, sports: 20, artTech: 95 } },
    { id: 4, name: 'ชุดสีน้ำพร้อมสมุดสเก็ตช์ภาพ', tags: { reading: 30, sports: 15, artTech: 90 } },
    { id: 5, name: 'สารานุกรมกีฬาและสถิติโลก', tags: { reading: 75, sports: 85, artTech: 20 } },
    { id: 6, name: 'หนังสือการ์ตูนวิทยาศาสตร์ AI สำหรับเด็ก', tags: { reading: 85, sports: 15, artTech: 80 } },
  ];

  const scoredGifts = gifts
    .map((g) => {
      const dot =
        weights.reading * g.tags.reading +
        weights.sports * g.tags.sports +
        weights.artTech * g.tags.artTech;
      const normUser = Math.sqrt(
        weights.reading ** 2 + weights.sports ** 2 + weights.artTech ** 2
      );
      const normItem = Math.sqrt(
        g.tags.reading ** 2 + g.tags.sports ** 2 + g.tags.artTech ** 2
      );
      const similarity = normUser && normItem ? Math.round((dot / (normUser * normItem)) * 100) : 0;
      return { ...g, similarity };
    })
    .sort((a, b) => b.similarity - a.similarity);

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Gift className="text-indigo-600 w-6 h-6" />
          กิจกรรมที่ 15: จัดของให้ตรงใจ — ระบบแนะนำ (Recommendation System)
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          ปรับระดับความสนใจของผู้ใช้ (User Profile) แล้วสังเกตการคำนวณความคล้ายคลึง (Similarity Score) เพื่อจัดอันดับของขวัญที่ตรงใจที่สุด
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
          <div className="text-xs font-bold text-slate-700">1. เลือกโปรไฟล์ตัวอย่าง หรือปรับความสนใจเอง</div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <button
              onClick={() => setWeights({ reading: 95, sports: 15, artTech: 35 })}
              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 rounded-xl font-medium"
            >
              นักอ่าน
            </button>
            <button
              onClick={() => setWeights({ reading: 20, sports: 95, artTech: 20 })}
              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 rounded-xl font-medium"
            >
              นักกีฬา
            </button>
            <button
              onClick={() => setWeights({ reading: 40, sports: 15, artTech: 95 })}
              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 rounded-xl font-medium"
            >
              นักประดิษฐ์
            </button>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>ความสนใจด้านการอ่าน / สืบสวน</span>
                <span className="font-mono tabular-nums">{weights.reading}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.reading}
                onChange={(e) => setWeights((w) => ({ ...w, reading: Number(e.target.value) }))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>ความสนใจด้านกีฬา / กลางแจ้ง</span>
                <span className="font-mono tabular-nums">{weights.sports}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.sports}
                onChange={(e) => setWeights((w) => ({ ...w, sports: Number(e.target.value) }))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>ความสนใจด้านศิลปะ / เทคโนโลยี</span>
                <span className="font-mono tabular-nums">{weights.artTech}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.artTech}
                onChange={(e) => setWeights((w) => ({ ...w, artTech: Number(e.target.value) }))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-bold text-slate-700">2. อันดับของขวัญที่ระบบ AI แนะนำ (เรียงตามความเข้ากัน)</div>
          {scoredGifts.map((gift, index) => (
            <div
              key={gift.id}
              className={`p-4 rounded-xl border space-y-2 ${
                index === 0 ? 'bg-indigo-50/70 border-indigo-300' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-bold text-slate-900">
                  อันดับ {index + 1}: {gift.name}
                </span>
                <span className="font-mono font-bold text-indigo-700 tabular-nums shrink-0">
                  ความตรงใจ {gift.similarity}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    index === 0 ? 'bg-indigo-600' : 'bg-slate-400'
                  }`}
                  style={{ width: `${gift.similarity}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
