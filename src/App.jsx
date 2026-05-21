import React, { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Header from './components/Header';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import YouTubeDataAdmin from './components/YouTubeDataAdmin';
import { youtubeDashboardData } from './data/youtubeDashboardData';
import { getYouTubeDashboard } from './lib/api';
import { hydrateYouTubeDashboard, readStoredYouTubeDashboard, saveStoredYouTubeDashboard } from './lib/youtubeDashboardStorage';

const periodOptions = ['Last 7 days', 'Last 28 days', 'Last 90 days', 'Last 365 days', 'Lifetime'];
const tabs = ['Overview', 'Content', 'Audience', 'Trends'];
const metricOrder = ['Views', 'Watch time', 'Subscribers', 'Estimated revenue'];
const metricColors = {
  Views: 'rgba(65, 180, 217, 1)',
  'Watch time': 'rgba(142, 140, 255, 1)',
  Subscribers: 'rgba(188, 105, 243, 1)',
  'Estimated revenue': 'rgba(57, 207, 194, 1)',
};
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatChartDate(index, includeDay = false) {
  const date = new Date(Date.UTC(2026, 3, 20 + index));
  const day = includeDay ? `${dayNames[date.getUTCDay()]}, ` : '';
  return `${day}${monthNames[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function formatViews(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value;
}

function parseMetricValue(value) {
  const clean = String(value).replace(/[+$,\s]|hrs/g, '');
  const number = Number.parseFloat(clean);
  if (Number.isNaN(number)) return 0;
  if (clean.includes('M')) return number * 1000000;
  if (clean.includes('K')) return number * 1000;
  return number;
}

function buildDailyChart(total, metricData = []) {
  const base = [
    26, 22, 19, 17, 20, 22, 35, 48, 31, 21, 29, 27, 26, 34,
    36, 28, 27, 23, 25, 21, 24, 30, 27, 22, 20, 21, 24, 31,
  ].map((item, index) => item + (metricData[index % metricData.length] || 0) / 5);
  const sum = base.reduce((totalValue, item) => totalValue + item, 0);
  return base.map((item, index) => ({
    day: index + 1,
    label: [0, 5, 9, 14, 18, 23, 27].includes(index) ? formatChartDate(index) : '',
    tooltipLabel: formatChartDate(index, true),
    value: Math.round((item / sum) * total),
    upload: [2, 3, 4, 5, 6, 8, 10, 12, 15, 17, 20, 21, 24, 25, 27].includes(index),
  }));
}

function ActiveChartDot({ cx, cy, color }) {
  if (cx == null || cy == null) return null;
  return <circle cx={cx} cy={cy} r={4} fill={color} stroke="#282828" strokeWidth={2} pointerEvents="none" />;
}

function MetricCard({ metric, active, onSelect }) {
  const positive = String(metric.change).startsWith('+');
  const label = metric.label === 'Watch time' ? 'Watch time (hours)' : metric.label;
  const iconClass = positive ? 'text-[#2ba640]' : 'text-[#aaa]';
  const value = metric.label === 'Watch time' ? String(metric.value).replace(/\s*hrs$/i, '') : metric.value;

  return (
    <button type="button" onClick={onSelect} className={`min-w-0 border-b border-[#333] px-3 py-[18px] text-center outline-none transition sm:border-b-0 sm:border-r last:sm:border-r-0 ${active ? 'bg-[#282828]' : 'bg-[#1f1f1f] hover:bg-[#242424]'}`}>
      <div className="text-[12px] font-medium leading-4 text-[#aaa]">{label}</div>
      <div className="mt-1.5 flex min-w-0 items-center justify-center gap-2 whitespace-nowrap">
        <div className="text-[24px] font-medium leading-8 tracking-[-0.04em] text-white">{value}</div>
        <div className={`h-5 w-5 shrink-0 ${iconClass}`}>
          <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" className={positive ? '' : 'rotate-180'}>
            <path fill="currentColor" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm-5.207 9.793L12 5.586l5.207 5.207a1 1 0 11-1.414 1.414L13 9.414V17a1 1 0 01-2 0V9.414l-2.793 2.793a1 1 0 11-1.414-1.414Z" />
          </svg>
        </div>
      </div>
      <div className="mx-auto mt-2.5 max-w-[190px] text-[12px] font-normal italic leading-4 text-[#aaa]">{metric.change.replace('+', '')} {positive ? 'more than previous 28 days' : 'less than previous 28 days'}</div>
    </button>
  );
}

function AnalyticsOverview({ period, data }) {
  const viewsMetric = data.metrics.find((item) => item.label === 'Views');
  const metrics = metricOrder.map((label) => data.metrics.find((item) => item.label === label)).filter(Boolean);
  const [activeMetricLabel, setActiveMetricLabel] = useState('Views');
  const activeMetric = metrics.find((metric) => metric.label === activeMetricLabel) || viewsMetric || metrics[0];
  const activeColor = metricColors[activeMetric?.label] || metricColors.Views;
  const gradientId = `youtubeLineGlow-${String(activeMetric?.label || 'views').replace(/\s+/g, '-')}`;
  const chartData = buildDailyChart(parseMetricValue(activeMetric?.value), activeMetric?.data);

  return (
    <section>
      <h2 className="mb-7 text-center text-[24px] font-bold tracking-[-0.04em] text-white md:text-[28px]">
        Your channel got {viewsMetric?.value} views in the {period.toLowerCase()}
      </h2>

      <div className="overflow-hidden rounded-[12px] border border-[#3f3f3f] bg-[#282828] shadow-none">
        <div className="grid sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} active={metric.label === activeMetric?.label} onSelect={() => setActiveMetricLabel(metric.label)} />
        ))}
        </div>

        <div className="px-5 pb-5 pt-7 sm:px-7">
        <div className="h-[166px] sm:h-[178px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 18, bottom: 6, left: 2 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={activeColor} stopOpacity={0.16} />
                  <stop offset="70%" stopColor={activeColor} stopOpacity={0.08} />
                  <stop offset="100%" stopColor={activeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#373737" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="#aaa"
                tickLine={false}
                axisLine={{ stroke: '#777' }}
                dy={10}
                interval={0}
                tick={{ fill: '#aaa', fontSize: 12 }}
              />
              <YAxis
                orientation="right"
                stroke="#aaa"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatViews(value)}
              />
              <Tooltip
                cursor={{ stroke: '#777', strokeWidth: 1 }}
                wrapperStyle={{ outline: 'none' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const point = payload[0].payload;
                  return (
                    <div className="rounded-[10px] border border-[#3f3f3f] bg-[#282828] px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                      <p className="text-[12px] font-semibold leading-4 text-white">{point.tooltipLabel || point.label}</p>
                      <p className="mt-2 text-[22px] font-normal leading-none" style={{ color: activeColor }}>{formatViews(payload[0].value)}</p>
                    </div>
                  );
                }}
              />
              <Area
                type="linear"
                dataKey="value"
                stroke={activeColor}
                strokeWidth={1.7}
                fill={`url(#${gradientId})`}
                dot={false}
                activeDot={(props) => <ActiveChartDot {...props} color={activeColor} />}
                animationDuration={0}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="ml-4 mr-10 flex justify-between border-t border-[#555] pt-2 text-[#aaa]">
          {chartData.map((item) => (
            <div key={item.day} className="flex h-5 min-w-4 justify-center">
              {item.upload ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#bdbdbd] text-[9px] text-[#202124]">
                  ▶
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <button className="mt-7 rounded-full bg-[#3f3f3f] px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#4a4a4a]">
          See more
        </button>
        </div>
      </div>
    </section>
  );
}

function RealtimeCard({ dashboard, data }) {
  const viewsMetric = data.metrics.find((item) => item.label === 'Views');
  const recent = buildDailyChart(parseMetricValue(viewsMetric?.value) * 0.08, viewsMetric?.data).slice(-12);

  return (
    <aside className="rounded-[12px] border border-[#3f3f3f] bg-[#282828] p-4 shadow-none">
      <h3 className="text-[18px] font-bold text-white">Realtime</h3>
      <p className="mt-1 flex items-center gap-1 text-[12px] text-[#aaa]"><span className="h-2 w-2 rounded-full bg-[#3ea6ff]" /> Updating live</p>
      <div className="mt-5 border-t border-[#3a3a3a] pt-4">
        <p className="text-[24px] font-bold text-white">{dashboard.growth.returningViewers}</p>
        <p className="text-[12px] text-[#aaa]">Subscribers</p>
        <button className="mt-4 rounded-full bg-[#3f3f3f] px-4 py-2 text-[13px] font-bold text-white">See live count</button>
      </div>
      <div className="mt-4 border-t border-[#3a3a3a] pt-4">
        <p className="text-[24px] font-bold text-white">{formatViews(recent.reduce((total, item) => total + item.value, 0))}</p>
        <p className="text-[12px] text-[#aaa]">Views · Last 48 hours</p>
        <div className="mt-4 h-[54px] border-b border-[#777]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={recent} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
            <Bar dataKey="value" fill="rgba(65, 180, 217, 1)" radius={[2, 2, 0, 0]} barSize={4} />
          </BarChart>
        </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-[11px] text-[#aaa]">
          <span>-48h</span>
          <span>Now</span>
        </div>
      </div>
      <div className="mt-4 border-t border-[#3a3a3a] pt-4">
        <div className="flex justify-between text-[12px] text-[#aaa]">
          <span>Top content</span>
          <span>Views</span>
        </div>
        <div className="mt-3 space-y-3">
          {data.topVideos.slice(0, 3).map((video, index) => (
            <div key={video.title} className="grid grid-cols-[40px_1fr_auto] items-center gap-2">
              <div className="h-9 rounded bg-[#555]" />
              <p className="truncate text-[12px] font-semibold text-white">{video.title}</p>
              <p className="text-[12px] font-semibold text-white">{index === 0 ? 13 : index === 1 ? 2 : 1}</p>
            </div>
          ))}
        </div>
        <button className="mt-5 rounded-full bg-[#3f3f3f] px-4 py-2 text-[13px] font-bold text-white">See more</button>
      </div>
    </aside>
  );
}

function TopContentTable({ videos }) {
  return (
    <section className="pt-9">
      <div className="mx-auto mb-8 h-px w-24 bg-[#3a3a3a]" />
      <h3 className="text-center text-[18px] font-bold text-white">Your top content in this period</h3>
      <div className="mt-8 overflow-x-auto">
        <div className="min-w-[680px]">
        <div className="grid grid-cols-[44px_1fr_140px_80px] border-b border-[#3a3a3a] pb-3 text-[12px] text-[#aaa]">
          <span />
          <span>Content</span>
          <span className="text-right">Average view duration</span>
          <span className="text-right">Views</span>
        </div>
        {videos.map((video, index) => (
          <div key={video.title} className="grid grid-cols-[44px_1fr_140px_80px] items-center border-b border-[#3a3a3a] py-3 text-[13px]">
            <span className="text-center font-semibold text-white">{index + 1}</span>
            <div className="flex min-w-0 items-center gap-3">
              <div className="h-14 w-24 shrink-0 rounded-md bg-[#555]" />
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{video.title}</p>
                <p className="mt-1 text-[12px] text-[#aaa]">May {14 - index}, 2026</p>
              </div>
            </div>
            <span className="text-right text-white">{video.retention}</span>
            <span className="text-right font-semibold text-white">{video.views}</span>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

function LatestContentCard({ video }) {
  return (
    <section className="rounded-[12px] border border-[#3f3f3f] bg-[#282828] p-4 shadow-none">
      <h3 className="text-[18px] font-bold text-white">Latest content</h3>
      <div className="mt-4 h-32 rounded-lg bg-[#4a342d]" />
      <p className="mt-3 line-clamp-2 text-[13px] font-semibold text-white">{video?.title}</p>
      <p className="mt-4 text-[12px] text-[#aaa]">First 1 day 13 hours</p>
      <button className="mt-5 rounded-full bg-[#3f3f3f] px-4 py-2 text-[13px] font-bold text-white">See more</button>
    </section>
  );
}

function PromptPill({ children }) {
  return (
    <button className="rounded-full bg-[#3a3a3a] px-4 py-2 text-[13px] font-bold text-white transition hover:bg-[#4a4a4a]">
      ✦ {children}
    </button>
  );
}

function PeriodDropdown({ period, setPeriod }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        className="flex min-w-[146px] items-center justify-between gap-5 rounded bg-transparent px-1 py-1 text-left text-[14px] font-bold text-white outline-none"
      >
        <span>{period}</span>
        <span className="text-[#aaa]">⌄</span>
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-20 mt-2 w-[180px] overflow-hidden rounded-md border border-[#333] bg-[#212121] py-2 shadow-2xl">
          {periodOptions.map((item) => (
            <button
              key={item}
              type="button"
              onMouseDown={(event) => {
                event.preventDefault();
                setPeriod(item);
                setOpen(false);
              }}
              className={`block w-full px-5 py-2.5 text-left text-[14px] text-white transition ${item === period ? 'bg-[#121212]' : 'hover:bg-[#303030]'}`}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StudioAnalytics({ period, setPeriod, dashboard, currentData }) {
  return (
    <>
      <section className="border-b border-[#333] px-4 pb-0 pt-5 sm:px-6 lg:px-7">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-[24px] font-bold tracking-[-0.02em] text-white">Channel analytics</h1>
              <div className="mt-5 flex flex-wrap gap-2">
                <PromptPill>How did viewers find my content?</PromptPill>
                <PromptPill>How many new viewers did I reach?</PromptPill>
                <PromptPill>Summarize my latest video performance</PromptPill>
              </div>
            </div>
            <button className="w-fit rounded-full bg-[#3f3f3f] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#4a4a4a]">Advanced mode</button>
          </div>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex gap-10 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`relative shrink-0 pb-4 text-[14px] font-bold ${tab === 'Overview' ? 'text-white' : 'text-[#aaa]'}`}
                >
                  {tab}
                  {tab === 'Overview' ? <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white" /> : null}
                </button>
              ))}
            </div>
            <label className="mb-3 flex w-fit items-center gap-4 text-[12px] text-[#aaa]">
              <span className="text-right">Apr 19 - May 16, 2026</span>
              <PeriodDropdown period={period} setPeriod={setPeriod} />
            </label>
          </div>
        </div>
      </section>

      <main className="w-full px-4 pb-10 pt-7 sm:px-6 lg:px-7">
        <div className="mx-auto grid max-w-[1280px] gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <AnalyticsOverview period={period} data={currentData} />
            <TopContentTable videos={currentData.topVideos} />
          </div>
          <div className="space-y-5">
            <RealtimeCard dashboard={dashboard} data={currentData} />
            <LatestContentCard video={currentData.topVideos[0]} />
          </div>
        </div>
      </main>
    </>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [period, setPeriod] = useState(() => window.localStorage.getItem('yt-period') || 'Last 28 days');
  const [dashboard, setDashboard] = useState(() => readStoredYouTubeDashboard(hydrateYouTubeDashboard(youtubeDashboardData)));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => window.localStorage.getItem('yt-sidebar-collapsed') === 'true');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem('yt-period', period);
  }, [period]);

  useEffect(() => {
    window.localStorage.setItem('yt-sidebar-collapsed', String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  useEffect(() => {
    if (readStoredYouTubeDashboard()) return;

    getYouTubeDashboard()
      .then((payload) => setDashboard(saveStoredYouTubeDashboard(payload)))
      .catch((error) => console.error('Failed to load YouTube dashboard', error));
  }, []);

  const currentData = useMemo(() => dashboard.periods[period] || youtubeDashboardData.periods[period] || dashboard.periods['Last 28 days'], [dashboard, period]);

  function toggleSidebar() {
    if (window.innerWidth < 1024) {
      setMobileSidebarOpen((value) => !value);
      return;
    }
    setSidebarCollapsed((value) => !value);
  }

  if (activeSection === 'settings') {
    return (
      <div className="min-h-screen bg-[#282828] text-white">
        <Header user={{ initials: dashboard.channel.avatarInitials }} onToggleSidebar={toggleSidebar} />
        <div className="flex min-h-[calc(100vh-56px)]">
          <Sidebar
            active={activeSection}
            collapsed={sidebarCollapsed}
            mobileOpen={mobileSidebarOpen}
            onMobileClose={() => setMobileSidebarOpen(false)}
            onMenuChange={(section) => {
              setActiveSection(section);
              setMobileSidebarOpen(false);
            }}
            channel={dashboard.channel}
          />
          <Layout>
            <main className="w-full max-w-[1280px] px-4 pb-10 pt-7 sm:px-6 lg:px-7">
              <YouTubeDataAdmin dashboard={dashboard} onDashboardUpdated={setDashboard} />
            </main>
          </Layout>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#282828] text-white">
      <Header user={{ initials: dashboard.channel.avatarInitials }} onToggleSidebar={toggleSidebar} />
      <div className="flex min-h-[calc(100vh-56px)]">
        <Sidebar
          active={activeSection}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
          onMenuChange={(section) => {
            setActiveSection(section);
            setMobileSidebarOpen(false);
          }}
          channel={dashboard.channel}
        />
        <Layout>
          <StudioAnalytics period={period} setPeriod={setPeriod} dashboard={dashboard} currentData={currentData} />
        </Layout>
      </div>
    </div>
  );
}
