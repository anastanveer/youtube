import { createApp } from './src/app.js';
import { initDatabase } from './src/store/database.js';

const PORT = Number(process.env.PORT || process.env.API_PORT || 3001);

async function startServer() {
  await initDatabase();

  const app = createApp();

  app.listen(PORT, () => {
    console.log(`Application server listening on http://127.0.0.1:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start application server', error);
  process.exit(1);
});
