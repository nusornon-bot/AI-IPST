import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  handleHealth,
  handleAnalyzePrompt,
  handleClassifyImage,
  handleTranslateIdiom,
  handleTeacherAssistant,
} from './src/server/aiHandlers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    const result = handleHealth(process.env.GEMINI_API_KEY, 'node-express');
    res.status(result.status).json(result.body);
  });

  // 1. Lab 5: Prompt Safety & Ethics Analyzer
  app.post('/api/ai/analyze-prompt', async (req: Request, res: Response) => {
    const result = await handleAnalyzePrompt(req.body, process.env.GEMINI_API_KEY);
    return res.status(result.status).json(result.body);
  });

  // 2. Lab 4: Dino Footprint / Image Classifier
  app.post('/api/ai/classify-image', async (req: Request, res: Response) => {
    const result = await handleClassifyImage(req.body, process.env.GEMINI_API_KEY);
    return res.status(result.status).json(result.body);
  });

  // 3. Lab 11: Language Translation & Idiom Analyzer
  app.post('/api/ai/translate-idiom', async (req: Request, res: Response) => {
    const result = await handleTranslateIdiom(req.body, process.env.GEMINI_API_KEY);
    return res.status(result.status).json(result.body);
  });

  // 4. Teacher AI Assistant (Differentiation, Extension Questions, Answer Grading)
  app.post('/api/ai/teacher-assistant', async (req: Request, res: Response) => {
    const result = await handleTeacherAssistant(req.body, process.env.GEMINI_API_KEY);
    return res.status(result.status).json(result.body);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
