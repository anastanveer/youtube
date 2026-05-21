const channelProfiles = [
  ['growth-ai', 'Growth AI Lab', '@growthailab', 'AI growth systems and creator funnels', 'GA', 948933, 6372, 3421, 41820],
  ['finance-room', 'Finance Room Daily', '@financeroom', 'Markets, creator finance, and portfolio explainers', 'FR', 724816, 5418, 2197, 32964],
  ['build-mode', 'Build Mode Media', '@buildmode', 'Startup builds, SaaS teardown, and founder ops', 'BM', 1287439, 11846, 5832, 68275],
  ['studio-ops', 'Studio Ops Weekly', '@studioops', 'Agency operations, dashboards, and client systems', 'SO', 615284, 4629, 1844, 27418],
  ['code-signal', 'Code Signal AI', '@codesignalai', 'AI tools, automation tutorials, and developer workflows', 'CS', 1579206, 14263, 7128, 75644],
  ['creator-stack', 'Creator Stack Pro', '@creatorstackpro', 'Creator monetization, sponsorships, and analytics', 'CP', 1048932, 9237, 4916, 53807],
  ['health-tech', 'HealthTech Brief', '@healthtechbrief', 'Healthcare AI, clinics, and operator case studies', 'HT', 486319, 3964, 1327, 20856],
  ['real-estate-ai', 'Real Estate AI Desk', '@reaidesk', 'Real estate automation, lead systems, and listings', 'RE', 837642, 7184, 2859, 37192],
  ['legal-growth', 'Legal Growth Channel', '@legalgrowth', 'Legal ops, outreach, and client acquisition', 'LG', 392718, 3287, 1026, 16744],
  ['ecom-motion', 'Ecom Motion Studio', '@ecommotion', 'E-commerce ads, product videos, and retention', 'EM', 1194826, 10652, 5214, 60937],
  ['enterprise-ai', 'Enterprise AI Review', '@enterpriseaireview', 'Enterprise AI systems, compliance, and SaaS ops', 'EA', 642913, 12874, 1948, 34865],
  ['shorts-engine', 'Shorts Engine Lab', '@shortsengine', 'Shorts testing, hooks, and viral content systems', 'SE', 2386417, 15839, 10926, 88142],
];

function formatMoney(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

function formatLarge(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(2)}M`;
  return `${(value / 1000).toFixed(1)}K`;
}

function createChannelDataset([id, name, handle, niche, avatarInitials, views, revenue, subscribers, watchTime]) {
  const topTitles = [
    `${niche.split(',')[0]} Playbook`,
    'Revenue Breakdown Walkthrough',
    '30-Day Growth Experiment',
    'What Changed This Channel',
  ];

  function createPeriod(factor, changeOffset) {
    const periodViews = Math.round(views * factor);
    const periodRevenue = Math.round(revenue * factor);
    const periodSubscribers = Math.round(subscribers * factor);
    const periodWatchTime = Math.round(watchTime * factor);

    return {
      metrics: [
        { label: 'Estimated revenue', value: formatMoney(periodRevenue), change: `+${(12.4 + changeOffset).toFixed(1)}%`, tone: 'green', data: [24, 31, 29, 38, 34, 47, 52].map((item) => item + changeOffset) },
        { label: 'Views', value: formatLarge(periodViews), change: `+${(8.7 + changeOffset).toFixed(1)}%`, tone: 'red', data: [35, 39, 44, 41, 53, 58, 64].map((item) => item + changeOffset) },
        { label: 'Subscribers', value: `+${periodSubscribers.toLocaleString('en-US')}`, change: `+${(6.3 + changeOffset).toFixed(1)}%`, tone: 'blue', data: [14, 18, 23, 21, 29, 33, 38].map((item) => item + changeOffset) },
        { label: 'Watch time', value: `${formatLarge(periodWatchTime)} hrs`, change: `+${(10.2 + changeOffset).toFixed(1)}%`, tone: 'purple', data: [28, 33, 31, 42, 45, 43, 55].map((item) => item + changeOffset) },
      ],
      revenueTrend: [
        { day: 'W1', ads: Math.round(periodRevenue * 0.21), sponsors: Math.round(periodRevenue * 0.13), products: Math.round(periodRevenue * 0.07) },
        { day: 'W2', ads: Math.round(periodRevenue * 0.24), sponsors: Math.round(periodRevenue * 0.16), products: Math.round(periodRevenue * 0.08) },
        { day: 'W3', ads: Math.round(periodRevenue * 0.22), sponsors: Math.round(periodRevenue * 0.18), products: Math.round(periodRevenue * 0.11) },
        { day: 'W4', ads: Math.round(periodRevenue * 0.29), sponsors: Math.round(periodRevenue * 0.2), products: Math.round(periodRevenue * 0.13) },
      ],
      performance: [
        { label: 'Shorts', views: Math.round(periodViews * 0.34), revenue: Math.round(periodRevenue * 0.09) },
        { label: 'Tutorials', views: Math.round(periodViews * 0.24), revenue: Math.round(periodRevenue * 0.32) },
        { label: 'Case studies', views: Math.round(periodViews * 0.17), revenue: Math.round(periodRevenue * 0.27) },
        { label: 'Reviews', views: Math.round(periodViews * 0.15), revenue: Math.round(periodRevenue * 0.2) },
        { label: 'Live replays', views: Math.round(periodViews * 0.1), revenue: Math.round(periodRevenue * 0.12) },
      ],
      audience: [
        { name: 'Returning viewers', value: 39 + Math.round(changeOffset) },
        { name: 'New viewers', value: 41 - Math.round(changeOffset / 2) },
        { name: 'Subscribers', value: 20 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: `$${(5.84 + changeOffset / 3).toFixed(2)}` },
        { label: 'Sponsor pipeline', value: formatMoney(periodRevenue * 1.76) },
        { label: 'Membership revenue', value: formatMoney(periodRevenue * 0.13) },
      ],
      topVideos: topTitles.map((title, index) => ({
        title,
        views: Math.round(periodViews * (0.18 - index * 0.025)).toLocaleString('en-US'),
        revenue: formatMoney(periodRevenue * (0.19 - index * 0.028)),
        retention: `${(57.6 - index * 2.7 + changeOffset / 5).toFixed(1)}%`,
      })),
    };
  }

  return {
    id,
    channel: { name, handle, niche, avatarInitials, status: 'Monetized' },
    periods: {
      'Last 7 days': createPeriod(0.27, -1),
      'Last 28 days': createPeriod(1, 0),
      'Last 90 days': createPeriod(3.18, 2),
      'Last 365 days': createPeriod(11.42, 5),
      'Lifetime': createPeriod(18.76, 8),
    },
    growth: {
      uploads: 18 + (subscribers % 23),
      ctr: `${(6.1 + (revenue % 27) / 10).toFixed(1)}%`,
      avgViewDuration: `${5 + (watchTime % 3)}:${String(20 + (subscribers % 39)).padStart(2, '0')}`,
      returningViewers: formatLarge(Math.round(views * 0.47)),
      sponsorDeals: 4 + (revenue % 13),
      contentScore: 78 + (subscribers % 17),
    },
  };
}

const channelLibrary = channelProfiles.map(createChannelDataset);

export const youtubeDashboardData = {
  activeChannelId: channelLibrary[0].id,
  channels: channelLibrary,
  channel: {
    name: 'Creator Pulse Media',
    handle: '@creatorpulse',
    niche: 'Business systems, AI workflows, and creator monetization',
    avatarInitials: 'CP',
    status: 'Monetized',
  },
  periods: {
    'Last 7 days': {
      metrics: [
        { label: 'Estimated revenue', value: '$13,084', change: '+7.2%', tone: 'green', data: [18, 22, 19, 26, 24, 31, 35] },
        { label: 'Views', value: '724.8K', change: '+6.4%', tone: 'red', data: [31, 28, 35, 33, 41, 46, 52] },
        { label: 'Subscribers', value: '+4,812', change: '+4.8%', tone: 'blue', data: [11, 14, 13, 18, 21, 20, 26] },
        { label: 'Watch time', value: '108.6K hrs', change: '+8.1%', tone: 'purple', data: [24, 27, 25, 31, 35, 34, 40] },
      ],
      revenueTrend: [
        { day: 'Mon', ads: 1840, sponsors: 1190, products: 642 },
        { day: 'Tue', ads: 2016, sponsors: 1284, products: 704 },
        { day: 'Wed', ads: 1932, sponsors: 1340, products: 728 },
        { day: 'Thu', ads: 2284, sponsors: 1509, products: 917 },
      ],
      performance: [
        { label: 'Shorts', views: 251940, revenue: 1186 },
        { label: 'Tutorials', views: 173952, revenue: 4268 },
        { label: 'Case studies', views: 123216, revenue: 3404 },
        { label: 'Reviews', views: 108720, revenue: 2517 },
        { label: 'Live replays', views: 72480, revenue: 1709 },
      ],
      audience: [
        { name: 'Returning viewers', value: 41 },
        { name: 'New viewers', value: 40 },
        { name: 'Subscribers', value: 19 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: '$7.18' },
        { label: 'Sponsor pipeline', value: '$18.7K' },
        { label: 'Membership revenue', value: '$1,684' },
      ],
      topVideos: [
        { title: 'I Built an AI Sales Team in 7 Days', views: '124,608', revenue: '$2,734', retention: '59.1%' },
        { title: 'YouTube Automation Stack for Agencies', views: '98,217', revenue: '$2,104', retention: '54.6%' },
        { title: 'Client Dashboard Walkthrough', views: '73,902', revenue: '$1,628', retention: '50.2%' },
        { title: 'How Creators Package AI Offers', views: '56,318', revenue: '$1,184', retention: '47.7%' },
      ],
    },
    'Last 28 days': {
      metrics: [
        { label: 'Estimated revenue', value: '$48,392', change: '+18.4%', tone: 'green', data: [24, 29, 27, 36, 33, 44, 48] },
        { label: 'Views', value: '2.84M', change: '+12.7%', tone: 'red', data: [41, 46, 43, 52, 58, 55, 64] },
        { label: 'Subscribers', value: '+18,426', change: '+8.9%', tone: 'blue', data: [15, 21, 20, 28, 34, 32, 39] },
        { label: 'Watch time', value: '412.8K hrs', change: '+14.1%', tone: 'purple', data: [30, 35, 39, 37, 46, 49, 56] },
      ],
      revenueTrend: [
        { day: 'W1', ads: 8200, sponsors: 5100, products: 2800 },
        { day: 'W2', ads: 9400, sponsors: 6300, products: 3100 },
        { day: 'W3', ads: 8800, sponsors: 7100, products: 4200 },
        { day: 'W4', ads: 11900, sponsors: 7800, products: 5492 },
      ],
      performance: [
        { label: 'Shorts', views: 920000, revenue: 4380 },
        { label: 'Tutorials', views: 680000, revenue: 16340 },
        { label: 'Case studies', views: 410000, revenue: 12920 },
        { label: 'Reviews', views: 520000, revenue: 9420 },
        { label: 'Live replays', views: 310000, revenue: 5332 },
      ],
      audience: [
        { name: 'Returning viewers', value: 42 },
        { name: 'New viewers', value: 38 },
        { name: 'Subscribers', value: 20 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: '$7.31' },
        { label: 'Sponsor pipeline', value: '$62.4K' },
        { label: 'Membership revenue', value: '$6,384' },
      ],
      topVideos: [
        { title: 'I Built an AI Sales Team in 7 Days', views: '486,921', revenue: '$9,842', retention: '58.4%' },
        { title: 'YouTube Automation Stack for Agencies', views: '392,118', revenue: '$7,316', retention: '54.1%' },
        { title: 'Client Dashboard Walkthrough', views: '281,706', revenue: '$5,928', retention: '49.7%' },
        { title: 'How Creators Package AI Offers', views: '219,584', revenue: '$4,104', retention: '46.2%' },
      ],
    },
    'Last 90 days': {
      metrics: [
        { label: 'Estimated revenue', value: '$136,784', change: '+24.6%', tone: 'green', data: [32, 35, 41, 38, 52, 61, 70] },
        { label: 'Views', value: '7.92M', change: '+16.2%', tone: 'red', data: [44, 48, 51, 47, 64, 68, 76] },
        { label: 'Subscribers', value: '+51,873', change: '+13.5%', tone: 'blue', data: [21, 26, 29, 28, 39, 45, 52] },
        { label: 'Watch time', value: '1.18M hrs', change: '+19.7%', tone: 'purple', data: [35, 40, 43, 42, 56, 61, 72] },
      ],
      revenueTrend: [
        { day: 'Jan', ads: 23400, sponsors: 13800, products: 9100 },
        { day: 'Feb', ads: 28100, sponsors: 15400, products: 11300 },
        { day: 'Mar', ads: 31800, sponsors: 17100, products: 12784 },
      ],
      performance: [
        { label: 'Shorts', views: 2710000, revenue: 11840 },
        { label: 'Tutorials', views: 1890000, revenue: 44200 },
        { label: 'Case studies', views: 1370000, revenue: 36180 },
        { label: 'Reviews', views: 1210000, revenue: 28460 },
        { label: 'Live replays', views: 740000, revenue: 16104 },
      ],
      audience: [
        { name: 'Returning viewers', value: 46 },
        { name: 'New viewers', value: 35 },
        { name: 'Subscribers', value: 19 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: '$7.64' },
        { label: 'Sponsor pipeline', value: '$184.7K' },
        { label: 'Membership revenue', value: '$18,946' },
      ],
      topVideos: [
        { title: 'I Built an AI Sales Team in 7 Days', views: '1,284,905', revenue: '$28,614', retention: '57.8%' },
        { title: 'YouTube Automation Stack for Agencies', views: '1,031,442', revenue: '$22,906', retention: '53.9%' },
        { title: 'How We Closed 6 Creator Sponsors', views: '864,218', revenue: '$19,488', retention: '51.6%' },
        { title: 'Client Dashboard Walkthrough', views: '739,540', revenue: '$15,732', retention: '49.1%' },
      ],
    },
    'Last 365 days': {
      metrics: [
        { label: 'Estimated revenue', value: '$512,936', change: '+41.8%', tone: 'green', data: [28, 36, 44, 51, 49, 68, 87] },
        { label: 'Views', value: '31.6M', change: '+33.1%', tone: 'red', data: [31, 39, 48, 55, 52, 73, 91] },
        { label: 'Subscribers', value: '+208,491', change: '+27.4%', tone: 'blue', data: [18, 25, 34, 42, 46, 59, 74] },
        { label: 'Watch time', value: '4.92M hrs', change: '+36.6%', tone: 'purple', data: [26, 33, 45, 54, 50, 69, 86] },
      ],
      revenueTrend: [
        { day: 'Q1', ads: 74200, sponsors: 39200, products: 26400 },
        { day: 'Q2', ads: 83800, sponsors: 46100, products: 32100 },
        { day: 'Q3', ads: 96700, sponsors: 58200, products: 37900 },
        { day: 'Q4', ads: 118400, sponsors: 72400, products: 46536 },
      ],
      performance: [
        { label: 'Shorts', views: 11400000, revenue: 52680 },
        { label: 'Tutorials', views: 7800000, revenue: 164200 },
        { label: 'Case studies', views: 5100000, revenue: 119400 },
        { label: 'Reviews', views: 4400000, revenue: 101900 },
        { label: 'Live replays', views: 2900000, revenue: 74756 },
      ],
      audience: [
        { name: 'Returning viewers', value: 49 },
        { name: 'New viewers', value: 31 },
        { name: 'Subscribers', value: 20 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: '$7.92' },
        { label: 'Sponsor pipeline', value: '$426.9K' },
        { label: 'Membership revenue', value: '$74,216' },
      ],
      topVideos: [
        { title: 'I Built an AI Sales Team in 7 Days', views: '4,920,184', revenue: '$104,738', retention: '58.2%' },
        { title: 'YouTube Automation Stack for Agencies', views: '3,784,602', revenue: '$82,514', retention: '54.8%' },
        { title: 'How We Closed 6 Creator Sponsors', views: '2,986,410', revenue: '$64,128', retention: '52.4%' },
        { title: 'Creator Monetization Operating System', views: '2,412,893', revenue: '$51,906', retention: '48.9%' },
      ],
    },
    'Lifetime': {
      metrics: [
        { label: 'Estimated revenue', value: '$814,729', change: '+52.3%', tone: 'green', data: [26, 35, 44, 58, 63, 81, 96] },
        { label: 'Views', value: '48.9M', change: '+44.8%', tone: 'red', data: [28, 37, 49, 62, 59, 84, 99] },
        { label: 'Subscribers', value: '+318,704', change: '+35.6%', tone: 'blue', data: [17, 28, 37, 49, 52, 68, 83] },
        { label: 'Watch time', value: '7.84M hrs', change: '+47.1%', tone: 'purple', data: [24, 34, 48, 59, 56, 79, 94] },
      ],
      revenueTrend: [
        { day: '2023', ads: 98240, sponsors: 48218, products: 31847 },
        { day: '2024', ads: 164906, sponsors: 91284, products: 58390 },
        { day: '2025', ads: 213817, sponsors: 136420, products: 71834 },
        { day: '2026', ads: 261144, sponsors: 168392, products: 92037 },
      ],
      performance: [
        { label: 'Shorts', views: 17640000, revenue: 84291 },
        { label: 'Tutorials', views: 11930000, revenue: 256174 },
        { label: 'Case studies', views: 8070000, revenue: 188312 },
        { label: 'Reviews', views: 6840000, revenue: 161480 },
        { label: 'Live replays', views: 4420000, revenue: 124472 },
      ],
      audience: [
        { name: 'Returning viewers', value: 51 },
        { name: 'New viewers', value: 29 },
        { name: 'Subscribers', value: 20 },
      ],
      monetization: [
        { label: 'AdSense RPM', value: '$8.14' },
        { label: 'Sponsor pipeline', value: '$684.2K' },
        { label: 'Membership revenue', value: '$118,504' },
      ],
      topVideos: [
        { title: 'I Built an AI Sales Team in 7 Days', views: '7,418,902', revenue: '$162,716', retention: '58.9%' },
        { title: 'YouTube Automation Stack for Agencies', views: '5,890,247', revenue: '$128,604', retention: '55.3%' },
        { title: 'How We Closed 6 Creator Sponsors', views: '4,372,918', revenue: '$94,283', retention: '52.8%' },
        { title: 'Creator Monetization Operating System', views: '3,748,106', revenue: '$81,709', retention: '49.6%' },
      ],
    },
  },
  growth: {
    uploads: 38,
    ctr: '8.7%',
    avgViewDuration: '6:42',
    returningViewers: '1.34M',
    sponsorDeals: 14,
    contentScore: 92,
  },
};
