import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const YT_BASE = 'https://www.googleapis.com/youtube/v3';

function parseChannelInput(raw) {
  const input = raw.trim().replace(/\/$/, '');
  let match;

  match = input.match(/youtube\.com\/@([^/?&#]+)/);
  if (match) return { type: 'handle', value: '@' + match[1] };

  match = input.match(/youtube\.com\/channel\/([^/?&#]+)/);
  if (match) return { type: 'id', value: match[1] };

  match = input.match(/youtube\.com\/(?:c|user)\/([^/?&#]+)/);
  if (match) return { type: 'search', value: match[1] };

  if (input.startsWith('@')) return { type: 'handle', value: input };
  if (/^UC[a-zA-Z0-9_-]{20,}$/.test(input)) return { type: 'id', value: input };

  return { type: 'handle', value: '@' + input };
}

async function ytGet(endpoint) {
  const res = await fetch(`${YT_BASE}${endpoint}`);
  const data = await res.json();
  if (!res.ok) {
    const reason = data?.error?.errors?.[0]?.reason || '';
    if (reason.includes('quota') || reason.includes('dailyLimit')) {
      const err = new Error('YouTube API quota exceeded. Try again tomorrow.');
      err.code = 'QUOTA_EXCEEDED';
      throw err;
    }
    if (res.status === 400 || res.status === 403) {
      const err = new Error('YouTube API key is invalid or missing permissions.');
      err.code = 'INVALID_KEY';
      throw err;
    }
    throw new Error(data?.error?.message || `YouTube API error ${res.status}`);
  }
  return data;
}

async function resolveChannelInfo(parsed, apiKey) {
  if (parsed.type === 'id') {
    const data = await ytGet(`/channels?part=snippet,statistics&id=${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    if (!data.items?.length) { const e = new Error('Channel not found.'); e.code = 'NOT_FOUND'; throw e; }
    return data.items[0];
  }
  if (parsed.type === 'handle') {
    const data = await ytGet(`/channels?part=snippet,statistics&forHandle=${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    if (!data.items?.length) { const e = new Error('Channel not found. Check the handle or URL.'); e.code = 'NOT_FOUND'; throw e; }
    return data.items[0];
  }
  // search by query for c/ and user/ formats
  const search = await ytGet(`/search?part=snippet&type=channel&q=${encodeURIComponent(parsed.value)}&maxResults=1&key=${apiKey}`);
  if (!search.items?.length) { const e = new Error('Channel not found.'); e.code = 'NOT_FOUND'; throw e; }
  const channelId = search.items[0].id.channelId;
  const data = await ytGet(`/channels?part=snippet,statistics&id=${channelId}&key=${apiKey}`);
  if (!data.items?.length) { const e = new Error('Channel not found.'); e.code = 'NOT_FOUND'; throw e; }
  return data.items[0];
}

async function fetchYouTubeChannelData(rawInput, apiKey) {
  const parsed = parseChannelInput(rawInput);
  const info = await resolveChannelInfo(parsed, apiKey);

  const snippet = info.snippet || {};
  const stats = info.statistics || {};
  const channelId = info.id;
  const name = snippet.title || '';
  const avatarInitials = name.split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase() || '??';

  let topVideos = [];
  try {
    const vSearch = await ytGet(`/search?part=snippet&channelId=${channelId}&order=viewCount&type=video&maxResults=10&key=${apiKey}`);
    if (vSearch.items?.length) {
      const ids = vSearch.items.map((v) => v.id.videoId).join(',');
      const vStats = await ytGet(`/videos?part=statistics&id=${ids}&key=${apiKey}`);
      const statsMap = Object.fromEntries((vStats.items || []).map((v) => [v.id, v.statistics]));
      topVideos = vSearch.items.map((v) => ({
        videoId: v.id.videoId,
        title: v.snippet.title,
        thumbnail: v.snippet.thumbnails?.medium?.url || v.snippet.thumbnails?.default?.url || '',
        publishedAt: v.snippet.publishedAt ? v.snippet.publishedAt.slice(0, 10) : '',
        views: Number(statsMap[v.id.videoId]?.viewCount || 0).toLocaleString('en-US'),
        url: `https://www.youtube.com/watch?v=${v.id.videoId}`,
      }));
    }
  } catch {
    // videos optional — continue without
  }

  return {
    channelId,
    name,
    handle: snippet.customUrl ? (snippet.customUrl.startsWith('@') ? snippet.customUrl : '@' + snippet.customUrl) : '',
    description: (snippet.description || '').split('\n')[0].slice(0, 120),
    avatarUrl: snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || '',
    avatarInitials,
    subscriberCount: stats.hiddenSubscriberCount ? null : Number(stats.subscriberCount || 0),
    totalViews: Number(stats.viewCount || 0),
    videoCount: Number(stats.videoCount || 0),
    topVideos,
  };
}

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

youtubeDashboardRouter.post('/fetch', async (request, response) => {
  const { input } = request.body || {};
  if (!input || typeof input !== 'string' || !input.trim()) {
    response.status(400).json({ message: 'Channel URL, handle, or ID is required.' });
    return;
  }
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    response.status(503).json({ message: 'YouTube API key not configured. Add YOUTUBE_API_KEY in your environment variables (cPanel → Node.js → Environment Variables).' });
    return;
  }
  try {
    response.json(await fetchYouTubeChannelData(input.trim(), apiKey));
  } catch (error) {
    const status = error.code === 'QUOTA_EXCEEDED' ? 429 : error.code === 'NOT_FOUND' ? 404 : error.code === 'INVALID_KEY' ? 401 : 500;
    response.status(status).json({ message: error.message || 'Failed to fetch channel data.' });
  }
});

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
