import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dashboardRouter } from './routes/dashboardRoutes.js';
import { salesRouter } from './routes/salesRoutes.js';
import { expensesRouter } from './routes/expensesRoutes.js';
import { invoicesRouter } from './routes/invoicesRoutes.js';
import { settingsRouter } from './routes/settingsRoutes.js';
import { eventsRouter } from './routes/eventsRoutes.js';
import { scenarioRouter } from './routes/scenarioRoutes.js';
import { youtubeDashboardRouter } from './routes/youtubeDashboardRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const distPath = path.join(projectRoot, 'dist');
const distIndexPath = path.join(distPath, 'index.html');

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_request, response) => {
    response.json({ ok: true });
  });

  app.use('/api/dashboard', dashboardRouter);
  app.use('/api/sales', salesRouter);
  app.use('/api/expenses', expensesRouter);
  app.use('/api/invoices', invoicesRouter);
  app.use('/api/settings', settingsRouter);
  app.use('/api/events', eventsRouter);
  app.use('/api/scenarios', scenarioRouter);
  app.use('/api/youtube-dashboard', youtubeDashboardRouter);

  app.use(express.static(distPath));

  app.get(/^\/(?!api(?:\/|$)).*/, (_request, response) => {
    response.sendFile(distIndexPath);
  });

  app.use((error, _request, response) => {
    console.error(error);
    response.status(500).json({
      message: error.message || 'Internal server error',
    });
  });

  return app;
}
