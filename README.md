# คู่มือครูปัญญาประดิษฐ์ ป.4–6 (สสวท.) — Cloudflare Workers Deployment Guide

เว็บแอปพลิเคชันคู่มือครูรายวิชาเพิ่มเติมวิทยาศาสตร์และเทคโนโลยี: ปัญญาประดิษฐ์ ชั้นประถมศึกษาปีที่ 4–6 (สสวท.) พร้อมระบบหลังบ้านบน **Cloudflare Workers** ที่เรียกใช้ Gemini API ฝั่งเซิร์ฟเวอร์อย่างปลอดภัย (ไม่เปิดเผย `GEMINI_API_KEY` ในโค้ดฝั่งเบราว์เซอร์ และไม่จำเป็นต้องผูก Google Cloud Billing เมื่อใช้คีย์ฟรีจาก Google AI Studio)

## 1. ข้อกำหนดเบื้องต้น
- บัญชี Cloudflare (ใช้แพ็กเกจฟรีของ Cloudflare Workers ได้)
- Node.js 20 ขึ้นไป
- คีย์ `GEMINI_API_KEY` จาก [Google AI Studio](https://aistudio.google.com/apikey) (ใช้งานฟรีได้โดยไม่ต้องตั้งค่า Google Cloud Billing)

## 2. การสร้างไฟล์ Build และ Deploy ขึ้น Cloudflare Workers

### ขั้นตอนที่ 1: ติดตั้งแพ็กเกจและ Build Frontend
```bash
rm -f bun.lock && npm install --legacy-peer-deps && npm run build
```

### ขั้นตอนที่ 2: ตั้งค่า Secret `GEMINI_API_KEY` บน Cloudflare Workers
```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
```
*(วางค่า Gemini API Key ของคุณเมื่อระบบถาม — คีย์นี้จะถูกเก็บแบบเข้ารหัสฝั่งเซิร์ฟเวอร์เท่านั้น)*

### ขั้นตอนที่ 3: Deploy ขึ้น Cloudflare Workers
```bash
npx wrangler deploy
```

> **หมายเหตุสำหรับ Cloudflare Workers Builds (CI/CD ผ่าน Git):**
> - **Build command:** `rm -f bun.lock && npm install --legacy-peer-deps && npm run build`
> - **Deploy command:** `npx wrangler deploy`
> - เพิ่มตัวแปรลับ `GEMINI_API_KEY` ในหน้า Cloudflare Dashboard → **Workers & Pages** → เลือก Worker ของคุณ → **Settings** → **Variables and Secrets** (เลือกประเภท **Secret**) **หมายเหตุ:** ต้องใส่ในส่วน Runtime **Variables and Secrets** เท่านั้น ไม่ใช่ส่วน Build Variables
> - หากตั้งชื่อ Worker บน Cloudflare ต่างจากใน `wrangler.jsonc` ให้ระบุชื่อ Worker ด้วยคำสั่ง `npx wrangler secret put GEMINI_API_KEY --name <ชื่อ-worker-ของคุณ>`
> - หลัง Deploy แล้ว สามารถเปิด `<URL-ของคุณ>/api/health` เพื่อตรวจสอบว่า `"geminiConfigured": true` หรือไม่

## 3. การทดสอบรันบนเครื่องด้วย Wrangler (Local Preview)
1. คัดลอกไฟล์ `.dev.vars.example` เป็น `.dev.vars` แล้วใส่ `GEMINI_API_KEY` ของคุณ
2. รันคำสั่ง:
```bash
npm run build
npx wrangler dev
```

## 4. หมายเหตุเรื่องไฟล์ PDF คู่มือครูฉบับเต็ม (73 MB)
- Cloudflare Workers Static Assets จำกัดขนาดไฟล์เดี่ยวไว้ไม่เกิน **25 MiB** จึงมีการตั้งค่า `public/.assetsignore` เพื่อยกเว้นไฟล์ PDF ต้นฉบับขนาด 73 MB ออกจากการอัปโหลดขึ้น Static Assets โดยอัตโนมัติ (ช่วยให้ Deploy สำเร็จโดยไม่ติดขีดจำกัดขนาดไฟล์)
- หากต้องการเปิดอ่านไฟล์ PDF ต้นฉบับบน Cloudflare Workers ด้วย สามารถอัปโหลดไฟล์ `public/assets/aistudio/ai-teacher-guide-p4-6_05ebe7f1.pdf` ขึ้น **Cloudflare R2** (แบบ Public Bucket) แล้วตั้งค่าตัวแปร `PDF_PUBLIC_URL` ใน Cloudflare Workers Settings ให้ชี้ไปยัง URL ของไฟล์นั้นได้ทันที หรือคลิกเปิดจากเว็บไซต์สื่อประกอบทางการของ สสวท. (`https://oho.ipst.ac.th/ai/p01012`)
