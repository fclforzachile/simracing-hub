import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'api', time: new Date().toISOString() });
});

// Sample routes (stubs)
app.get('/api/championships', (_req, res) => {
  res.json({ items: [], page: 1, pageSize: 0, total: 0 });
});

app.post('/api/notifications/subscribe', (req, res) => {
  const { token, platform } = req.body || {};
  if (!token) return res.status(400).json({ error: 'token required' });
  // TODO: persist token mapped to user
  return res.status(201).json({ ok: true, platform });
});

app.listen(PORT, () => {
  console.log(`[api] listening on http://localhost:${PORT}`);
});
