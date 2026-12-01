export type PictoBloxCategory =
  | 'all'
  | 'ml'
  | 'face'
  | 'nlp'
  | 'vision'
  | 'logic';

export interface PictoBloxBlockStep {
  category: 'events' | 'control' | 'ai' | 'looks' | 'sound' | 'sensing';
  text: string;
  indent?: number;
}

export interface PictoBloxProject {
  id: string;
  activityIds: number[];
  activityLabel: string;
  title: string;
  englishTitle: string;
  category: Exclude<PictoBloxCategory, 'all'>;
  categoryLabel: string;
  extensions: string[];
  difficulty: 'เริ่มต้น' | 'ปานกลาง' | 'ท้าทาย';
  durationMinutes: number;
  requiresCamera: boolean;
  requiresMic: boolean;
  summary: string;
  learningConnection: string;
  setupSteps: string[];
  blockRecipe: PictoBloxBlockStep[];
  classroomTip: string;
  labId?: number;
}

export const PICTOBLOX_LINKS = {
  webEditor: 'https://pictoblox.ai/',
  downloadPage: 'https://thestempedia.com/product/pictoblox/',
};

export const PICTOBLOX_CATEGORY_FILTERS: {
  id: PictoBloxCategory;
  label: string;
}[] = [
  { id: 'all', label: 'ทั้งหมด (10 กิจกรรม)' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'face', label: 'Face Detection' },
  { id: 'nlp', label: 'NLP & เสียงพูด' },
  { id: 'vision', label: 'Object Detection' },
  { id: 'logic', label: 'Block Logic' },
];

export const PICTOBLOX_PROJECTS: PictoBloxProject[] = [
  {
    id: 'pb-act-2-voice-robot',
    activityIds: [1, 2],
    activityLabel: 'กิจกรรมที่ 1–2',
    title: 'หุ่นยนต์ Tobi รับคำสั่งเสียงและโต้ตอบ',
    englishTitle: 'Voice-Controlled AI Robot',
    category: 'nlp',
    categoryLabel: 'NLP & เสียงพูด',
    extensions: ['Speech Recognition', 'Text to Speech'],
    difficulty: 'เริ่มต้น',
    durationMinutes: 30,
    requiresCamera: false,
    requiresMic: true,
    summary:
      'ให้นักเรียนจำลองกระบวนการทำงานของ AI ทั้ง 3 ขั้นตอน (รับเสียงผ่านไมโครโฟน → ประมวลผลคำสั่ง → พูดและเคลื่อนไหวโต้ตอบ) ผ่านตัวละคร Tobi บน PictoBlox',
    learningConnection:
      'เชื่อมโยงใบกิจกรรม 2.2 สร้างสรรค์ AI Robot ให้เห็นภาพจริงว่าเซนเซอร์ไมโครโฟนทำหน้าที่แทนหู และบล็อก AI ทำหน้าที่แทนสมองในการแปลคำสั่งเสียง',
    setupSteps: [
      'เปิด PictoBlox บนเว็บแล้วเลือกโหมด Block Coding',
      'กดปุ่ม Add Extension มุมล่างซ้าย แล้วเพิ่ม Speech Recognition และ Text to Speech',
      'อนุญาตให้เบราว์เซอร์ใช้งานไมโครโฟน แล้วต่อชุดบล็อกตามสูตรด้านล่าง',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'recognise speech for (4) s in (Thai)' },
      { category: 'control', text: 'if <(speech recognition result) contains [เดิน] ?> then' },
      { category: 'looks', text: 'move (50) steps', indent: 1 },
      { category: 'sound', text: 'speak [รับทราบครับ กำลังเดินไปข้างหน้า]', indent: 1 },
      { category: 'control', text: 'else' },
      { category: 'sound', text: 'speak [ลองสั่งคำว่า เดิน หรือ สวัสดี นะครับ]', indent: 1 },
    ],
    classroomTip:
      'หากห้องเรียนมีเสียงรบกวน ให้ทดสอบหน้าชั้นเรียนผ่านไมโครโฟนเครื่องครูแล้วสลับตัวแทนนักเรียนออกมาสั่งงานทีละกลุ่ม',
    labId: 1,
  },
  {
    id: 'pb-act-4-ml-sorting',
    activityIds: [4],
    activityLabel: 'กิจกรรมที่ 4',
    title: 'ฝึกโมเดล AI จำแนกขยะและวัตถุด้วย Machine Learning',
    englishTitle: 'Eco-Sorter Image Classifier',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    extensions: ['Machine Learning (Image Classifier)'],
    difficulty: 'ปานกลาง',
    durationMinutes: 45,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'ใช้ Machine Learning Environment ในตัว PictoBlox ถ่ายภาพตัวอย่างสิ่งของ 2–3 ประเภท (เช่น ขวดพลาสติก กระดาษ แก้ว) เทรนโมเดล และส่งออกเป็นบล็อกคำสั่งทันทีในโปรแกรมเดียว',
    learningConnection:
      'เสริมกิจกรรมที่ 4 สร้างสรรค์ปัญญาประดิษฐ์ ep.1 ช่วยให้นักเรียนเห็นผลของจำนวนภาพและความหลากหลายของมุมกล้องต่อความแม่นยำของโมเดล',
    setupSteps: [
      'คลิกเมนู File → Open ML Environment เลือกสร้างโปรเจกต์ Image Classifier',
      'สร้างคลาสข้อมูลอย่างน้อย 2 คลาส (เช่น ขยะรีไซเคิล / ขยะทั่วไป) เก็บภาพคลาสละ 20–30 ภาพ',
      'กด Train Model ทดสอบความแม่นยำ แล้วคลิก Export Model เพื่อนำบล็อกมาใช้งาน',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'control', text: 'forever' },
      { category: 'control', text: 'if <is identified class from (camera) = [ขยะรีไซเคิล] ?> then', indent: 1 },
      { category: 'looks', text: 'say [ทิ้งลงถังสีเหลือง (รีไซเคิล)]', indent: 2 },
      { category: 'control', text: 'else', indent: 1 },
      { category: 'looks', text: 'say [ตรวจสอบประเภทขยะอีกครั้ง]', indent: 2 },
    ],
    classroomTip:
      'ชวนนักเรียนทดลองนำวัตถุที่ไม่เคยเทรนมาส่องกล้อง เพื่ออภิปรายข้อจำกัดของ AI เมื่อเจอข้อมูลนอกชุดฝึกสอน',
    labId: 4,
  },
  {
    id: 'pb-act-5-emotion-detector',
    activityIds: [5],
    activityLabel: 'กิจกรรมที่ 5',
    title: 'ตัวละครทายอารมณ์จากสีหน้า (อารมณ์ไหน?)',
    englishTitle: 'Facial Emotion Classifier',
    category: 'face',
    categoryLabel: 'Face Detection',
    extensions: ['Face Detection'],
    difficulty: 'เริ่มต้น',
    durationMinutes: 35,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'ต่อยอดใบกิจกรรม 5.2 อารมณ์ไหน โดยให้ PictoBlox ตรวจจับตำแหน่งตา คิ้ว และปากบนใบหน้า เพื่อจำแนกอารมณ์ เช่น ดีใจ (happy), ประหลาดใจ (surprised) หรือเฉยๆ (neutral)',
    learningConnection:
      'ช่วยให้นักเรียนเข้าใจแนวคิด Feature Extraction (การสกัดคุณลักษณะ) ว่า AI ดูรูปทรงมุมปากและคิ้วเพื่อจำแนกอารมณ์เหมือนที่นักเรียนทำในใบงาน',
    setupSteps: [
      'กด Add Extension แล้วเลือก Face Detection (รอโหลดโมเดลสักครู่)',
      'วางบล็อกเปิดกล้องและเปิดกรอบตรวจจับ (show bounding box)',
      'ต่อเงื่อนไขตรวจสอบค่า get expression of face (1) เพื่อให้ตัวละครตอบสนองตามสีหน้า',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'ai', text: 'show bounding box' },
      { category: 'control', text: 'forever' },
      { category: 'ai', text: 'analyse image from (camera)', indent: 1 },
      { category: 'control', text: 'if <is expression of face (1) (happy) ?> then', indent: 1 },
      { category: 'looks', text: 'say [กำลังยิ้มสดใสเลย! (Happy)]', indent: 2 },
      { category: 'control', text: 'if <is expression of face (1) (surprised) ?> then', indent: 1 },
      { category: 'looks', text: 'say [ดูตกใจหรือประหลาดใจนะ! (Surprised)]', indent: 2 },
    ],
    classroomTip:
      'ให้นักเรียนลองเอามือปิดปากหรือปิดตาบางส่วน แล้วสังเกตว่า AI ยังทายอารมณ์ถูกหรือไม่ เพื่อเชื่อมโยงเรื่องคุณลักษณะสำคัญ',
  },
  {
    id: 'pb-act-6-7-decision-tree',
    activityIds: [6, 7],
    activityLabel: 'กิจกรรมที่ 6–7',
    title: 'เกมต้นไม้ตัดสินใจทายเครื่องดนตรีไทยพูดได้',
    englishTitle: 'Interactive Decision Tree Quiz',
    category: 'logic',
    categoryLabel: 'Block Logic',
    extensions: ['Text to Speech'],
    difficulty: 'เริ่มต้น',
    durationMinutes: 40,
    requiresCamera: false,
    requiresMic: false,
    summary:
      'แปลงผังต้นไม้ตัดสินใจจากกระดาษ (ใบกิจกรรม 6.1 และ 7.1–7.2) ให้กลายเป็นโปรแกรมถาม-ตอบแบบมีเสียงพูดด้วยโครงสร้างเงื่อนไข if-else ซ้อนกัน',
    learningConnection:
      'เชื่อมโยงหลักการสร้างเงื่อนไขคำถาม Yes/No จากบทที่ 6–7 สู่การเขียนโปรแกรมจริง โดยไม่จำเป็นต้องใช้กล้องหรือไมโครโฟน',
    setupSteps: [
      'เพิ่มส่วนเสริม Text to Speech เพื่อให้ตัวละครอ่านคำถามออกเสียง',
      'ใช้บล็อก ask (...) and wait ในหมวด Sensing ถามเกณฑ์แต่ละชั้นของต้นไม้ตัดสินใจ',
      'ซ้อนบล็อก if-else ตามกิ่งก้านในใบกิจกรรม 7.2 จนถึงคำตอบปลายใบ',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'sound', text: 'speak [มาทายเครื่องดนตรีไทยกันเถอะ]' },
      { category: 'sensing', text: 'ask [เล่นด้วยวิธีตีใช่ไหม? (ตอบ ใช่ / ไม่ใช่)] and wait' },
      { category: 'control', text: 'if <(answer) = [ใช่]> then' },
      { category: 'sensing', text: 'ask [ทำจากไม้ใช่ไหม? (ใช่ / ไม่ใช่)] and wait', indent: 1 },
      { category: 'control', text: 'if <(answer) = [ใช่]> then', indent: 1 },
      { category: 'looks', text: 'say [คำตอบคือ ระนาดเอก!]', indent: 2 },
      { category: 'control', text: 'else', indent: 1 },
      { category: 'looks', text: 'say [คำตอบคือ ฆ้องวงใหญ่!]', indent: 2 },
    ],
    classroomTip:
      'เหมาะมากสำหรับคาบเรียนที่คอมพิวเตอร์ไม่มีเว็บแคม นักเรียนสามารถนำต้นไม้ตัดสินใจที่ออกแบบเองมาสร้างเป็นเกมให้เพื่อนทายได้ทันที',
    labId: 3,
  },
  {
    id: 'pb-act-8-smart-zoo',
    activityIds: [8],
    activityLabel: 'กิจกรรมที่ 8',
    title: 'สวนสัตว์อัจฉริยะ: ตรวจจับวัตถุและค่าความมั่นใจ',
    englishTitle: 'Smart Zoo Object Detection',
    category: 'vision',
    categoryLabel: 'Object Detection',
    extensions: ['Object Detection'],
    difficulty: 'ปานกลาง',
    durationMinutes: 35,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'ใช้โมเดล Object Detection สำเร็จรูปใน PictoBlox ส่องบัตรภาพสัตว์หรือสิ่งของรอบตัว แล้วอ่านชื่อวัตถุพร้อมค่าความมั่นใจ (Confidence) ออกมาแสดงบนเวที',
    learningConnection:
      'เสริมกิจกรรมที่ 8 การจำแนกและการทำนายภาพ (ใบกิจกรรม 8.1 สวนสัตว์ของฉัน) ให้นักเรียนเห็นการทำงานจริงของโมเดลภาพและค่าความเชื่อมั่นของ AI',
    setupSteps: [
      'กด Add Extension แล้วเลือก Object Detection',
      'เตรียมบัตรภาพสัตว์ (เช่น นก แมว สุนัข ช้าง ม้าลาย) หรือภาพบนแท็บเล็ตสำหรับส่องหน้ากล้อง',
      'ใช้บล็อก get class of object (1) และ get confidence of object (1) แสดงผลบนหน้าจอ',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'ai', text: 'show bounding box' },
      { category: 'control', text: 'forever' },
      { category: 'ai', text: 'analyse image from (camera)', indent: 1 },
      { category: 'control', text: 'if <(get # of objects) > (0)> then', indent: 1 },
      {
        category: 'looks',
        text: 'say (join [พบ: ] (join (class of object 1) (join [ ความมั่นใจ ] (confidence of object 1))))',
        indent: 2,
      },
    ],
    classroomTip:
      'ชวนนักเรียนเปรียบเทียบค่าความมั่นใจเมื่อถือภาพนิ่งๆ กับเมื่อเอียงภาพหรือแสงน้อย เพื่อสรุปปัจจัยที่ทำให้ AI ทำนายแม่นยำขึ้น',
  },
  {
    id: 'pb-act-10-dino-footprint',
    activityIds: [10],
    activityLabel: 'กิจกรรมที่ 10',
    title: 'โครงงาน Dino Footprint ครบวงจรใน PictoBlox',
    englishTitle: 'Dino Footprint ML Project',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    extensions: ['Machine Learning (Image Classifier)', 'Text to Speech'],
    difficulty: 'ท้าทาย',
    durationMinutes: 60,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'เทรนโมเดลจำแนกรอยเท้าไดโนเสาร์กินเนื้อ (3 นิ้วแหลม) กับกินพืช (ทรงกลมมน) และพื้นหลังเปล่าใน ML Environment แล้วเขียนบล็อกให้ตัวละครบรรยายลักษณะไดโนเสาร์ได้ทันที',
    learningConnection:
      'ทดแทนหรือเสริมขั้นตอนการสลับไปมาระหว่าง Teachable Machine กับ Scratch ในกิจกรรมที่ 10 ให้จบครบในหน้าต่างเดียว ลดปัญหาลิงก์โมเดลหลุดในห้องเรียน',
    setupSteps: [
      'เปิด ML Environment → สร้างโปรเจกต์ Image Classifier 3 คลาส: กินเนื้อ, กินพืช, พื้นหลังเปล่า',
      'อัปโหลดหรือส่องบัตรภาพรอยเท้าไดโนเสาร์จากใบกิจกรรม 10.1 เพื่อเทรนโมเดล',
      'กด Export Model กลับสู่หน้าบล็อก แล้วเพิ่มเสียงบรรยายให้ข้อมูลไดโนเสาร์แต่ละสายพันธุ์',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'control', text: 'forever' },
      { category: 'control', text: 'if <is identified class from (camera) = [กินเนื้อ] ?> then', indent: 1 },
      { category: 'looks', text: 'say [พบรอยเท้าไดโนเสาร์กินเนื้อ (3 นิ้ว มีกรงเล็บแหลม)]', indent: 2 },
      { category: 'control', text: 'if <is identified class from (camera) = [กินพืช] ?> then', indent: 1 },
      { category: 'looks', text: 'say [พบรอยเท้าไดโนเสาร์กินพืช (ทรงกลม แบน มน)]', indent: 2 },
    ],
    classroomTip:
      'อย่าลืมสร้างคลาส "พื้นหลังเปล่า" (Empty/Background) ตามคู่มือครู สสวท. เพื่อป้องกันไม่ให้ AI เดาว่าเป็นรอยเท้าไดโนเสาร์ตลอดเวลา',
    labId: 4,
  },
  {
    id: 'pb-act-11-translation-station',
    activityIds: [11],
    activityLabel: 'กิจกรรมที่ 11',
    title: 'สถานีแปลภาษาอัจฉริยะพร้อมเสียงพูด',
    englishTitle: 'Multilingual AI Translator',
    category: 'nlp',
    categoryLabel: 'NLP & เสียงพูด',
    extensions: ['Translate', 'Text to Speech', 'Speech Recognition'],
    difficulty: 'เริ่มต้น',
    durationMinutes: 40,
    requiresCamera: false,
    requiresMic: true,
    summary:
      'สร้างสถานีแปลภาษาแบบโต้ตอบได้จริง นักเรียนพิมพ์หรือพูดประโยคภาษาไทย แล้วให้ PictoBlox แปลเป็นภาษาอังกฤษ ญี่ปุ่น หรือจีน พร้อมอ่านออกเสียงให้ฟัง',
    learningConnection:
      'สอดคล้องโดยตรงกับกิจกรรมที่ 11 สถานีแปลภาษา (ใบกิจกรรม 11.1) และช่วยให้เด็กทดลองสำนวนไทยเพื่อเปรียบเทียบความหมายกับผลลัพธ์จากเครื่องแปลภาษา',
    setupSteps: [
      'กด Add Extension แล้วเพิ่ม Translate และ Text to Speech (เพิ่ม Speech Recognition หากต้องการสั่งด้วยเสียง)',
      'สร้างตัวแปรชื่อ "คำแปล" เพื่อเก็บข้อความที่แปลแล้ว',
      'ต่อบล็อกรับข้อความ แปลเป็นภาษาเป้าหมาย แสดงคำแปลบนเวที และอ่านออกเสียง',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'sensing', text: 'ask [พิมพ์ประโยคภาษาไทยที่ต้องการแปล] and wait' },
      { category: 'ai', text: 'set [คำแปล] to (translate (answer) to (English))' },
      { category: 'looks', text: 'say (คำแปล) for (4) seconds' },
      { category: 'sound', text: 'set language to (English)' },
      { category: 'sound', text: 'speak (คำแปล)' },
    ],
    classroomTip:
      'ให้นักเรียนลองทดสอบสำนวนไทยอย่าง "เรื่องนี้กล้วยๆ" หรือ "คนนี้ใจดำ" เทียบกับผลในห้องทดลองสถานีแปลภาษาของแอปนี้ เพื่ออภิปรายความต่างของการแปลตรงตัวกับบริบท',
    labId: 7,
  },
  {
    id: 'pb-act-13-face-filter',
    activityIds: [13],
    activityLabel: 'กิจกรรมที่ 13',
    title: 'นักพัฒนาตัวจิ๋ว: ฟิลเตอร์แว่นตาและหมวกตามใบหน้า',
    englishTitle: 'Real-Time AR Face Filter',
    category: 'face',
    categoryLabel: 'Face Detection',
    extensions: ['Face Detection'],
    difficulty: 'ปานกลาง',
    durationMinutes: 45,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'สร้างฟิลเตอร์ AR ง่ายๆ ที่ให้ตัวละครแว่นตาหรือหมวกเคลื่อนที่ติดตามตำแหน่งพิกัด X, Y และปรับขนาดตามระยะห่างของใบหน้าผู้เล่นแบบเรียลไทม์',
    learningConnection:
      'ตรงกับกิจกรรมที่ 13 นักพัฒนาตัวจิ๋ว (ใบกิจกรรม 13.1) ที่ให้นักเรียนประยุกต์ใช้ Face Detection และระบบพิกัดแกน X, Y ในการสร้างผลงานเชิงโต้ตอบ',
    setupSteps: [
      'เพิ่มตัวละคร (Sprite) รูปแว่นตาหรือหมวก และเพิ่มส่วนเสริม Face Detection',
      'ใช้บล็อก get x position / y position of face (1) เพื่อสั่งให้ตัวละครย้ายตามใบหน้า',
      'เพิ่มเงื่อนไขปรับขนาดด้วย get width of face (1) เพื่อให้แว่นตาใหญ่ขึ้นเมื่อขยับหน้าเข้าใกล้กล้อง',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'control', text: 'forever' },
      { category: 'ai', text: 'analyse image from (camera)', indent: 1 },
      { category: 'control', text: 'if <(get # of faces) > (0)> then', indent: 1 },
      { category: 'looks', text: 'show', indent: 2 },
      { category: 'looks', text: 'go to x: (x position of face 1) y: (y position of face 1)', indent: 2 },
      { category: 'looks', text: 'set size to (width of face 1) %', indent: 2 },
      { category: 'control', text: 'else', indent: 1 },
      { category: 'looks', text: 'hide', indent: 2 },
    ],
    classroomTip:
      'ท้าทายนักเรียนเพิ่มเติมให้สลับชุด Costume ของตัวละครเมื่อยิ้ม หรือซ่อนตัวละครเมื่อหันหน้าออกจากกล้อง',
    labId: 8,
  },
  {
    id: 'pb-act-14-wildlife-camera',
    activityIds: [14],
    activityLabel: 'กิจกรรมที่ 14',
    title: 'กล้องดักถ่าย AI อนุรักษ์เสือดาวหิมะและสัตว์ป่า',
    englishTitle: 'Wildlife Conservation Camera Trap',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    extensions: ['Machine Learning (Image Classifier)', 'Object Detection'],
    difficulty: 'ท้าทาย',
    durationMinutes: 50,
    requiresCamera: true,
    requiresMic: false,
    summary:
      'จำลองระบบคัดกรองภาพจากกล้องดักถ่ายสัตว์ป่าอัตโนมัติ สร้างตัวแปรนับจำนวนครั้งที่พบสัตว์เป้าหมาย และข้ามภาพทิวทัศน์ว่างเปล่าเพื่อช่วยลดภาระนักวิจัย',
    learningConnection:
      'เชื่อมโยงกิจกรรมที่ 14 เสือดาวหิมะ (ใบกิจกรรม 14.1) แสดงให้เห็นการใช้ AI เพื่อการอนุรักษ์สิ่งแวดล้อมและการประหยัดเวลาคัดแยกภาพจำนวนมาก',
    setupSteps: [
      'สร้างโมเดล Image Classifier 2–3 คลาส (สัตว์ป่าเป้าหมาย / สัตว์อื่น / ป่าว่างเปล่า) จากชุดภาพตัวอย่าง',
      'สร้างตัวแปร "จำนวนสัตว์ที่พบ" เพื่อบันทึกสถิติอัตโนมัติ',
      'ต่อบล็อกส่งเสียงเตือนและเพิ่มค่าตัวแปรเฉพาะเมื่อตรวจพบสัตว์ป่าเป้าหมายเท่านั้น',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'looks', text: 'set [จำนวนสัตว์ที่พบ] to (0)' },
      { category: 'ai', text: 'turn (on) video on stage with (0) % transparency' },
      { category: 'control', text: 'forever' },
      { category: 'control', text: 'if <is identified class from (camera) = [เสือดาวหิมะ] ?> then', indent: 1 },
      { category: 'looks', text: 'change [จำนวนสัตว์ที่พบ] by (1)', indent: 2 },
      { category: 'looks', text: 'say [บันทึกภาพสำเร็จ! พบเสือดาวหิมะ] for (2) seconds', indent: 2 },
    ],
    classroomTip:
      'ชวนนักเรียนคำนวณว่าหากกล้องดักถ่ายบันทึกภาพ 10,000 ภาพต่อเดือน การมี AI ช่วยคัดกรองจะช่วยนักอนุรักษ์ประหยัดเวลาได้มากเพียงใด',
    labId: 6,
  },
  {
    id: 'pb-act-15-smart-recommender',
    activityIds: [15],
    activityLabel: 'กิจกรรมที่ 15',
    title: 'ผู้ช่วยแนะนำของขวัญอัจฉริยะจากข้อความ (NLP)',
    englishTitle: 'Smart Gift Recommender Bot',
    category: 'nlp',
    categoryLabel: 'NLP & เสียงพูด',
    extensions: ['Natural Language Processing', 'Text to Speech'],
    difficulty: 'ปานกลาง',
    durationMinutes: 45,
    requiresCamera: false,
    requiresMic: false,
    summary:
      'ฝึกโมเดล Natural Language Processing (Text Classifier) ให้จัดหมวดหมู่ความชอบจากประโยคที่เพื่อนพิมพ์ เช่น ชอบกีฬา ชอบวาดรูป ชอบอ่านหนังสือ แล้วแนะนำของขวัญที่ตรงใจ',
    learningConnection:
      'ต่อยอดกิจกรรมที่ 15 จัดของให้ตรงใจ (ใบกิจกรรม 15.1) ให้นักเรียนเห็นกลไกเบื้องหลังระบบแนะนำ (Recommendation System) และอภิปรายเรื่องความเหมาะสมของข้อมูล',
    setupSteps: [
      'เพิ่มส่วนเสริม Natural Language Processing แล้วสร้างคลาสความชอบ 3 กลุ่ม (สายกีฬา / สายศิลปะ / สายวิทยาศาสตร์)',
      'ป้อนประโยคตัวอย่างให้แต่ละคลาสอย่างน้อยคลาสละ 5 ประโยค แล้วกด train text classifier',
      'ต่อบล็อกรับข้อความจากผู้ใช้ ส่งเข้า get class of (answer) และแนะนำของขวัญที่เหมาะกับกลุ่มนั้น',
    ],
    blockRecipe: [
      { category: 'events', text: 'when green flag clicked' },
      { category: 'ai', text: 'add [ชอบเตะบอล วิ่งเล่น] as (สายกีฬา)' },
      { category: 'ai', text: 'add [ชอบวาดรูป ระบายสี] as (สายศิลปะ)' },
      { category: 'ai', text: 'train text classifier' },
      { category: 'sensing', text: 'ask [เล่าสิ่งที่เพื่อนชอบทำเวลาว่างให้ฟังหน่อย] and wait' },
      { category: 'control', text: 'if <(get class of (answer)) = [สายศิลปะ]> then' },
      { category: 'looks', text: 'say [ขอแนะนำชุดสีไม้หรือสมุดสเก็ตช์ภาพครับ!]', indent: 1 },
      { category: 'control', text: 'else' },
      { category: 'looks', text: 'say [ขอแนะนำอุปกรณ์กีฬาหรือลูกบอลครับ!]', indent: 1 },
    ],
    classroomTip:
      'เชื่อมโยงกับบทที่ 9 จริยธรรม AI ด้วยการชวนคิดว่าระบบแนะนำควรเก็บข้อมูลส่วนตัวมากน้อยแค่ไหน และจะเกิดอะไรขึ้นหากประโยคตัวอย่างมีอคติ',
    labId: 9,
  },
];

export function getPictoBloxProjectByActivityId(
  activityId: number
): PictoBloxProject | undefined {
  return PICTOBLOX_PROJECTS.find((p) => p.activityIds.includes(activityId));
}

export function getPictoBloxProjectByLabId(
  labId: number
): PictoBloxProject | undefined {
  return PICTOBLOX_PROJECTS.find((p) => p.labId === labId);
}
