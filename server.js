
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, 'dist');

// Serve Vite production assets.
app.use(express.static(distPath));

// React Router fallback for direct URLs and refreshes.
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = Number(process.env.PORT || 10000);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Verdant Greens frontend running on port ${PORT}`);
});
