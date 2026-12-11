import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const app = express();
app.disable('x-powered-by');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distPath, 'index.html');

// Serve Vite production assets.
app.use(express.static(distPath));

// React Router fallback for direct URLs and refreshes.
app.get(/.*/, (req, res, next) => {
  if (!fs.existsSync(indexHtmlPath)) {
    return res
      .status(500)
      .send('Build output missing: run "npm run build" to generate dist/index.html.');
  }

  return res.sendFile(indexHtmlPath, (err) => {
    if (err) {
      return next(err);
    }
    return undefined;
  });
});

const PORT = Number(process.env.PORT || 10000);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Verdant Greens frontend running on port ${PORT}`);
});