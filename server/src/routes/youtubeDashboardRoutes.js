import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const youtubeDashboardRouter = Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, '../../data/youtubeDashboard.json');

async function readData() {
  return JSON.parse(await fs.readFile(dataPath, 'utf8'));
}

function hydrateActiveChannel(data) {
  const activeChannelId = data.activeChannelId || data.channels?.[0]?.id;
  const activeChannel = data.channels?.find((channel) => channel.id === activeChannelId);

  if (!activeChannel) return data;

  return {
    ...data,
    activeChannelId,
    channel: activeChannel.channel,
    periods: activeChannel.periods,
    growth: activeChannel.growth,
  };
}

function syncActiveChannel(data) {
  const activeChannelId = data.activeChannelId || data.channels?.[0]?.id;

  if (!activeChannelId || !Array.isArray(data.channels)) {
    return data;
  }

  return {
    ...data,
    channels: data.channels.map((channel) =>
      channel.id === activeChannelId
        ? {
            ...channel,
            channel: data.channel || channel.channel,
            periods: data.periods || channel.periods,
            growth: data.growth || channel.growth,
          }
        : channel
    ),
  };
}

youtubeDashboardRouter.get('/', async (_request, response) => {
  response.json(hydrateActiveChannel(await readData()));
});

youtubeDashboardRouter.put('/', async (request, response) => {
  if (!request.body || typeof request.body !== 'object') {
    response.status(400).json({ message: 'Invalid dashboard data' });
    return;
  }

  const hydrated = hydrateActiveChannel(syncActiveChannel(request.body));
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  await fs.writeFile(dataPath, JSON.stringify(hydrated, null, 2));
  response.json(hydrated);
});
