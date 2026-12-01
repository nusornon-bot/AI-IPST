import {
  handleHealth,
  handleAnalyzePrompt,
  handleClassifyImage,
  handleTranslateIdiom,
  handleTeacherAssistant,
} from './server/aiHandlers';

export interface Env {
  GEMINI_API_KEY?: string;
  PDF_PUBLIC_URL?: string;
  ASSETS: {
    fetch: (input: Request | string, init?: RequestInit) => Promise<Response>;
  };
}

const MAX_JSON_BODY_BYTES = 10 * 1024 * 1024; // 10 MB

async function parseJsonBody(request: Request): Promise<unknown> {
  const contentLength = request.headers.get('content-length');
  if (contentLength && Number(contentLength) > MAX_JSON_BODY_BYTES) {
    throw new Error('PAYLOAD_TOO_LARGE');
  }
  const text = await request.text();
  if (text.length > MAX_JSON_BODY_BYTES) {
    throw new Error('PAYLOAD_TOO_LARGE');
  }
  if (!text.trim()) {
    return {};
  }
  return JSON.parse(text);
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function isAllowedExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function resolveApiKey(env: Env): string | undefined {
  return (
    env.GEMINI_API_KEY ||
    (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined)
  );
}

function resolvePdfPublicUrl(env: Env): string | undefined {
  return (
    env.PDF_PUBLIC_URL ||
    (typeof process !== 'undefined' ? process.env?.PDF_PUBLIC_URL : undefined)
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    const apiKey = resolveApiKey(env);

    // 1. Server-side API routes (Gemini API key remains strictly in Worker Secrets)
    if (pathname.startsWith('/api/')) {
      if (pathname === '/api/health' && request.method === 'GET') {
        const result = handleHealth(apiKey, 'cloudflare-workers');
        return jsonResponse(result.body, result.status);
      }

      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405);
      }

      let parsedBody: unknown;
      try {
        parsedBody = await parseJsonBody(request);
      } catch (err) {
        if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
          return jsonResponse({ error: 'ขนาดข้อมูลคำขอเกิน 10 MB' }, 413);
        }
        return jsonResponse({ error: 'รูปแบบข้อมูล JSON ไม่ถูกต้อง' }, 400);
      }

      if (pathname === '/api/ai/analyze-prompt') {
        const result = await handleAnalyzePrompt(parsedBody, apiKey);
        return jsonResponse(result.body, result.status);
      }

      if (pathname === '/api/ai/classify-image') {
        const result = await handleClassifyImage(parsedBody, apiKey);
        return jsonResponse(result.body, result.status);
      }

      if (pathname === '/api/ai/translate-idiom') {
        const result = await handleTranslateIdiom(parsedBody, apiKey);
        return jsonResponse(result.body, result.status);
      }

      if (pathname === '/api/ai/teacher-assistant') {
        const result = await handleTeacherAssistant(parsedBody, apiKey);
        return jsonResponse(result.body, result.status);
      }

      return jsonResponse({ error: 'ไม่พบ API Endpoint ที่ร้องขอ' }, 404);
    }

    // 2. Large PDF handling (>25 MiB excluded from Workers Static Assets via .assetsignore)
    if (pathname.startsWith('/assets/aistudio/') && pathname.toLowerCase().endsWith('.pdf')) {
      const assetRes = await env.ASSETS.fetch(request);
      const contentType = assetRes.headers.get('content-type') || '';
      if (assetRes.ok && contentType.includes('application/pdf')) {
        return assetRes;
      }

      const externalPdfUrl = resolvePdfPublicUrl(env)?.trim();
      if (externalPdfUrl && isAllowedExternalUrl(externalPdfUrl)) {
        return Response.redirect(externalPdfUrl, 302);
      }

      return new Response(
        'Reference PDF (>25 MiB) is excluded from Workers Static Assets. Configure PDF_PUBLIC_URL or use the official IPST resource.',
        {
          status: 404,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        }
      );
    }

    // 3. Static SPA assets (handled by Cloudflare Workers Assets + SPA routing)
    return env.ASSETS.fetch(request);
  },
};
