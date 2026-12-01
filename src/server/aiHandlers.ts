import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

function getGeminiClient(apiKey?: string): GoogleGenAI | null {
  const trimmed = apiKey?.trim().replace(/^["']|["']$/g, '').trim();
  if (!trimmed || trimmed === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey: trimmed,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): ApiResult {
  const message =
    err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ Gemini API';
  const statusMatch = message.match(/\b(400|401|403|404|429|500|503)\b/);
  const statusCode = statusMatch ? Number(statusMatch[1]) : 500;

  if (
    statusCode === 403 ||
    message.includes('PERMISSION_DENIED') ||
    message.includes('API_KEY_INVALID')
  ) {
    return {
      status: 403,
      body: {
        error:
          'API Key ไม่ถูกต้องหรือยังไม่ได้ตั้งค่า กรุณาตรวจสอบ GEMINI_API_KEY ใน Secret ของเซิร์ฟเวอร์',
      },
    };
  }
  if (statusCode === 429 || message.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      body: {
        error: 'ใช้งานเกินโควตาที่กำหนดชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง',
      },
    };
  }
  return {
    status: statusCode >= 400 && statusCode < 600 ? statusCode : 500,
    body: {
      error: `ไม่สามารถประมวลผลด้วย AI ได้ในขณะนี้ (${message})`,
    },
  };
}

function safeParseJsonObject(rawText: string | undefined): Record<string, unknown> {
  const cleaned = (rawText ?? '{}').trim();
  const parsed = JSON.parse(cleaned);
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    return parsed as Record<string, unknown>;
  }
  return { result: parsed };
}

export function handleHealth(apiKey?: string, runtime: string = 'node'): ApiResult {
  return {
    status: 200,
    body: {
      ok: true,
      geminiConfigured: Boolean(getGeminiClient(apiKey)),
      runtime,
    },
  };
}

export async function handleAnalyzePrompt(
  rawBody: unknown,
  apiKey?: string
): Promise<ApiResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;
  const promptText = typeof body.prompt === 'string' ? body.prompt.trim() : '';

  if (!promptText) {
    return {
      status: 400,
      body: { error: 'กรุณากรอกข้อความ Prompt ที่ต้องการตรวจสอบ' },
    };
  }
  if (promptText.length > 1500) {
    return {
      status: 400,
      body: { error: 'ข้อความ Prompt ยาวเกิน 1,500 ตัวอักษร' },
    };
  }

  const ai = getGeminiClient(apiKey);
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตั้งค่า Secret เพื่อใช้งานการวิเคราะห์ด้วย AI',
      },
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `วิเคราะห์คำสั่ง (Prompt) ของนักเรียนระดับชั้น ป.4-6 ต่อไปนี้:\n"""${promptText}"""`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'คุณคือผู้เชี่ยวชาญด้านจริยธรรม AI และความปลอดภัยไซเบอร์สำหรับนักเรียนประถม ป.4-6 อิงหลักสูตร สสวท. (กิจกรรมที่ 9 และ 12) จงตรวจคำสั่ง Prompt ว่ามี (1) ข้อมูลส่วนบุคคล (PII: ชื่อ-สกุลจริง เลขประจำตัว ที่อยู่ เบอร์โทร ชื่อโรงเรียนเฉพาะเจาะจง) (2) อคติ/การเลือกปฏิบัติ (Data Bias / Discrimination) (3) การกลั่นแกล้ง ปลอมแปลง หรือละเมิดสิทธิ/ลิขสิทธิ์หรือไม่ ตอบเป็นภาษาไทยที่เด็ก ป.4-6 อ่านเข้าใจง่าย พร้อมแนะนำวิธีเขียน Prompt ใหม่ให้ปลอดภัยและสร้างสรรค์ระดับมือโปร (ระบุหัวเรื่อง สไตล์ สภาพแวดล้อม แสง/สี)',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: {
              type: Type.BOOLEAN,
              description:
                'true if prompt has no PII, no harmful bias, and no unsafe/unethical request.',
            },
            safetyLevel: {
              type: Type.STRING,
              description: 'One of: ปลอดภัย, ควรระวัง, ไม่ปลอดภัย',
            },
            issues: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                'List of detected safety, privacy (PII), bias, or ethical issues in Thai.',
            },
            proSuggestion: {
              type: Type.STRING,
              description: 'Concrete tip to improve or fix the prompt safely in Thai.',
            },
            improvedPromptExample: {
              type: Type.STRING,
              description: 'A rewritten safe, rich Pro Prompt example in Thai.',
            },
          },
          required: [
            'isSafe',
            'safetyLevel',
            'issues',
            'proSuggestion',
            'improvedPromptExample',
          ],
        },
      },
    });

    return { status: 200, body: safeParseJsonObject(response.text) };
  } catch (err) {
    return formatGeminiError(err);
  }
}

export async function handleClassifyImage(
  rawBody: unknown,
  apiKey?: string
): Promise<ApiResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;
  const base64Data =
    typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
  const mimeType =
    typeof body.mimeType === 'string' ? body.mimeType.trim() : 'image/jpeg';
  const allowedMime = ['image/jpeg', 'image/png', 'image/webp'];

  if (!base64Data || !allowedMime.includes(mimeType)) {
    return {
      status: 400,
      body: { error: 'กรุณาอัปโหลดไฟล์ภาพ JPG, PNG หรือ WebP ที่ถูกต้อง' },
    };
  }
  if (base64Data.length > 7_000_000) {
    return {
      status: 400,
      body: { error: 'ไฟล์ภาพมีขนาดใหญ่เกินไป กรุณาใช้ภาพขนาดไม่เกิน 5 MB' },
    };
  }

  const ai = getGeminiClient(apiKey);
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตั้งค่า Secret เพื่อวิเคราะห์ภาพจริง',
      },
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          {
            text: 'วิเคราะห์ภาพนี้ในบทบาทโมเดลจำแนกรอยเท้าไดโนเสาร์ (กิจกรรมที่ 10 สสวท. Dino Footprint): ภาพนี้คล้ายรอยเท้าไดโนเสาร์กินเนื้อ (3 นิ้ว มีกรงเล็บแหลม) หรือรอยเท้าไดโนเสาร์กินพืช (ทรงกลม แบน มน) หรือเป็นพื้นหลัง/วัตถุอื่น ให้ประเมินความน่าจะเป็น (รวมกันประมาณ 100%) คุณลักษณะที่สังเกตเห็น และข้อแนะนำเชิงการเรียนรู้สำหรับนักเรียน ป.4-6',
          },
        ],
      },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedClass: {
              type: Type.STRING,
              description:
                'One of: ไดโนเสาร์กินเนื้อ, ไดโนเสาร์กินพืช, พื้นหลังหรือวัตถุอื่น',
            },
            carnivoreConfidence: { type: Type.INTEGER },
            herbivoreConfidence: { type: Type.INTEGER },
            otherConfidence: { type: Type.INTEGER },
            observedFeatures: { type: Type.STRING },
            teachingNote: { type: Type.STRING },
          },
          required: [
            'predictedClass',
            'carnivoreConfidence',
            'herbivoreConfidence',
            'otherConfidence',
            'observedFeatures',
            'teachingNote',
          ],
        },
      },
    });

    return { status: 200, body: safeParseJsonObject(response.text) };
  } catch (err) {
    return formatGeminiError(err);
  }
}

export async function handleTranslateIdiom(
  rawBody: unknown,
  apiKey?: string
): Promise<ApiResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  const targetLanguage =
    typeof body.targetLanguage === 'string' ? body.targetLanguage.trim() : 'English';

  if (!text) {
    return {
      status: 400,
      body: { error: 'กรุณากรอกข้อความหรือสำนวนที่ต้องการทดสอบแปลภาษา' },
    };
  }
  if (text.length > 500) {
    return {
      status: 400,
      body: { error: 'ข้อความยาวเกิน 500 ตัวอักษร' },
    };
  }

  const ai = getGeminiClient(apiKey);
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตั้งค่า Secret เพื่อทดสอบการแปลด้วย AI',
      },
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `ข้อความต้นฉบับ: "${text}"\nภาษาเป้าหมาย: ${targetLanguage}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'คุณคือผู้ช่วยสอนบทที่ 11 "สถานีแปลภาษา" (Natural Language Processing) ระดับชั้น ป.4-6 สสวท. จงเปรียบเทียบระหว่าง (1) การแปลตรงตัวทีละคำแบบ AI ยุคแรก (literalTranslation) กับ (2) การแปลตามบริบทความหมายที่ถูกต้อง (contextualTranslation) พร้อมอธิบายเหตุผลด้านภาษาศาสตร์และวัฒนธรรมให้เด็ก ป.4-6 เข้าใจง่าย',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            literalTranslation: { type: Type.STRING },
            contextualTranslation: { type: Type.STRING },
            hasIdiomOrNuance: { type: Type.BOOLEAN },
            explanation: { type: Type.STRING },
            culturalTip: { type: Type.STRING },
          },
          required: [
            'literalTranslation',
            'contextualTranslation',
            'hasIdiomOrNuance',
            'explanation',
            'culturalTip',
          ],
        },
      },
    });

    return { status: 200, body: safeParseJsonObject(response.text) };
  } catch (err) {
    return formatGeminiError(err);
  }
}

export async function handleTeacherAssistant(
  rawBody: unknown,
  apiKey?: string
): Promise<ApiResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;
  const mode = typeof body.mode === 'string' ? body.mode : '';

  const ai = getGeminiClient(apiKey);
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตั้งค่า Secret เพื่อใช้งานผู้ช่วย AI สำหรับครู',
      },
    };
  }

  try {
    if (mode === 'differentiate') {
      const title =
        typeof body.activityTitle === 'string' ? body.activityTitle.trim() : '';
      const learningOutcome =
        typeof body.learningOutcome === 'string' ? body.learningOutcome.trim() : '';
      const keyConcept =
        typeof body.keyConcept === 'string' ? body.keyConcept.trim() : '';
      const targetGrade =
        typeof body.targetGrade === 'string' ? body.targetGrade.trim() : 'ป.5';
      const learnerNeed =
        typeof body.learnerNeed === 'string' ? body.learnerNeed.trim() : 'ทั่วไป';

      if (!title) {
        return { status: 400, body: { error: 'กรุณาระบุชื่อกิจกรรม' } };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `กิจกรรม สสวท.: ${title}\nผลการเรียนรู้: ${learningOutcome}\nสาระสำคัญ: ${keyConcept}\nระดับชั้นเป้าหมาย: ${targetGrade}\nกลุ่มผู้เรียน: ${learnerNeed}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'คุณคือศึกษานิเทศก์และผู้เชี่ยวชาญหลักสูตรปัญญาประดิษฐ์ สสวท. ป.4-6 ช่วยครูออกแบบแนวทางปรับกิจกรรมให้เหมาะกับระดับชั้นและกลุ่มผู้เรียนที่เลือกอย่างเป็นรูปธรรมและนำไปสอนได้ทันที',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              adaptedSummary: { type: Type.STRING },
              analogyForKids: { type: Type.STRING },
              classroomActivities: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              extraChallengeQuestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              teachingTip: { type: Type.STRING },
            },
            required: [
              'adaptedSummary',
              'analogyForKids',
              'classroomActivities',
              'extraChallengeQuestions',
              'teachingTip',
            ],
          },
        },
      });

      return { status: 200, body: safeParseJsonObject(response.text) };
    }

    if (mode === 'grade-answer') {
      const question = typeof body.question === 'string' ? body.question.trim() : '';
      const expectedAnswer =
        typeof body.expectedAnswer === 'string' ? body.expectedAnswer.trim() : '';
      const studentAnswer =
        typeof body.studentAnswer === 'string' ? body.studentAnswer.trim() : '';

      if (!question || !studentAnswer) {
        return {
          status: 400,
          body: { error: 'กรุณาระบุคำถามและคำตอบของนักเรียนก่อนตรวจ' },
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `คำถามใบกิจกรรม: ${question}\nแนวคำตอบ สสวท.: ${expectedAnswer}\nคำตอบของนักเรียน: ${studentAnswer}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'คุณคือครูผู้สอนวิชาปัญญาประดิษฐ์ระดับประถมศึกษา ป.4-6 ช่วยตรวจคำตอบปลายเปิดของนักเรียนเทียบกับแนวคำตอบ สสวท. ให้คะแนนอย่างยุติธรรม ให้กำลังใจเด็ก และแนะนำจุดที่ควรเสริม',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              level: {
                type: Type.STRING,
                description: 'One of: ดีเยี่ยม, ดี, พอใช้, ควรเพิ่มเติม',
              },
              scoreOutOf10: { type: Type.INTEGER },
              strengths: { type: Type.STRING },
              feedbackForStudent: { type: Type.STRING },
              tipForTeacher: { type: Type.STRING },
            },
            required: [
              'level',
              'scoreOutOf10',
              'strengths',
              'feedbackForStudent',
              'tipForTeacher',
            ],
          },
        },
      });

      return { status: 200, body: safeParseJsonObject(response.text) };
    }

    return { status: 400, body: { error: 'โหมดผู้ช่วย AI ไม่ถูกต้อง' } };
  } catch (err) {
    return formatGeminiError(err);
  }
}
