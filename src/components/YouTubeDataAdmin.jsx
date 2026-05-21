import React, { useEffect, useState } from 'react';
import { getYouTubeDashboard, updateYouTubeDashboard } from '../lib/api';
import { hydrateYouTubeDashboard, readStoredYouTubeDashboard, saveStoredYouTubeDashboard } from '../lib/youtubeDashboardStorage';

export default function YouTubeDataAdmin({ dashboard, onDashboardUpdated }) {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('Ready');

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

  return (
    <section className="premium-card rounded-xl border border-[#303030] bg-[#212121] p-5 sm:p-6">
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
