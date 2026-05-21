export const YOUTUBE_DASHBOARD_STORAGE_KEY = 'youtube-dashboard-data';

export function hydrateYouTubeDashboard(data) {
  const activeChannelId = data?.activeChannelId || data?.channels?.[0]?.id;
  const activeChannel = data?.channels?.find((channel) => channel.id === activeChannelId);

  if (!activeChannel) return data;

  return {
    ...data,
    activeChannelId,
    channel: activeChannel.channel,
    periods: activeChannel.periods,
    growth: activeChannel.growth,
  };
}

export function syncYouTubeDashboard(data) {
  const activeChannelId = data?.activeChannelId || data?.channels?.[0]?.id;

  if (!activeChannelId || !Array.isArray(data?.channels)) return data;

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

export function readStoredYouTubeDashboard(fallback = null) {
  if (typeof window === 'undefined') return fallback;

  try {
    const stored = window.localStorage.getItem(YOUTUBE_DASHBOARD_STORAGE_KEY);
    return stored ? hydrateYouTubeDashboard(JSON.parse(stored)) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStoredYouTubeDashboard(data) {
  const nextData = hydrateYouTubeDashboard(syncYouTubeDashboard(data));
  window.localStorage.setItem(YOUTUBE_DASHBOARD_STORAGE_KEY, JSON.stringify(nextData));
  return nextData;
}
