import React, { useEffect, useState } from 'react';
import { fetchYouTubeChannel, getYouTubeDashboard, updateYouTubeDashboard } from '../lib/api';
import { hydrateYouTubeDashboard, readStoredYouTubeDashboard, saveStoredYouTubeDashboard } from '../lib/youtubeDashboardStorage';

function formatLargeNumber(n) {
  if (n === null || n === undefined) return 'Hidden';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return String(n);
}

export default function YouTubeDataAdmin({ dashboard, onDashboardUpdated }) {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('Ready');

  // YouTube fetch state
  const [channelInput, setChannelInput] = useState('');
  const [fetchState, setFetchState] = useState('idle'); // idle | loading | success | error
  const [fetchedData, setFetchedData] = useState(null);
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    setDraft(JSON.stringify(dashboard, null, 2));
  }, [dashboard]);

  async function saveDraft(nextDraft = draft) {
    try {
      const parsed = JSON.parse(nextDraft);
      const localData = saveStoredYouTubeDashboard(parsed);
      let updated = localData;

      try {
        updated = await updateYouTubeDashboard(localData);
        saveStoredYouTubeDashboard(updated);
      } catch {
        setStatus('Saved locally');
      }

      onDashboardUpdated(updated);
      setDraft(JSON.stringify(updated, null, 2));
      setStatus((current) => (current === 'Saved locally' ? current : 'Saved'));
    } catch (error) {
      setStatus(error.message || 'Invalid JSON');
    }
  }

  async function reload() {
    const stored = readStoredYouTubeDashboard();

    if (stored) {
      onDashboardUpdated(stored);
      setDraft(JSON.stringify(stored, null, 2));
      setStatus('Reloaded local data');
      return;
    }

    try {
      const payload = hydrateYouTubeDashboard(await getYouTubeDashboard());
      onDashboardUpdated(payload);
      setDraft(JSON.stringify(payload, null, 2));
      setStatus('Reloaded');
    } catch (error) {
      setStatus(error.message || 'Reload failed');
    }
  }

  function switchChannel(channelId) {
    try {
      const parsed = JSON.parse(draft);
      const activeChannel = parsed.channels?.find((channel) => channel.id === channelId);
      parsed.activeChannelId = channelId;
      if (activeChannel) {
        parsed.channel = activeChannel.channel;
        parsed.periods = activeChannel.periods;
        parsed.growth = activeChannel.growth;
      }
      const nextDraft = JSON.stringify(parsed, null, 2);
      setDraft(nextDraft);
      saveDraft(nextDraft);
    } catch {
      setStatus('Invalid JSON');
    }
  }

  async function handleFetch() {
    if (!channelInput.trim()) return;
    setFetchState('loading');
    setFetchedData(null);
    setFetchError('');
    try {
      const data = await fetchYouTubeChannel(channelInput.trim());
      setFetchedData(data);
      setFetchState('success');
    } catch (err) {
      setFetchError(err.message || 'Failed to fetch channel data.');
      setFetchState('error');
    }
  }

  function applyFetchedData() {
    try {
      const parsed = JSON.parse(draft);
      const activeId = parsed.activeChannelId || parsed.channels?.[0]?.id;

      parsed.channels = (parsed.channels || []).map((ch) => {
        if (ch.id !== activeId) return ch;

        const name = fetchedData.name || ch.channel.name;
        const initials = name.split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase() || ch.channel.avatarInitials;

        const updatedChannel = {
          ...ch.channel,
          name,
          handle: fetchedData.handle || ch.channel.handle,
          niche: fetchedData.description || ch.channel.niche,
          avatarInitials: initials,
          avatarUrl: fetchedData.avatarUrl || ch.channel.avatarUrl || '',
          status: ch.channel.status || 'Monetized',
        };

        let updatedPeriods = ch.periods;
        if (fetchedData.topVideos?.length) {
          const mappedVideos = fetchedData.topVideos.map((v, i) => {
            const existing = ch.periods?.['Last 28 days']?.topVideos?.[i] || {};
            return {
              title: v.title,
              views: v.views,
              revenue: existing.revenue || '$0',
              retention: existing.retention || '0%',
              thumbnail: v.thumbnail,
              videoId: v.videoId,
              publishedAt: v.publishedAt,
              url: v.url,
            };
          });
          updatedPeriods = Object.fromEntries(
            Object.entries(ch.periods || {}).map(([period, periodData]) => [
              period,
              { ...periodData, topVideos: mappedVideos },
            ])
          );
        }

        return { ...ch, channel: updatedChannel, periods: updatedPeriods };
      });

      const activeChannel = parsed.channels.find((ch) => ch.id === activeId);
      if (activeChannel) {
        parsed.channel = activeChannel.channel;
        parsed.periods = activeChannel.periods;
        parsed.growth = activeChannel.growth;
      }

      const nextDraft = JSON.stringify(parsed, null, 2);
      setDraft(nextDraft);
      setFetchedData(null);
      setFetchState('idle');
      setChannelInput('');
      setStatus('YouTube data applied — review and save when ready');
    } catch (err) {
      setStatus('Apply failed: ' + err.message);
    }
  }

  function dismissFetch() {
    setFetchState('idle');
    setFetchedData(null);
    setFetchError('');
  }

  return (
    <section className="premium-card rounded-xl border border-[#303030] bg-[#212121] p-5 sm:p-6">
      {/* Header row — unchanged */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#aaa]">Data manager</p>
          <h1 className="mt-2 text-[25px] font-semibold tracking-[-0.02em] text-[#f1f1f1]">YouTube dashboard data</h1>
          <p className="mt-2 text-[13px] text-[#aaa]">Edit channel, revenue, views, subscribers, watch time, charts, videos, and monetization from one JSON source.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={dashboard.activeChannelId || dashboard.channels?.[0]?.id}
            onChange={(event) => switchChannel(event.target.value)}
            className="h-9 rounded-sm border border-[#3f3f3f] bg-[#0f0f0f] px-3 text-[13px] font-medium text-[#f1f1f1] outline-none"
          >
            {dashboard.channels?.map((item) => (
              <option key={item.id} value={item.id}>
                {item.channel.name}
              </option>
            ))}
          </select>
          <button onClick={reload} className="h-9 rounded-full border border-[#3f3f3f] bg-[#272727] px-4 text-[13px] font-medium text-[#f1f1f1] transition hover:bg-[#3a3a3a]">
            Reload
          </button>
          <button onClick={() => saveDraft()} className="h-9 rounded-full bg-[#3ea6ff] px-4 text-[13px] font-medium text-[#0f0f0f] transition hover:bg-[#65b8ff]">
            Save data
          </button>
        </div>
      </div>

      {/* Fetch from YouTube section */}
      <div className="mt-6 rounded-lg border border-[#303030] bg-[#181818] p-4">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#aaa]">Fetch from YouTube</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={channelInput}
            onChange={(e) => setChannelInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
            placeholder="youtube.com/@handle  or  @handle  or  Channel ID"
            className="h-9 flex-1 rounded-sm border border-[#3f3f3f] bg-[#0f0f0f] px-3 text-[13px] text-[#f1f1f1] placeholder-[#555] outline-none focus:border-[#3ea6ff]"
          />
          <button
            onClick={handleFetch}
            disabled={fetchState === 'loading' || !channelInput.trim()}
            className="h-9 min-w-[160px] rounded-full border border-[#3ea6ff] px-4 text-[13px] font-medium text-[#3ea6ff] transition hover:bg-[#3ea6ff] hover:text-[#0f0f0f] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {fetchState === 'loading' ? 'Fetching…' : 'Fetch from YouTube'}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-[#555]">
          Supported: youtube.com/@handle · youtube.com/channel/ID · @handle · plain channel ID · youtube.com/c/name · youtube.com/user/name
        </p>

        {/* Error state */}
        {fetchState === 'error' && (
          <div className="mt-3 flex items-start justify-between gap-3 rounded-md border border-[#ff4444]/40 bg-[#ff4444]/10 p-3">
            <p className="text-[13px] text-[#ff6666]">{fetchError}</p>
            <button onClick={dismissFetch} className="shrink-0 text-[12px] text-[#aaa] hover:text-[#f1f1f1]">Dismiss</button>
          </div>
        )}

        {/* Success preview */}
        {fetchState === 'success' && fetchedData && (
          <div className="mt-3 rounded-md border border-[#3ea6ff]/30 bg-[#3ea6ff]/5 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {/* Avatar */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#303030] bg-[#272727] text-lg font-bold text-[#f1f1f1]">
                {fetchedData.avatarUrl
                  ? <img src={fetchedData.avatarUrl} alt="" className="h-14 w-14 rounded-full object-cover" />
                  : fetchedData.avatarInitials}
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold text-[#f1f1f1] truncate">{fetchedData.name}</p>
                {fetchedData.handle && <p className="text-[13px] text-[#3ea6ff]">{fetchedData.handle}</p>}
                {fetchedData.description && <p className="mt-1 text-[12px] text-[#aaa] line-clamp-2">{fetchedData.description}</p>}
                <div className="mt-2 flex flex-wrap gap-4 text-[12px] text-[#aaa]">
                  <span>Subscribers: <strong className="text-[#f1f1f1]">{formatLargeNumber(fetchedData.subscriberCount)}</strong></span>
                  <span>Total views: <strong className="text-[#f1f1f1]">{formatLargeNumber(fetchedData.totalViews)}</strong></span>
                  <span>Videos: <strong className="text-[#f1f1f1]">{fetchedData.videoCount.toLocaleString()}</strong></span>
                </div>
                {fetchedData.topVideos?.length > 0 && (
                  <p className="mt-1 text-[12px] text-[#aaa]">Top videos fetched: <strong className="text-[#f1f1f1]">{fetchedData.topVideos.length}</strong></p>
                )}
                <p className="mt-2 text-[11px] text-[#666]">Revenue stays manual — only channel info and top videos will be applied.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={applyFetchedData}
                className="h-8 rounded-full bg-[#3ea6ff] px-4 text-[12px] font-medium text-[#0f0f0f] transition hover:bg-[#65b8ff]"
              >
                Apply to current channel
              </button>
              <button
                onClick={dismissFetch}
                className="h-8 rounded-full border border-[#3f3f3f] bg-[#272727] px-4 text-[12px] font-medium text-[#f1f1f1] transition hover:bg-[#3a3a3a]"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>

      {/* JSON editor — unchanged */}
      <div className="mt-6 rounded-lg border border-[#303030] bg-[#0f0f0f] p-3">
        <textarea
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setStatus('Editing');
          }}
          spellCheck={false}
          className="h-[560px] w-full resize-y bg-transparent font-mono text-[12px] leading-5 text-[#f1f1f1] outline-none"
        />
      </div>
      <p className="mt-3 text-[13px] text-[#aaa]">Status: {status}</p>
    </section>
  );
}
