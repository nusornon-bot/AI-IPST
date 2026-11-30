export type ThemeId =
  | 'cyber-indigo'
  | 'classic-rose-navy'
  | 'ocean-sky'
  | 'coffee-mocha'
  | 'royal-purple'
  | 'sunshine-amber'
  | 'crimson-heritage'
  | 'teal-mint'
  | 'golden-elegance'
  | 'sunset-coral';

export interface ThemeScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
  gradientEnd: string;
}

export interface AppTheme {
  id: ThemeId;
  name: string;
  englishName: string;
  subtitle: string;
  categoryLabel: string;
  description: string;
  swatches: [string, string, string];
  tokens: ThemeScale;
}

export const DEFAULT_THEME_ID: ThemeId = 'cyber-indigo';

export const APP_THEMES: AppTheme[] = [
  {
    id: 'cyber-indigo',
    name: 'น้ำเงินครามเทคโนโลยี',
    englishName: 'Cyber Indigo',
    subtitle: 'ดิจิทัล สมัยใหม่ อนาคตไกล มั่นคง',
    categoryLabel: 'ค่าเริ่มต้น',
    description:
      'โทนสีน้ำเงินครามมาตรฐานของคู่มือครู AI สสวท. อ่านง่าย สบายตา สื่อถึงเทคโนโลยีและนวัตกรรมการเรียนรู้',
    swatches: ['#1e1b4b', '#4f46e5', '#e0e7ff'],
    tokens: {
      50: '#eef2ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#6366f1',
      600: '#4f46e5',
      700: '#4338ca',
      800: '#3730a3',
      900: '#312e81',
      950: '#1e1b4b',
      gradientEnd: '#1e3a8a',
    },
  },
  {
    id: 'classic-rose-navy',
    name: 'ชมพู - กรมท่า',
    englishName: 'Classic Rose & Navy',
    subtitle: 'อ่อนโยน สุภาพ โดดเด่นเป็นเอกลักษณ์',
    categoryLabel: 'คลาสสิกโรงเรียน',
    description:
      'โทนสีชมพูกลีบกุหลาบตัดกับกรมท่าเข้ม ให้ความรู้สึกอ่อนโยน บริสุทธิ์ หนักแน่น และเป็นมิตรต่อผู้เรียนระดับประถม',
    swatches: ['#0f172a', '#db2777', '#fce7f3'],
    tokens: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#be185d',
      700: '#9d174d',
      800: '#1e293b',
      900: '#172554',
      950: '#0f172a',
      gradientEnd: '#831843',
    },
  },
  {
    id: 'ocean-sky',
    name: 'ฟ้า - น้ำเงินวิชาการ',
    englishName: 'Ocean Sky',
    subtitle: 'สดใส สง่างาม เชื่อมั่นศรัทธา',
    categoryLabel: 'ยอดนิยม',
    description:
      'โทนสีฟ้าครามสดใส สื่อถึงความกว้างใหญ่ของปัญญา ความคิดริเริ่ม และบรรยากาศห้องเรียนที่ปลอดโปร่ง',
    swatches: ['#0c2d48', '#0284c7', '#e0f2fe'],
    tokens: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0369a1',
      700: '#075985',
      800: '#0c4a6e',
      900: '#082f49',
      950: '#061f33',
      gradientEnd: '#0c4a6e',
    },
  },
  {
    id: 'coffee-mocha',
    name: 'น้ำตาลกาแฟอบอุ่น',
    englishName: 'Coffee Mocha & Latte',
    subtitle: 'อบอุ่น สุขุม นุ่มนวล เรียบหรู',
    categoryLabel: 'โทนสีอบอุ่น',
    description:
      'โทนสีมอคค่าเข้มข้นและครีมลาเต้นุ่มละมุน ให้ความรู้สึกอบอุ่น สุขุม เป็นกันเอง และลดความล้าสายตาขณะเตรียมสอน',
    swatches: ['#291711', '#7c3f1d', '#f5ebe0'],
    tokens: {
      50: '#faf5f0',
      100: '#f3e7db',
      200: '#e4cbb5',
      300: '#cfa686',
      400: '#b37d56',
      500: '#965d38',
      600: '#7c3f1d',
      700: '#643116',
      800: '#4a2411',
      900: '#371b0e',
      950: '#241209',
      gradientEnd: '#4a2411',
    },
  },
  {
    id: 'royal-purple',
    name: 'ม่วงราชพฤกษ์',
    englishName: 'Royal Purple',
    subtitle: 'สง่างาม ประณีต สร้างสรรค์',
    categoryLabel: 'สง่างาม',
    description:
      'โทนสีม่วงเข้มขรึมผสมม่วงไวโอเล็ต สื่อถึงความคิดสร้างสรรค์ ศิลปศาสตร์ จินตนาการ และความภูมิฐานทางวิชาการ',
    swatches: ['#1e1438', '#7c3aed', '#f3e8ff'],
    tokens: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#9333ea',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#4c1d95',
      900: '#3b0764',
      950: '#1e1438',
      gradientEnd: '#3b0764',
    },
  },
  {
    id: 'sunshine-amber',
    name: 'ส้มแสดสุริยะ',
    englishName: 'Sunshine Amber',
    subtitle: 'อบอุ่น มีพลัง จินตนาการก้าวหน้า',
    categoryLabel: 'พลังสร้างสรรค์',
    description:
      'โทนสีส้มแสดอบอุ่นคู่กรมท่าเข้ม สื่อถึงแสงสว่างแห่งปัญญา พลังงาน ความกระตือรือร้น และการเรียนรู้เชิงรุก',
    swatches: ['#0f172a', '#ea580c', '#ffedd5'],
    tokens: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',
      600: '#c2410c',
      700: '#9a3412',
      800: '#1e293b',
      900: '#431407',
      950: '#0f172a',
      gradientEnd: '#7c2d12',
    },
  },
  {
    id: 'crimson-heritage',
    name: 'แดงเลือดหมูทรงคุณค่า',
    englishName: 'Crimson Heritage',
    subtitle: 'เข้มข้น ทรงปัญญา เกียรติยศ',
    categoryLabel: 'คลาสสิกอนุรักษ์',
    description:
      'โทนสีแดงเลือดหมูเข้มข้น สื่อถึงประวัติศาสตร์อันยาวนาน ความมุ่งมั่น อดทน และความเป็นสถาบันการศึกษา',
    swatches: ['#2b0a0a', '#b91c1c', '#fee2e2'],
    tokens: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#dc2626',
      600: '#b91c1c',
      700: '#991b1b',
      800: '#7f1d1d',
      900: '#450a0a',
      950: '#2b0a0a',
      gradientEnd: '#7f1d1d',
    },
  },
  {
    id: 'teal-mint',
    name: 'เขียวน้ำทะเลมินต์',
    englishName: 'Teal Ocean & Mint',
    subtitle: 'สดชื่น ทันสมัย ผ่อนคลาย สบายตา',
    categoryLabel: 'สดชื่นสบายตา',
    description:
      'โทนสีเขียวน้ำทะเลผสมมินต์อ่อน สื่อถึงความสดชื่น ทันสมัย ความคิดริเริ่มสร้างสรรค์ และความสบายตาในการใช้งานต่อเนื่อง',
    swatches: ['#042f2e', '#0d9488', '#ccfbf1'],
    tokens: {
      50: '#f0fdfa',
      100: '#ccfbf1',
      200: '#99f6e4',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#14b8a6',
      600: '#0f766e',
      700: '#115e59',
      800: '#134e4a',
      900: '#0a3a38',
      950: '#042f2e',
      gradientEnd: '#134e4a',
    },
  },
  {
    id: 'golden-elegance',
    name: 'ทองคำประกายเกียรติยศ',
    englishName: 'Golden Elegance',
    subtitle: 'หรูหรา ภูมิฐาน ทรงคุณค่า ปัญญาเลิศ',
    categoryLabel: 'หรูหราพรีเมียม',
    description:
      'โทนสีทองอำพันและน้ำผึ้งอบอุ่นคู่สีน้ำตาลเข้ม สื่อถึงความสำเร็จ รางวัลเกียรติยศ และความเป็นเลิศทางวิชาการ',
    swatches: ['#3b2307', '#b45309', '#fef3c7'],
    tokens: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#d97706',
      600: '#b45309',
      700: '#92400e',
      800: '#78350f',
      900: '#451a03',
      950: '#2d1203',
      gradientEnd: '#78350f',
    },
  },
  {
    id: 'sunset-coral',
    name: 'ส้มคอรัลพาสเทล',
    englishName: 'Sunset Coral & Peach',
    subtitle: 'มีชีวิตชีวา อบอุ่น สนุกสนาน เบิกบานใจ',
    categoryLabel: 'สดใสร่าเริง',
    description:
      'โทนสีคอรัลสดใสและพีชอ่อนละมุน สร้างบรรยากาศการสอนที่สนุกสนาน เป็นมิตร และกระตุ้นความสนใจของเด็กประถม',
    swatches: ['#3f101a', '#e11d48', '#ffe4e6'],
    tokens: {
      50: '#fff1f2',
      100: '#ffe4e6',
      200: '#fecdd3',
      300: '#fda4af',
      400: '#fb7185',
      500: '#f43f5e',
      600: '#e11d48',
      700: '#be123c',
      800: '#881337',
      900: '#4c0519',
      950: '#350614',
      gradientEnd: '#881337',
    },
  },
];

export function getAppThemeById(id: string | undefined): AppTheme {
  return APP_THEMES.find((t) => t.id === id) || APP_THEMES[0];
}

export function applyAppTheme(themeId: ThemeId): AppTheme {
  const theme = getAppThemeById(themeId);
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    const { tokens } = theme;
    const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
    for (const shade of shades) {
      root.style.setProperty(`--color-indigo-${shade}`, tokens[shade]);
    }
    root.style.setProperty('--color-blue-900', tokens.gradientEnd);
    root.setAttribute('data-app-theme', theme.id);
  }
  return theme;
}
