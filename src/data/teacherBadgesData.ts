export type BadgeTier = 'foundation' | 'reasoning' | 'applied';

export type BadgeTheme = 'indigo' | 'emerald' | 'amber' | 'sky' | 'violet' | 'rose';

export type BadgeIconKey =
  | 'cpu'
  | 'cog'
  | 'grid'
  | 'leaf'
  | 'shapes'
  | 'scale'
  | 'gitfork'
  | 'eye'
  | 'shield'
  | 'footprints'
  | 'languages'
  | 'pen'
  | 'camera'
  | 'paw'
  | 'gift';

export interface ActivityMilestoneBadge {
  activityId: number;
  badgeCode: string;
  title: string;
  englishTitle: string;
  tier: BadgeTier;
  tierLabel: string;
  theme: BadgeTheme;
  iconKey: BadgeIconKey;
  milestoneSummary: string;
}

export const ACTIVITY_MILESTONE_BADGES: ActivityMilestoneBadge[] = [
  {
    activityId: 1,
    badgeCode: 'AI-01',
    title: 'นักสำรวจ AI รอบตัว',
    englishTitle: 'Everyday AI Explorer',
    tier: 'foundation',
    tierLabel: 'รากฐาน AI (บทที่ 1–5)',
    theme: 'indigo',
    iconKey: 'cpu',
    milestoneSummary: 'พานักเรียนจำแนกเทคโนโลยี AI ในชีวิตประจำวันตามหลักการรับรู้-ตัดสินใจ-โต้ตอบ',
  },
  {
    activityId: 2,
    badgeCode: 'AI-02',
    title: 'สถาปนิกกลไก AI',
    englishTitle: 'AI Workflow Architect',
    tier: 'foundation',
    tierLabel: 'รากฐาน AI (บทที่ 1–5)',
    theme: 'sky',
    iconKey: 'cog',
    milestoneSummary: 'ถ่ายทอดวงจรการทำงานของ AI และเชื่อมโยงการสร้างหุ่นยนต์อัจฉริยะเบื้องต้น',
  },
  {
    activityId: 3,
    badgeCode: 'AI-03',
    title: 'ผู้ถอดรหัสพิกเซล',
    englishTitle: 'Digital Pixel Decoder',
    tier: 'foundation',
    tierLabel: 'รากฐาน AI (บทที่ 1–5)',
    theme: 'violet',
    iconKey: 'grid',
    milestoneSummary: 'สอนแนวคิดข้อมูลดิจิทัลและการแทนภาพด้วยพิกเซลจนนักเรียนถอดรหัสภาพได้',
  },
  {
    activityId: 4,
    badgeCode: 'AI-04',
    title: 'ผู้สร้างโมเดลรุ่นเยาว์ I',
    englishTitle: 'AI Creator Mentor I',
    tier: 'foundation',
    tierLabel: 'รากฐาน AI (บทที่ 1–5)',
    theme: 'emerald',
    iconKey: 'leaf',
    milestoneSummary: 'นำปฏิบัติการฝึกสอนโมเดล AI แรกและเชื่อมโยงจิตสำนึกด้านคาร์บอนฟุตพริ้นท์',
  },
  {
    activityId: 5,
    badgeCode: 'AI-05',
    title: 'ผู้เชี่ยวชาญการจำแนกข้อมูล',
    englishTitle: 'Feature Sorting Guide',
    tier: 'foundation',
    tierLabel: 'รากฐาน AI (บทที่ 1–5)',
    theme: 'amber',
    iconKey: 'shapes',
    milestoneSummary: 'ฝึกทักษะการสกัดคุณลักษณะและจัดกลุ่มข้อมูลด้วยแนวคิดของปัญญาประดิษฐ์',
  },
  {
    activityId: 6,
    badgeCode: 'AI-06',
    title: 'นักวางเกณฑ์ตรรกะ',
    englishTitle: 'Decision Rule Strategist',
    tier: 'reasoning',
    tierLabel: 'ตรรกะและโมเดล (บทที่ 6–10)',
    theme: 'indigo',
    iconKey: 'scale',
    milestoneSummary: 'จัดกิจกรรมตั้งคำถามคัดแยกเพื่อสร้างเกณฑ์การตัดสินใจที่เป็นระบบ',
  },
  {
    activityId: 7,
    badgeCode: 'AI-07',
    title: 'สถาปนิกต้นไม้ตัดสินใจ',
    englishTitle: 'Decision Tree Master',
    tier: 'reasoning',
    tierLabel: 'ตรรกะและโมเดล (บทที่ 6–10)',
    theme: 'emerald',
    iconKey: 'gitfork',
    milestoneSummary: 'นำนักเรียนสร้างและทดสอบผังต้นไม้ตัดสินใจจำแนกเครื่องดนตรีไทยครบขั้นตอน',
  },
  {
    activityId: 8,
    badgeCode: 'AI-08',
    title: 'ผู้ฝึกสอน AI มองเห็น',
    englishTitle: 'Image Vision Coach',
    tier: 'reasoning',
    tierLabel: 'ตรรกะและโมเดล (บทที่ 6–10)',
    theme: 'sky',
    iconKey: 'eye',
    milestoneSummary: 'สอนกระบวนการจำแนกและทำนายภาพพร้อมวิเคราะห์ความแม่นยำของข้อมูลฝึกสอน',
  },
  {
    activityId: 9,
    badgeCode: 'AI-09',
    title: 'ผู้พิทักษ์จริยธรรม AI',
    englishTitle: 'AI Ethics Guardian',
    tier: 'reasoning',
    tierLabel: 'ตรรกะและโมเดล (บทที่ 6–10)',
    theme: 'rose',
    iconKey: 'shield',
    milestoneSummary: 'ปลูกฝังการใช้ AI อย่างรู้เท่าทัน เป็นธรรม และรับผิดชอบต่อสังคม',
  },
  {
    activityId: 10,
    badgeCode: 'AI-10',
    title: 'ผู้สร้างโมเดลรุ่นเยาว์ II',
    englishTitle: 'AI Creator Mentor II',
    tier: 'reasoning',
    tierLabel: 'ตรรกะและโมเดล (บทที่ 6–10)',
    theme: 'amber',
    iconKey: 'footprints',
    milestoneSummary: 'คุมโครงงานสร้างโมเดล Dino Footprint และเชื่อมต่อการทำงานร่วมกับ Scratch',
  },
  {
    activityId: 11,
    badgeCode: 'AI-11',
    title: 'ทูตภาษาอัจฉริยะ',
    englishTitle: 'AI Translation Mentor',
    tier: 'applied',
    tierLabel: 'ประยุกต์สร้างสรรค์ (บทที่ 11–15)',
    theme: 'sky',
    iconKey: 'languages',
    milestoneSummary: 'พานักเรียนพัฒนาสถานีแปลภาษาใน Scratch และตรวจสอบบริบทสำนวนภาษา',
  },
  {
    activityId: 12,
    badgeCode: 'AI-12',
    title: 'นักออกแบบ Prompt มือโปร',
    englishTitle: 'Prompt Design Coach',
    tier: 'applied',
    tierLabel: 'ประยุกต์สร้างสรรค์ (บทที่ 11–15)',
    theme: 'violet',
    iconKey: 'pen',
    milestoneSummary: 'ฝึกทักษะการเขียนคำสั่ง Prompt ที่ชัดเจน ปลอดภัย และสร้างสรรค์',
  },
  {
    activityId: 13,
    badgeCode: 'AI-13',
    title: 'โค้ชนักพัฒนาตัวจิ๋ว',
    englishTitle: 'Junior AI Developer Coach',
    tier: 'applied',
    tierLabel: 'ประยุกต์สร้างสรรค์ (บทที่ 11–15)',
    theme: 'indigo',
    iconKey: 'camera',
    milestoneSummary: 'นำนักเรียนสร้างชิ้นงานตรวจจับท่าทางและใบหน้าด้วยโมดูล AI ใน Scratch',
  },
  {
    activityId: 14,
    badgeCode: 'AI-14',
    title: 'ผู้พิทักษ์เสือดาวหิมะ',
    englishTitle: 'Wildlife AI Conservationist',
    tier: 'applied',
    tierLabel: 'ประยุกต์สร้างสรรค์ (บทที่ 11–15)',
    theme: 'emerald',
    iconKey: 'paw',
    milestoneSummary: 'เชื่อมโยงการใช้ AI คัดกรองภาพสัตว์ป่าเพื่อการอนุรักษ์สิ่งแวดล้อมจริง',
  },
  {
    activityId: 15,
    badgeCode: 'AI-15',
    title: 'วิศวกรระบบแนะนำ',
    englishTitle: 'Recommender System Guide',
    tier: 'applied',
    tierLabel: 'ประยุกต์สร้างสรรค์ (บทที่ 11–15)',
    theme: 'amber',
    iconKey: 'gift',
    milestoneSummary: 'ปิดหลักสูตร 40 ชั่วโมงด้วยการออกแบบระบบแนะนำที่ตอบโจทย์ผู้ใช้และสรุปองค์ความรู้',
  },
];

export interface TeacherRankInfo {
  title: string;
  englishTitle: string;
  minCompleted: number;
  nextThreshold: number | null;
}

export const TEACHER_RANKS: TeacherRankInfo[] = [
  {
    title: 'ครูผู้เตรียมความพร้อม AI',
    englishTitle: 'AI Ready Educator',
    minCompleted: 0,
    nextThreshold: 1,
  },
  {
    title: 'ครูนักสำรวจห้องเรียน AI',
    englishTitle: 'AI Classroom Explorer',
    minCompleted: 1,
    nextThreshold: 5,
  },
  {
    title: 'ครูนักปฏิบัติการสอน AI',
    englishTitle: 'AI Teaching Practitioner',
    minCompleted: 5,
    nextThreshold: 10,
  },
  {
    title: 'ครูผู้เชี่ยวชาญการสอน AI',
    englishTitle: 'AI Curriculum Specialist',
    minCompleted: 10,
    nextThreshold: 15,
  },
  {
    title: 'ครูต้นแบบหลักสูตร AI ป.4–6',
    englishTitle: 'IPST AI Master Educator',
    minCompleted: 15,
    nextThreshold: null,
  },
];

export function getTeacherRank(completedCount: number): TeacherRankInfo {
  let matched = TEACHER_RANKS[0];
  for (const rank of TEACHER_RANKS) {
    if (completedCount >= rank.minCompleted) {
      matched = rank;
    }
  }
  return matched;
}
