/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response, NextFunction } from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, DecodedIdToken } from 'firebase-admin/auth';

dotenv.config();

// Initialize Firebase Admin SDK using Application Default Credentials if available
if (!getApps().length) {
  try {
    initializeApp();
  } catch (e) {
    console.warn('Firebase Admin SDK warning: Could not initialize default app:', e);
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(compression());
app.use(express.json({ limit: '1mb' }));

/**
 * Firebase Auth Middleware for backend protected routes
 */
async function verifyFirebaseToken(req: Request & { user?: DecodedIdToken }, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split('Bearer ')[1];
  try {
    const decodedToken = await getAuth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Unauthorized: Invalid or expired token', details: String(error) });
  }
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Protected AI / Corporate proxy route example
app.post('/api/ai/suggest', verifyFirebaseToken, async (req: Request & { user?: DecodedIdToken }, res: Response) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Invalid prompt' });
  }

  res.json({ success: true, suggestion: `Sugestão gerada para: ${prompt.slice(0, 50)}...`, uid: req.user?.uid });
});

// Serve Vite frontend in production / preview
const distPath = path.resolve(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[VIRTUO SERVER] Running on port ${PORT}`);
});
