export type KitIllustrationKey =
  // Kit 1: AI vs Non-AI
  | 'robot-vacuum'
  | 'smart-speaker'
  | 'self-driving-car'
  | 'face-unlock'
  | 'desk-fan'
  | 'electric-kettle'
  | 'desk-lamp'
  | 'toaster'
  // Kit 2: Pixel Binary
  | 'pixel-heart'
  | 'pixel-smile'
  | 'pixel-house'
  | 'pixel-star'
  | 'pixel-tree'
  | 'pixel-robot'
  // Kit 3: Facial Expressions
  | 'emotion-happy'
  | 'emotion-sad'
  | 'emotion-angry'
  | 'emotion-surprised'
  | 'emotion-neutral'
  | 'emotion-sleepy'
  | 'emotion-shy'
  | 'emotion-excited'
  // Kit 4: Thai Musical Instruments
  | 'thai-ranat'
  | 'thai-khong'
  | 'thai-klong'
  | 'thai-saw-duang'
  | 'thai-saw-samsai'
  | 'thai-jakhe'
  | 'thai-khim'
  | 'thai-khlui'
  // Kit 5: Dino Footprints
  | 'dino-trex'
  | 'dino-raptor'
  | 'dino-allosaurus'
  | 'dino-spinosaurus'
  | 'dino-brachiosaurus'
  | 'dino-triceratops'
  | 'dino-stegosaurus'
  | 'dino-iguanodon'
  // Kit 6: Wildlife Camera Trap
  | 'wildlife-leopard-1'
  | 'wildlife-leopard-2'
  | 'wildlife-leopard-3'
  | 'wildlife-ibex'
  | 'wildlife-eagle'
  | 'wildlife-fox'
  | 'wildlife-empty-snow'
  | 'wildlife-empty-rock';

export interface UnpluggedCard {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  illustration: KitIllustrationKey;
  studentPrompt?: string;
  answerCategory: string;
  answerExplanation: string;
  attributes?: string[];
  pixelRows?: string[];
}

export interface UnpluggedKit {
  id: string;
  activityIds: number[];
  activityLabel: string;
  title: string;
  englishTitle: string;
  skillFocus: string;
  description: string;
  howToUse: string[];
  sortingZones?: string[];
  recommendedPerPage: 4 | 8;
  cards: UnpluggedCard[];
}

export const UNPLUGGED_KITS: UnpluggedKit[] = [
  {
    id: 'kit-1-ai-devices',
    activityIds: [1, 2],
    activityLabel: 'กิจกรรมที่ 1–2',
    title: 'บัตรภาพปริศนา: AI หรือ ไม่ใช่ AI',
    englishTitle: 'AI vs. Non-AI Sorting Cards',
    skillFocus: 'จำแนกการรับรู้ การตัดสินใจ และการโต้ตอบของ AI',
    description:
      'ชุดบัตรภาพอุปกรณ์ในบ้านและชีวิตประจำวัน 8 ใบ สำหรับกิจกรรมแยกกอง "มี AI" กับ "ไม่ใช่ AI" ตามใบกิจกรรม 1.1 ปริศนา AI อะไรเอ่ย',
    howToUse: [
      'พิมพ์ชุดบัตรภาพ (โหมดซ่อนเฉลย) ตัดตามเส้นประ แจกกลุ่มละ 1 ชุด',
      'ให้นักเรียนแยกบัตรออกเป็น 2 กอง คือ "เทคโนโลยีที่มี AI" และ "เครื่องใช้ไฟฟ้าทั่วไป (ไม่ใช่ AI)"',
      'ให้แต่ละกลุ่มอธิบายเหตุผลโดยใช้เกณฑ์ 3 ข้อ: รับรู้สภาพแวดล้อม (Perceive) · ตัดสินใจเองได้ (Decide) · โต้ตอบ/ปรับการทำงาน (Act)',
    ],
    sortingZones: ['กองที่ 1: มีปัญญาประดิษฐ์ (AI)', 'กองที่ 2: เครื่องใช้ทั่วไป (ไม่ใช่ AI)'],
    recommendedPerPage: 8,
    cards: [
      {
        id: 'ai-1',
        code: 'A-01',
        title: 'หุ่นยนต์ดูดฝุ่นอัจฉริยะ',
        subtitle: 'Smart Robot Vacuum',
        illustration: 'robot-vacuum',
        studentPrompt: 'สแกนแผนที่ห้อง หลบสิ่งกีดขวาง และกลับแท่นชาร์จเองได้',
        answerCategory: 'มี AI',
        answerExplanation:
          'รับรู้สิ่งกีดขวางผ่านเซนเซอร์ วางแผนเส้นทางทำความสะอาดเอง และตัดสินใจกลับแท่นชาร์จเมื่อแบตเตอรี่ต่ำ',
      },
      {
        id: 'ai-2',
        code: 'A-02',
        title: 'ลำโพงอัจฉริยะสั่งงานด้วยเสียง',
        subtitle: 'Smart Voice Speaker',
        illustration: 'smart-speaker',
        studentPrompt: 'ฟังคำสั่งเสียงภาษาพูด ตอบคำถาม และเปิดเพลงตามสั่งได้',
        answerCategory: 'มี AI',
        answerExplanation:
          'ใช้ AI ประมวลผลภาษาธรรมชาติ (NLP) แปลงเสียงเป็นข้อความ เข้าใจเจตนา และตอบโต้อย่างเหมาะสม',
      },
      {
        id: 'ai-3',
        code: 'A-03',
        title: 'รถยนต์ไร้คนขับ',
        subtitle: 'Autonomous Vehicle',
        illustration: 'self-driving-car',
        studentPrompt: 'มองเห็นสัญญาณไฟจราจร คนข้ามถนน และควบคุมพวงมาลัยเอง',
        answerCategory: 'มี AI',
        answerExplanation:
          'ใช้กล้องและเรดาร์ตรวจจับวัตถุรอบคัน ตัดสินใจเบรก เลี้ยว และเปลี่ยนเลนได้อย่างปลอดภัย',
      },
      {
        id: 'ai-4',
        code: 'A-04',
        title: 'ระบบปลดล็อกด้วยใบหน้า',
        subtitle: 'Face Unlock System',
        illustration: 'face-unlock',
        studentPrompt: 'จดจำใบหน้าเจ้าของเครื่อง แม้ใส่แว่นตาหรือเปลี่ยนทรงผม',
        answerCategory: 'มี AI',
        answerExplanation:
          'วิเคราะห์โครงสร้างใบหน้าด้วย Computer Vision และเรียนรู้ความเปลี่ยนแปลงเล็กน้อยของเจ้าของได้',
      },
      {
        id: 'ai-5',
        code: 'A-05',
        title: 'พัดลมตั้งพื้นแบบปุ่มกด',
        subtitle: 'Standard Desk Fan',
        illustration: 'desk-fan',
        studentPrompt: 'หมุนใบพัดตามเบอร์ 1–2–3 ที่คนกดสวิตช์เลือกไว้',
        answerCategory: 'ไม่ใช่ AI',
        answerExplanation:
          'ทำงานตามวงจรไฟฟ้าคงที่ ไม่มีการรับรู้อุณหภูมิหรือปรับความแรงเองโดยไม่กดปุ่ม',
      },
      {
        id: 'ai-6',
        code: 'A-06',
        title: 'กาต้มน้ำไฟฟ้าธรรมดา',
        subtitle: 'Basic Electric Kettle',
        illustration: 'electric-kettle',
        studentPrompt: 'ต้มน้ำจนเดือด 100°C แล้วตัดไฟอัตโนมัติด้วยแผ่นโลหะความร้อน',
        answerCategory: 'ไม่ใช่ AI',
        answerExplanation:
          'ใช้กลไกเทอร์โมสตัตตัดไฟตามอุณหภูมิคงที่ ไม่มีการเรียนรู้หรือวิเคราะห์พฤติกรรมผู้ใช้',
      },
      {
        id: 'ai-7',
        code: 'A-07',
        title: 'โคมไฟตั้งโต๊ะสวิตช์เปิด-ปิด',
        subtitle: 'Standard Desk Lamp',
        illustration: 'desk-lamp',
        studentPrompt: 'ให้แสงสว่างเมื่อกดปุ่มเปิด และดับลงเมื่อกดปุ่มปิด',
        answerCategory: 'ไม่ใช่ AI',
        answerExplanation:
          'ทำงานตามคำสั่งไฟฟ้าโดยตรง ไม่มีเซนเซอร์รับรู้สภาพแสงหรือปรับความสว่างอัตโนมัติ',
      },
      {
        id: 'ai-8',
        code: 'A-08',
        title: 'เครื่องปิ้งขนมปังแบบหมุนเวลา',
        subtitle: 'Manual Toaster',
        illustration: 'toaster',
        studentPrompt: 'ให้ความร้อนตามระดับเวลาที่หมุนตั้งไว้แล้วดีดขนมปังขึ้น',
        answerCategory: 'ไม่ใช่ AI',
        answerExplanation:
          'ทำงานตามตัวจับเวลาแบบคงที่ ไม่สามารถตรวจสอบได้ว่าขนมปังไหม้หรือยัง',
      },
    ],
  },
  {
    id: 'kit-2-pixel-binary',
    activityIds: [3],
    activityLabel: 'กิจกรรมที่ 3',
    title: 'การ์ดถอดรหัส Pixel ซ่อนภาพ (ตาราง 8×8)',
    englishTitle: 'Binary Pixel Art Decoding Cards',
    skillFocus: 'เข้าใจการแทนภาพดิจิทัลด้วยพิกเซลและรหัส 0 / 1',
    description:
      'ชุดการ์ดโจทย์รหัส 0 และ 1 ขนาด 8×8 พิกเซล จำนวน 6 ภาพ สำหรับกิจกรรม Unplugged ถอดรหัสระบายสีตามใบกิจกรรม 3.1 โดยโหมดนักเรียนจะแสดงตารางว่างพร้อมรหัส และโหมดครูจะแสดงภาพเฉลย',
    howToUse: [
      'พิมพ์โหมด "สำหรับนักเรียน" เพื่อให้ได้ตารางว่างพร้อมรหัส 0 (สีขาว) และ 1 (ระบายสีดำ)',
      'ให้นักเรียนแต่ละคนหรือแต่ละคู่ช่วยกันระบายสีช่องที่เป็นเลข 1 ทีละแถวตั้งแต่แถวที่ 1 ถึงแถวที่ 8',
      'เมื่อระบายครบ ให้ทายว่าเป็นภาพอะไร แล้วสลับกันคิดรหัส 0/1 ของตนเองให้เพื่อนลองถอดรหัส',
    ],
    recommendedPerPage: 4,
    cards: [
      {
        id: 'px-1',
        code: 'P-01',
        title: 'โจทย์รหัสภาพที่ 1',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-heart',
        answerCategory: 'ภาพหัวใจ (Heart)',
        answerExplanation: 'ภาพหัวใจสมมาตรซ้าย-ขวา ใช้พิกเซลสีดำ 32 ช่องจากทั้งหมด 64 ช่อง',
        pixelRows: [
          '00000000',
          '01100110',
          '11111111',
          '11111111',
          '01111110',
          '00111100',
          '00011000',
          '00000000',
        ],
      },
      {
        id: 'px-2',
        code: 'P-02',
        title: 'โจทย์รหัสภาพที่ 2',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-smile',
        answerCategory: 'ภาพหน้ายิ้ม (Smiley)',
        answerExplanation: 'แสดงตำแหน่งตา 2 ข้าง (แถวที่ 3) และรอยยิ้มโค้ง (แถวที่ 5–6)',
        pixelRows: [
          '00111100',
          '01000010',
          '10100101',
          '10000001',
          '10100101',
          '10011001',
          '01000010',
          '00111100',
        ],
      },
      {
        id: 'px-3',
        code: 'P-03',
        title: 'โจทย์รหัสภาพที่ 3',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-house',
        answerCategory: 'ภาพบ้านน้อย (House)',
        answerExplanation: 'หลังคาสามเหลี่ยม (แถวที่ 1–4) และตัวบ้านพร้อมประตูตรงกลาง (แถวที่ 5–8)',
        pixelRows: [
          '00011000',
          '00111100',
          '01111110',
          '11111111',
          '01000010',
          '01011010',
          '01011010',
          '01111110',
        ],
      },
      {
        id: 'px-4',
        code: 'P-04',
        title: 'โจทย์รหัสภาพที่ 4',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-tree',
        answerCategory: 'ภาพต้นสน (Pine Tree)',
        answerExplanation: 'พุ่มไม้สามเหลี่ยม 2 ชั้นและลำต้นตรงกลางด้านล่าง',
        pixelRows: [
          '00011000',
          '00111100',
          '01111110',
          '00111100',
          '01111110',
          '11111111',
          '00011000',
          '00011000',
        ],
      },
      {
        id: 'px-5',
        code: 'P-05',
        title: 'โจทย์รหัสภาพที่ 5',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-star',
        answerCategory: 'ภาพเพชร / ดาวสี่แฉก (Diamond Star)',
        answerExplanation: 'รูปทรงสมมาตรแนวตั้งและแนวนอน แสดงความเรียบง่ายของข้อมูลพิกเซล',
        pixelRows: [
          '00011000',
          '00011000',
          '00111100',
          '11111111',
          '11111111',
          '00111100',
          '00011000',
          '00011000',
        ],
      },
      {
        id: 'px-6',
        code: 'P-06',
        title: 'โจทย์รหัสภาพที่ 6',
        subtitle: '0 = ช่องขาว · 1 = ระบายสีดำ',
        illustration: 'pixel-robot',
        answerCategory: 'ภาพหน้าหุ่นยนต์ (Robot Face)',
        answerExplanation: 'มีเสาอากาศด้านบน กรอบหน้าสี่เหลี่ยม ตา 2 ข้าง และปากตรงกลาง',
        pixelRows: [
          '00011000',
          '01111110',
          '01000010',
          '01100110',
          '01000010',
          '01011010',
          '01111110',
          '00000000',
        ],
      },
    ],
  },
  {
    id: 'kit-3-emotions',
    activityIds: [5, 13],
    activityLabel: 'กิจกรรมที่ 5 & 13',
    title: 'บัตรภาพสีหน้าและอารมณ์ (Feature Extraction)',
    englishTitle: 'Facial Emotion Feature Cards',
    skillFocus: 'สกัดคุณลักษณะเด่นของคิ้ว ดวงตา และมุมปากเพื่อจำแนกอารมณ์',
    description:
      'บัตรภาพใบหน้าแสดงอารมณ์ 8 แบบ สำหรับใบกิจกรรม 5.2 อารมณ์ไหน เพื่อฝึกให้นักเรียนระบุจุดสังเกต (Features) ก่อนนำไปต่อยอดกับ Face Detection ในบทที่ 13',
    howToUse: [
      'แจกบัตรภาพสีหน้าให้แต่ละกลุ่ม แล้วช่วยกันสังเกตลักษณะเด่น 3 จุด คือ รูปคิ้ว, ดวงตา และเส้นปาก',
      'จัดกลุ่มบัตรภาพเป็นอารมณ์เชิงบวก (ดีใจ/ตื่นเต้น) เชิงลบ (เศร้า/โกรธ) และอารมณ์กลางๆ',
      'ให้นักเรียนลองปิดส่วนปากแล้วทายอารมณ์จากตาเพียงอย่างเดียว เพื่อวิเคราะห์ว่าจุดใดสำคัญที่สุด',
    ],
    sortingZones: ['อารมณ์เชิงบวก', 'อารมณ์เชิงลบ', 'อารมณ์ประหลาดใจ / ทั่วไป'],
    recommendedPerPage: 8,
    cards: [
      {
        id: 'em-1',
        code: 'E-01',
        title: 'อารมณ์ที่ 1',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-happy',
        answerCategory: 'ดีใจ (Happy)',
        answerExplanation: 'มุมปากยกโค้งขึ้นเป็นรูปตัวยู ดวงตาเปิดสดใสและคิ้วยกขึ้นเล็กน้อย',
        attributes: ['มุมปากโค้งขึ้น', 'ตาสดใส', 'คิ้วผ่อนคลาย'],
      },
      {
        id: 'em-2',
        code: 'E-02',
        title: 'อารมณ์ที่ 2',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-sad',
        answerCategory: 'เศร้า (Sad)',
        answerExplanation: 'หางคิ้วลู่ลงด้านข้าง มุมปากคว่ำลง และมีแววตาหม่น/หยดน้ำตา',
        attributes: ['หางคิ้วตก', 'มุมปากคว่ำ', 'แววตาหม่น'],
      },
      {
        id: 'em-3',
        code: 'E-03',
        title: 'อารมณ์ที่ 3',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-angry',
        answerCategory: 'โกรธ (Angry)',
        answerExplanation: 'หัวคิ้วขมวดเฉียงเข้าหากันเป็นรูปตัว V และริมฝีปากเม้มแน่นหรือคว่ำลง',
        attributes: ['คิ้วขมวดเฉียงลง', 'ตาจ้องเขม็ง', 'ปากเม้มคว่ำ'],
      },
      {
        id: 'em-4',
        code: 'E-04',
        title: 'อารมณ์ที่ 4',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-surprised',
        answerCategory: 'ประหลาดใจ (Surprised)',
        answerExplanation: 'คิ้วโก่งยกสูง ดวงตาเบิกกว้าง และปากอ้าเป็นรูปวงรีหรือตัว O',
        attributes: ['คิ้วโก่งสูง', 'ตาเบิกกว้าง', 'ปากอ้ากลม'],
      },
      {
        id: 'em-5',
        code: 'E-05',
        title: 'อารมณ์ที่ 5',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-neutral',
        answerCategory: 'เฉยๆ (Neutral)',
        answerExplanation: 'คิ้วอยู่ในแนวราบปกติ ตาเปิดตามธรรมชาติ และปากเป็นเส้นตรงไม่โค้งขึ้นหรือลง',
        attributes: ['คิ้วแนวราบ', 'ตาปกติ', 'ปากเส้นตรง'],
      },
      {
        id: 'em-6',
        code: 'E-06',
        title: 'อารมณ์ที่ 6',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-sleepy',
        answerCategory: 'ง่วงนอน (Sleepy)',
        answerExplanation: 'เปลือกตาหรี่ปรือลงครึ่งหนึ่งหรือหลับตา และปากอ้าหาวเบาๆ',
        attributes: ['ตาหรี่ปรือ', 'คิ้วผ่อนคลาย', 'ปากอ้าหาว'],
      },
      {
        id: 'em-7',
        code: 'E-07',
        title: 'อารมณ์ที่ 7',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-shy',
        answerCategory: 'เขินอาย (Shy)',
        answerExplanation: 'แก้มมีสีแดงระเรื่อ ดวงตาหลุบมองข้างเล็กน้อย และยิ้มมุมปากแบบเขินๆ',
        attributes: ['แก้มแดงระเรื่อ', 'ยิ้มเล็กน้อย', 'สายตาหลบเล็กน้อย'],
      },
      {
        id: 'em-8',
        code: 'E-08',
        title: 'อารมณ์ที่ 8',
        subtitle: 'สังเกตคิ้ว ตา และมุมปาก',
        illustration: 'emotion-excited',
        answerCategory: 'ตื่นเต้นมาก (Excited)',
        answerExplanation: 'ดวงตาเป็นประกายเปิดกว้าง คิ้วยกสูง และอ้าปากยิ้มกว้างเต็มที่',
        attributes: ['ตาเป็นประกาย', 'คิ้วยกสูง', 'อ้าปากยิ้มกว้าง'],
      },
    ],
  },
  {
    id: 'kit-4-thai-instruments',
    activityIds: [6, 7],
    activityLabel: 'กิจกรรมที่ 6–7',
    title: 'บัตรเครื่องดนตรีไทย (เกมต้นไม้ตัดสินใจ)',
    englishTitle: 'Thai Instruments Decision Tree Deck',
    skillFocus: 'ตั้งคำถามแบบ ใช่/ไม่ใช่ เพื่อสร้างผังต้นไม้ตัดสินใจ',
    description:
      'ชุดบัตรเครื่องดนตรีไทยครบทั้ง 4 ประเภท (ดีด สี ตี เป่า) จำนวน 8 ชิ้น ใช้ประกอบใบกิจกรรม 7.1–7.2 เพื่อฝึกสร้างผังต้นไม้ตัดสินใจและทดสอบทายใจเพื่อน',
    howToUse: [
      'แจกบัตรเครื่องดนตรีไทยให้แต่ละกลุ่มวางเรียงบนโต๊ะ (โหมดนักเรียนจะไม่ระบุเฉลยประเภท)',
      'ช่วยกันคิดคำถาม Yes/No แบ่งกลุ่มจากบนลงล่าง เช่น "เล่นด้วยวิธีตีใช่ไหม?" → "ทำจากไม้ใช่ไหม?"',
      'ลองสุ่มหยิบบัตร 1 ใบซ่อนไว้ แล้วให้เพื่อนใช้ผังต้นไม้ตัดสินใจถามเพื่อทายชื่อเครื่องดนตรีให้ถูกต้อง',
    ],
    sortingZones: ['เครื่องดีด', 'เครื่องสี', 'เครื่องตี', 'เครื่องเป่า'],
    recommendedPerPage: 8,
    cards: [
      {
        id: 'th-1',
        code: 'M-01',
        title: 'ระนาดเอก',
        subtitle: 'Ranat Ek',
        illustration: 'thai-ranat',
        studentPrompt: 'ลูกระนาดเรียงบนรางโค้ง ใช้ไม้ตี 2 อันบรรเลงทำนอง',
        answerCategory: 'เครื่องตี (ทำจากไม้)',
        answerExplanation: 'จัดเป็นเครื่องตีประเภทดำเนินทำนอง ลูกระนาดทำจากไม้ไผ่บงหรือไม้ชิงชัน',
        attributes: ['วิธีเล่น: ตี', 'วัสดุหลัก: ไม้', 'มีสาย: ไม่มี'],
      },
      {
        id: 'th-2',
        code: 'M-02',
        title: 'ฆ้องวงใหญ่',
        subtitle: 'Khong Wong Yai',
        illustration: 'thai-khong',
        studentPrompt: 'ลูกฆ้อง 16 ลูกเรียงเป็นวงกลมรอบตัวผู้เล่น ใช้ไม้ตี',
        answerCategory: 'เครื่องตี (ทำจากโลหะ)',
        answerExplanation: 'จัดเป็นเครื่องตีที่ทำจากโลหะสำริด มีปุ่มนูนตรงกลางลูกฆ้อง',
        attributes: ['วิธีเล่น: ตี', 'วัสดุหลัก: โลหะ', 'มีสาย: ไม่มี'],
      },
      {
        id: 'th-3',
        code: 'M-03',
        title: 'กลองยาว',
        subtitle: 'Klong Yao',
        illustration: 'thai-klong',
        studentPrompt: 'ตัวกลองยาวปลายบาน หุ้มหน้ากลองด้วยหนัง ใช้มือตีจังหวะ',
        answerCategory: 'เครื่องตี (ขึงหนัง)',
        answerExplanation: 'จัดเป็นเครื่องตีประเภทประกอบจังหวะ ขึงหน้ากลองด้วยหนังสัตว์',
        attributes: ['วิธีเล่น: ตีด้วยมือ', 'วัสดุหน้ากลอง: หนัง', 'มีสาย: ไม่มี'],
      },
      {
        id: 'th-4',
        code: 'M-04',
        title: 'ขิม',
        subtitle: 'Khim',
        illustration: 'thai-khim',
        studentPrompt: 'กล่องไม้รูปสี่เหลี่ยมคางหมูขึงสายโลหะ ใช้ไม้ไผ่บางตีบนสาย',
        answerCategory: 'เครื่องตี (มีสายโลหะ)',
        answerExplanation: 'ถึงแม้จะมีสาย แต่จัดเป็นเครื่องตีเพราะใช้ไม้ตีกระทบสายให้เกิดเสียง',
        attributes: ['วิธีเล่น: ตี', 'วัสดุเสียง: สายโลหะ', 'มีสาย: มี'],
      },
      {
        id: 'th-5',
        code: 'M-05',
        title: 'ซอด้วง',
        subtitle: 'Saw Duang',
        illustration: 'thai-saw-duang',
        studentPrompt: 'กะโหลกทรงกระบอก มี 2 สาย ใช้คันชักสีให้เกิดเสียงแหลมใส',
        answerCategory: 'เครื่องสี (2 สาย)',
        answerExplanation: 'จัดเป็นเครื่องสีที่มีสาย 2 สาย คันชักสอดอยู่ระหว่างสายทั้งสอง',
        attributes: ['วิธีเล่น: สี', 'จำนวนสาย: 2 สาย', 'มีคันชัก: มี'],
      },
      {
        id: 'th-6',
        code: 'M-06',
        title: 'ซอสามสาย',
        subtitle: 'Saw Sam Sai',
        illustration: 'thai-saw-samsai',
        studentPrompt: 'กะโหลกทำจากกะลามะพร้าว 3 พู มีสาย 3 สาย ใช้คันชักแยกอิสระ',
        answerCategory: 'เครื่องสี (3 สาย)',
        answerExplanation: 'จัดเป็นเครื่องสีที่มีสาย 3 สาย และคันชักแยกต่างหากไม่ได้สอดระหว่างสาย',
        attributes: ['วิธีเล่น: สี', 'จำนวนสาย: 3 สาย', 'มีคันชัก: มี'],
      },
      {
        id: 'th-7',
        code: 'M-07',
        title: 'จะเข้',
        subtitle: 'Jakhe',
        illustration: 'thai-jakhe',
        studentPrompt: 'วางแนวนอนบนพื้น มี 3 สายและนมรองสาย ใช้ไม้ดีดพันนิ้วชี้',
        answerCategory: 'เครื่องดีด (3 สาย)',
        answerExplanation: 'จัดเป็นเครื่องดีดที่วางราบกับพื้น ใช้ไม้ดีดทำจากงาหรือพลาสติกดีดสาย',
        attributes: ['วิธีเล่น: ดีด', 'จำนวนสาย: 3 สาย', 'วางแนวนอน'],
      },
      {
        id: 'th-8',
        code: 'M-08',
        title: 'ขลุ่ยเพียงออ',
        subtitle: 'Khlui Phiang Aw',
        illustration: 'thai-khlui',
        studentPrompt: 'เลาไม้ไผ่ทรงกระบอกมีรูบังคับเสียง เป่าลมผ่านดากขลุ่ย',
        answerCategory: 'เครื่องเป่า (ไม่มีลิ้น)',
        answerExplanation: 'จัดเป็นเครื่องเป่าประเภทไม่มีลิ้น ใช้นิ้วปิดเปิดรูเพื่อเปลี่ยนระดับเสียง',
        attributes: ['วิธีเล่น: เป่า', 'วัสดุหลัก: ไม้ไผ่', 'มีสาย: ไม่มี'],
      },
    ],
  },
  {
    id: 'kit-5-dino-footprints',
    activityIds: [4, 10],
    activityLabel: 'กิจกรรมที่ 4 & 10',
    title: 'บัตรรอยเท้าไดโนเสาร์ (ส่องกล้องเทรน AI ได้จริง)',
    englishTitle: 'Dino Footprint Training & Testing Cards',
    skillFocus: 'เก็บข้อมูลฝึกสอน (Training Data) และทดสอบโมเดลจำแนกภาพ',
    description:
      'ชุดบัตรภาพรอยเท้าไดโนเสาร์กินเนื้อ 4 แบบ และกินพืช 4 แบบ ลายเส้นคมชัดคอนทราสต์สูง ใช้ได้ทั้งเกมแยกกอง Unplugged และถือส่องหน้าเว็บแคมเพื่อเทรนโมเดลใน Teachable Machine หรือ PictoBlox',
    howToUse: [
      'แนะนำพิมพ์แบบ "4 ใบ / หน้า A4" เพื่อให้ภาพรอยเท้าขนาดใหญ่ ชัดเจนเมื่อถือส่องกล้องเว็บแคม',
      'แบ่งภาพออกเป็นชุดฝึกสอน (Training Set: 6 ใบ) และชุดทดสอบ (Test Set: 2 ใบ) เพื่อจำลองการวัดความแม่นยำ',
      'สังเกตคุณลักษณะเด่น: กินเนื้อมี 3 นิ้วเรียวแหลมและกรงเล็บ ส่วนกินพืชมีทรงกลมมน แป้นกว้าง ปลายนิ้วทู่',
    ],
    sortingZones: ['ไดโนเสาร์กินเนื้อ (Carnivore)', 'ไดโนเสาร์กินพืช (Herbivore)'],
    recommendedPerPage: 4,
    cards: [
      {
        id: 'dn-1',
        code: 'D-01',
        title: 'รอยเท้าหมายเลข 1',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-trex',
        answerCategory: 'ไดโนเสาร์กินเนื้อ (T-Rex)',
        answerExplanation: 'มี 3 นิ้วขนาดใหญ่ เรียวแหลม และปลายนิ้วมีรอยกรงเล็บชัดเจน',
        attributes: ['3 นิ้วกาง', 'ปลายนิ้วแหลมมีกรงเล็บ', 'ฝ่าเท้าเรียว'],
      },
      {
        id: 'dn-2',
        code: 'D-02',
        title: 'รอยเท้าหมายเลข 2',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-raptor',
        answerCategory: 'ไดโนเสาร์กินเนื้อ (Velociraptor)',
        answerExplanation: 'รอยเท้า 3 นิ้วเรียวยาวคล้ายนกล่าเหยื่อ มีกรงเล็บโค้งแหลม',
        attributes: ['นิ้วเรียวยาว', 'กรงเล็บโค้งคม', 'ทรงคล้ายเท้านก'],
      },
      {
        id: 'dn-3',
        code: 'D-03',
        title: 'รอยเท้าหมายเลข 3',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-allosaurus',
        answerCategory: 'ไดโนเสาร์กินเนื้อ (Allosaurus)',
        answerExplanation: 'รอยเท้า 3 นิ้วกางกว้าง นิ้วกลางยาวเด่นชัดและปลายแหลม',
        attributes: ['3 นิ้วกางกว้าง', 'นิ้วกลางยาว', 'ปลายแหลม'],
      },
      {
        id: 'dn-4',
        code: 'D-04',
        title: 'รอยเท้าหมายเลข 4',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-spinosaurus',
        answerCategory: 'ไดโนเสาร์กินเนื้อ (Spinosaurus)',
        answerExplanation: 'นิ้ว 3 นิ้วกางออกชัดเจนและมีร่องเล็บแหลมที่ปลายทั้งสามนิ้ว',
        attributes: ['3 นิ้วชัด', 'ปลายเล็บแหลม', 'ส้นเท้าแคบ'],
      },
      {
        id: 'dn-5',
        code: 'D-05',
        title: 'รอยเท้าหมายเลข 5',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-brachiosaurus',
        answerCategory: 'ไดโนเสาร์กินพืช (Brachiosaurus)',
        answerExplanation: 'รอยเท้าขนาดใหญ่ทรงกลมรีคล้ายเท้าช้าง ไม่มีกรงเล็บแหลม',
        attributes: ['ทรงกลมรีใหญ่', 'ขอบมนทู่', 'ไม่มีกรงเล็บแหลม'],
      },
      {
        id: 'dn-6',
        code: 'D-06',
        title: 'รอยเท้าหมายเลข 6',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-triceratops',
        answerCategory: 'ไดโนเสาร์กินพืช (Triceratops)',
        answerExplanation: 'ฝ่าเท้าแป้นกลมหนา มีนิ้วสั้นทู่ 4 นิ้วเรียงชิดกันด้านหน้า',
        attributes: ['4 นิ้วสั้นทู่', 'ฝ่าเท้าแป้นกว้าง', 'รับน้ำหนักตัวมาก'],
      },
      {
        id: 'dn-7',
        code: 'D-07',
        title: 'รอยเท้าหมายเลข 7',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-stegosaurus',
        answerCategory: 'ไดโนเสาร์กินพืช (Stegosaurus)',
        answerExplanation: 'รอยเท้าทรงกลมกว้าง ปลายนิ้วทู่ 3 แฉกมนไม่แหลมคม',
        attributes: ['ทรงแป้นกว้าง', 'นิ้วมนทู่', 'ไม่มีเล็บแหลม'],
      },
      {
        id: 'dn-8',
        code: 'D-08',
        title: 'รอยเท้าหมายเลข 8',
        subtitle: 'สังเกตจำนวนนิ้วและปลายเล็บ',
        illustration: 'dino-iguanodon',
        answerCategory: 'ไดโนเสาร์กินพืช (Iguanodon)',
        answerExplanation: 'นิ้วเท้า 3 นิ้วลักษณะอ้วนหนาปลายมนเหมือนกีบ ไม่แหลมเหมือนนักล่า',
        attributes: ['นิ้วอ้วนหนา', 'ปลายมนคล้ายกีบ', 'ส้นเท้ากว้าง'],
      },
    ],
  },
  {
    id: 'kit-6-wildlife-camera',
    activityIds: [8, 14],
    activityLabel: 'กิจกรรมที่ 8 & 14',
    title: 'บัตรภาพกล้องดักถ่ายสัตว์ป่า (เสือดาวหิมะ & สวนสัตว์)',
    englishTitle: 'Wildlife Camera-Trap Classification Cards',
    skillFocus: 'คัดแยกภาพสัตว์เป้าหมาย สัตว์ชนิดอื่น และภาพพื้นหลังว่างเปล่า',
    description:
      'ชุดบัตรภาพจำลองจากกล้องดักถ่ายสัตว์ป่าบนเทือกเขาหิมาลัย 8 ภาพ สำหรับกิจกรรมที่ 14 เสือดาวหิมะ และกิจกรรมที่ 8 การจำแนกภาพ เพื่อฝึกนับสถิติและคัดกรองภาพว่างเปล่า',
    howToUse: [
      'คว่ำกองบัตรภาพแล้วจับเวลา 60 วินาที ให้นักเรียนแข่งกันคัดแยกภาพออกเป็น 3 กอง: เสือดาวหิมะ / สัตว์ป่าชนิดอื่น / ภาพว่างเปล่า',
      'บันทึกจำนวนภาพแต่ละกองลงในใบกิจกรรม 14.1 แล้วเปรียบเทียบความเร็วกับความแม่นยำเมื่อให้ AI ช่วยคัดกรอง',
      'ชวนอภิปรายว่าทำไมต้องมีคลาส "ภาพว่างเปล่า" (กิ่งไม้ไหว/หิมะตก) ในระบบกล้องดักถ่ายสัตว์ป่าจริง',
    ],
    sortingZones: [
      'เป้าหมาย: เสือดาวหิมะ',
      'สัตว์ป่าชนิดอื่น',
      'ภาพว่างเปล่า (ไม่มีสัตว์)',
    ],
    recommendedPerPage: 8,
    cards: [
      {
        id: 'wl-1',
        code: 'CAM-01',
        title: 'ภาพกล้องดักถ่าย #01',
        subtitle: 'เวลา 06:14 น. · โซนสันเขา A',
        illustration: 'wildlife-leopard-1',
        answerCategory: 'เสือดาวหิมะ (เป้าหมายอนุรักษ์)',
        answerExplanation: 'พบเสือดาวหิมะลายจุดสีเทา-ดำ หางยาวหนา เดินผ่านสันเขาหิมะ',
      },
      {
        id: 'wl-2',
        code: 'CAM-02',
        title: 'ภาพกล้องดักถ่าย #02',
        subtitle: 'เวลา 08:42 น. · โซนโขดหิน B',
        illustration: 'wildlife-empty-snow',
        answerCategory: 'ภาพว่างเปล่า (ไม่มีสัตว์)',
        answerExplanation: 'กล้องลั่นชัตเตอร์จากลมและหิมะพัดผ่าน ไม่พบสัตว์ป่าในภาพ',
      },
      {
        id: 'wl-3',
        code: 'CAM-03',
        title: 'ภาพกล้องดักถ่าย #03',
        subtitle: 'เวลา 11:05 น. · โซนหน้าผา C',
        illustration: 'wildlife-ibex',
        answerCategory: 'สัตว์ป่าชนิดอื่น (แพะภูเขา)',
        answerExplanation: 'พบแพะภูเขาหิมาลัยที่มีเขาโค้งยาว ไม่ใช่เสือดาวหิมะ',
      },
      {
        id: 'wl-4',
        code: 'CAM-04',
        title: 'ภาพกล้องดักถ่าย #04',
        subtitle: 'เวลา 14:20 น. · โซนหุบเขา A',
        illustration: 'wildlife-leopard-2',
        answerCategory: 'เสือดาวหิมะ (เป้าหมายอนุรักษ์)',
        answerExplanation: 'พบเสือดาวหิมะหมอบพรางตัวบนโขดหิน (ลายจุดกลมกลืนกับหินมาก)',
      },
      {
        id: 'wl-5',
        code: 'CAM-05',
        title: 'ภาพกล้องดักถ่าย #05',
        subtitle: 'เวลา 16:30 น. · โซนยอดเขา B',
        illustration: 'wildlife-eagle',
        answerCategory: 'สัตว์ป่าชนิดอื่น (นกอินทรีภูเขา)',
        answerExplanation: 'พบนกอินทรีกางปีกบินผ่านหน้ากล้อง ไม่ใช่สัตว์เป้าหมาย',
      },
      {
        id: 'wl-6',
        code: 'CAM-06',
        title: 'ภาพกล้องดักถ่าย #06',
        subtitle: 'เวลา 18:10 น. · โซนโขดหิน C',
        illustration: 'wildlife-empty-rock',
        answerCategory: 'ภาพว่างเปล่า (ไม่มีสัตว์)',
        answerExplanation: 'มีเพียงโขดหินและพุ่มไม้ไหวตามแรงลม ไม่พบสิ่งมีชีวิต',
      },
      {
        id: 'wl-7',
        code: 'CAM-07',
        title: 'ภาพกล้องดักถ่าย #07',
        subtitle: 'เวลา 21:45 น. · โซนสันเขา A',
        illustration: 'wildlife-fox',
        answerCategory: 'สัตว์ป่าชนิดอื่น (สุนัขจิ้งจอกภูเขา)',
        answerExplanation: 'พบสุนัขจิ้งจอกหูแหลม หางพวง ขนสีส้มน้ำตาล ไม่ใช่เสือดาวหิมะ',
      },
      {
        id: 'wl-8',
        code: 'CAM-08',
        title: 'ภาพกล้องดักถ่าย #08',
        subtitle: 'เวลา 23:18 น. · โซนทางเดินสัตว์ B',
        illustration: 'wildlife-leopard-3',
        answerCategory: 'เสือดาวหิมะ (เป้าหมายอนุรักษ์)',
        answerExplanation: 'ภาพกลางคืนอินฟราเรดพบเสือดาวหิมะเต็มตัวพร้อมหางยาวฟูชัดเจน',
      },
    ],
  },
];

export function getUnpluggedKitByActivityId(
  activityId: number
): UnpluggedKit | undefined {
  return UNPLUGGED_KITS.find((kit) => kit.activityIds.includes(activityId));
}
