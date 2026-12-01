import type { IncomingMessage, ServerResponse } from 'node:http';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createGradeEssayHandler, MAX_REQUEST_BODY_BYTES } from './server/essay/gradeEssay';
import { assessWithGroq } from './server/essay/groq';
import { findCnxhkhQuestionById } from './src/courses/cnxhkh/questions';

function nodeToWebRequest(req: IncomingMessage): Request {
  const protocol = 'http';
  const host = req.headers.host ?? 'localhost';
  const url = `${protocol}://${host}${req.url ?? '/api/grade-essay'}`;
  const method = req.method ?? 'GET';
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) {
      headers.set(key, value.join(', '));
    } else if (typeof value === 'string') {
      headers.set(key, value);
    }
  }

  if (method === 'GET' || method === 'HEAD') {
    return new Request(url, { method, headers });
  }

  const webBody = Readable.toWeb(req) as unknown as BodyInit;
  return new Request(url, {
    method,
    headers,
    body: webBody,
    duplex: 'half',
  } as RequestInit);
}

async function sendWebResponse(webRes: Response, nodeRes: ServerResponse): Promise<void> {
  nodeRes.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => {
    nodeRes.setHeader(key, value);
  });
  const buf = Buffer.from(await webRes.arrayBuffer());
  nodeRes.end(buf);
}

function createLocalEssayApiPlugin(): Plugin {
  return {
    name: 'studyhub-local-grade-essay-api',
    configureServer(server) {
      const serverEnv = loadEnv(server.config.mode, process.cwd(), '');
      const groqKey = (serverEnv.GROQ_API_KEY ?? process.env.GROQ_API_KEY ?? '').trim();
      const groqModel = (serverEnv.GROQ_MODEL_ID ?? process.env.GROQ_MODEL_ID ?? '').trim();
      const flag = (serverEnv.GROQ_GRADING_ENABLED ?? process.env.GROQ_GRADING_ENABLED ?? '')
        .trim()
        .toLowerCase();
      const enabled = flag === 'true' && groqKey.length > 0;

      const handler = createGradeEssayHandler({
        enabled,
        getQuestion: findCnxhkhQuestionById,
        assess: ({ question, blockId, answer, signal }) =>
          assessWithGroq({
            question,
            blockId,
            answer,
            signal,
            apiKey: groqKey,
            modelId: groqModel || undefined,
          }),
      });

      server.middlewares.use('/api/grade-essay', (req, res, next) => {
        if (!req.url || (req.url !== '/' && !req.url.startsWith('/?'))) {
          next();
          return;
        }
        const contentLen = Number(req.headers['content-length'] ?? 0);
        if (Number.isFinite(contentLen) && contentLen > MAX_REQUEST_BODY_BYTES) {
          res.statusCode = 413;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, code: 'too_large' }));
          return;
        }
        const webReq = nodeToWebRequest(req);
        handler(webReq)
          .then((webRes) => sendWebResponse(webRes, res))
          .catch(() => {
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: false, code: 'provider_error' }));
            }
          });
      });
    },
  };
}

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  plugins: [react(), tailwindcss(), createLocalEssayApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/katex')) return 'katex';
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
            return 'motion';
          }
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (id.includes('node_modules/konsta') || id.includes('@nkzw/liquid-glass')) {
            return 'glass-ui';
          }
          if (
            id.includes('/src/curriculum/') ||
            id.includes('\\src\\curriculum\\') ||
            id.includes('/src/courses/') ||
            id.includes('\\src\\courses\\')
          ) {
            return 'curriculum';
          }
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/testSetup.ts'],
    css: false,
    server: {
      deps: {
        inline: ['@liqui-design/glass'],
      },
    },
  },
});
