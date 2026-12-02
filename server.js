import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

app.disable('x-powered-by');

app.use(
  express.static(distDir, {
    index: false,
    maxAge: '1d',
  })
);

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }

  if (!fs.existsSync(indexHtmlPath)) {
    return res.status(503).send('Application build not found. Run "npm run build" first.');
  }

  res.setHeader('Cache-Control', 'no-cache');
  return res.sendFile(indexHtmlPath);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
