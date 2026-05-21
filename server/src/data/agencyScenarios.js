const colors = ['#0f8f94', '#0b6f74', '#19adb2', '#2fd1d3', '#43d2d5', '#0d5f63', '#25c6c8'];

function toISODate(date) {
  return date.toISOString().slice(0, 10);
}

function daysAgo(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return toISODate(date);
}

function mapSales(slug, rows) {
  return rows.map(([age, amount], index) => ({
    id: `${slug}-sale-${index + 1}`,
    amount,
    date: daysAgo(age),
  }));
}

function mapExpenses(slug, rows) {
  return rows.map(([age, category, amount], index) => ({
    id: `${slug}-expense-${index + 1}`,
    category,
    amount,
    note: category,
    color: colors[index % colors.length],
    date: daysAgo(age),
  }));
}

function mapInvoices(slug, rows) {
  return rows.map(([customer, amount, status, dueAge, createdAge, paidAge, deposited], index) => ({
    id: `${slug}-invoice-${index + 1}`,
    customer,
    amount,
    status,
    due_date: daysAgo(dueAge),
    created_at: daysAgo(createdAge),
    paid_date: paidAge === null ? null : daysAgo(paidAge),
    deposited,
  }));
}

const defaultSteps = [
  { id: 'capital-1', title: 'Start your application', emoji: '📝' },
  { id: 'capital-2', title: 'Submit application', emoji: '📄' },
  { id: 'capital-3', title: 'Get a decision', emoji: '📊' },
];

export const agencyScenarios = [
  {
    slug: 'sarah-launch-boutique-real-estate-spas',
    name: 'Sarah Lane Boutique AI',
    capital: '$38.7K',
    steps: [
      { id: 'capital-1', title: 'Slow 90-day ramp', emoji: '📝' },
      { id: 'capital-2', title: 'Month 4 first client', emoji: '📄' },
      { id: 'capital-3', title: 'Churn replacement', emoji: '📊' },
    ],
    metrics: { tier: 'Launch', operator: 'Sarah, 34', niche: 'Boutique real estate and luxury spas', firstClientMonth: 4, activeClients: 2, newLeads: 73, bookedCalls: 14, qualifiedMeetings: 5, conversionRate: 6.8, churnRisk: 1, stalledLeads: 9, lostDeals: 2, pendingOnboarding: 1, delayedDeposits: 1, pipelineValue: 11847, mrr: 3217, agentsDeployed: 3, followUps: 412, aeCheckins: 3, workHours: '4-7/week', note: 'Boutique real estate started slow; luxury spas added in month 6.' },
    sales: [[116, 318], [101, 467], [86, 599], [57, 714], [44, 916], [36, 791], [27, 612], [18, 493], [10, 1117], [3, 995]],
    expenses: [[112, 'Spa Lead Lists', 184], [94, 'Real Estate Data', 219], [76, 'Email Warmup', 143], [58, 'Landing Page Fixes', 327], [42, 'CRM Setup', 284], [28, 'Lead Sourcing', 392], [20, 'Ad Spend', 516], [11, 'Copy Revision', 471], [4, 'Email Automation', 437]],
    invoices: [['LuxeGlow Spa', 1487, 'paid', 23, 42, 17, true], ['Harbor Boutique Realty', 1731, 'unpaid', -9, 6, null, false], ['Cedar Spa Group', 842, 'overdue', 5, 19, null, false], ['Palm Estate Advisors', 739, 'paid', 82, 97, 75, false]],
  },
  {
    slug: 'david-launch-contractors-roofing-hvac',
    name: 'David Reed Contractor AI',
    capital: '$52.4K',
    steps: [
      { id: 'capital-1', title: 'Weak first email run', emoji: '📝' },
      { id: 'capital-2', title: 'Second sequence live', emoji: '📄' },
      { id: 'capital-3', title: 'Late-pay recovery', emoji: '📊' },
    ],
    metrics: { tier: 'Launch', operator: 'David, 42', niche: 'Roofing, HVAC, contractors', firstClientMonth: 2, activeClients: 3, newLeads: 128, bookedCalls: 21, qualifiedMeetings: 8, conversionRate: 7.4, churnRisk: 0, stalledLeads: 14, lostDeals: 3, pendingOnboarding: 1, campaignRewrites: 1, pipelineValue: 18372, mrr: 4618, agentsDeployed: 4, followUps: 731, aeCheckins: 4, workHours: '3-8/week', note: 'First HVAC campaign flopped; rewrite produced three meetings in week one.' },
    sales: [[117, 682], [103, 836], [84, 941], [66, 1094], [52, 1286], [39, 1478], [28, 723], [21, 1568], [13, 941], [5, 1386]],
    expenses: [[115, 'Roofing Lead Data', 361], [97, 'Cold Email Domains', 247], [81, 'Call Tracking', 318], [63, 'Sequence Rewrite', 526], [49, 'HVAC Campaign', 419], [27, 'Contractor Outreach', 684], [24, 'CRM Seats', 397], [15, 'Call Follow-up', 438], [6, 'Lead Lists', 472]],
    invoices: [['Apex Roofing Co.', 1849, 'paid', 46, 61, 39, true], ['Northline HVAC', 2768, 'unpaid', -12, 8, null, false], ['Carter Contractors', 1326, 'overdue', 4, 21, null, false], ['Blue Ridge Roofing', 2174, 'paid', 76, 93, 69, false], ['Metro Duct Works', 943, 'unpaid', -24, 4, null, false]],
  },
  {
    slug: 'elena-operator-education-niche-swap',
    name: 'Elena Hart Education AI',
    capital: '$84.6K',
    steps: [
      { id: 'capital-1', title: 'Five niches tested', emoji: '📝' },
      { id: 'capital-2', title: 'Two lanes paused', emoji: '📄' },
      { id: 'capital-3', title: 'Tutoring lane wins', emoji: '📊' },
    ],
    metrics: { tier: 'Operator', operator: 'Elena, 47', niche: 'Tutoring centers, music schools, special-needs tutoring', firstClientMonth: 3, activeClients: 7, newLeads: 246, bookedCalls: 42, qualifiedMeetings: 19, conversionRate: 9.3, lostClients: 1, stalledLeads: 23, lostDeals: 5, pausedCampaigns: 2, nicheSwaps: 2, pipelineValue: 42183, mrr: 10473, agentsDeployed: 8, followUps: 1684, aeCheckins: 7, workHours: '5/week now, 10-12/week early', note: 'Test prep and after-school programs underperformed; special-needs tutoring improved results.' },
    sales: [[119, 1784], [104, 2037], [88, 1793], [72, 2186], [58, 2419], [45, 2681], [31, 1864], [24, 2914], [17, 2148], [9, 3097], [2, 2314]],
    expenses: [[116, 'Niche Testing', 837], [101, 'Music School Lists', 492], [84, 'Tutoring CRM', 618], [68, 'Paused Test Prep', 943], [53, 'Special-needs Data', 734], [28, 'Email Ops', 782], [27, 'AE Review Calls', 929], [18, 'Content Rewrite', 1496], [7, 'Automation QA', 1114]],
    invoices: [['BrightStart Tutors', 2847, 'paid', 41, 59, 35, true], ['Melody House Music', 1936, 'overdue', 6, 28, null, false], ['NorthBridge Learning', 3182, 'unpaid', -16, 7, null, false], ['FocusPath Tutoring', 2419, 'paid', 74, 91, 67, true], ['KindSteps Learning', 1674, 'unpaid', -25, 3, null, false], ['Crescent Prep', 2197, 'paid', 19, 34, 13, false]],
  },
  {
    slug: 'michael-operator-mortgage-warm-network',
    name: 'Michael Stone Mortgage AI',
    capital: '$97.3K',
    steps: [
      { id: 'capital-1', title: 'Warm network sale', emoji: '📝' },
      { id: 'capital-2', title: 'LinkedIn reset', emoji: '📄' },
      { id: 'capital-3', title: 'Annual contract spike', emoji: '📊' },
    ],
    metrics: { tier: 'Operator', operator: 'Michael, 39', niche: 'Mortgage brokers, escrow and title reps', firstClientMonth: 2, activeClients: 8, newLeads: 217, bookedCalls: 38, qualifiedMeetings: 17, conversionRate: 10.8, stalledLeads: 19, lostDeals: 4, pendingOnboarding: 2, campaignRewrites: 1, pipelineValue: 58391, mrr: 12641, agentsDeployed: 9, followUps: 1437, aeCheckins: 6, workHours: '6-10/week', note: 'Warm network closed fast; first LinkedIn add-on failed and was rebuilt around referrals.' },
    sales: [[118, 2481], [106, 2876], [91, 3149], [74, 3624], [59, 4247], [43, 14876], [32, 3782], [25, 2173], [18, 3918], [11, 2547], [4, 4003]],
    expenses: [[115, 'LinkedIn Test', 1193], [98, 'Mortgage Lists', 764], [83, 'Warm Network CRM', 687], [67, 'Escrow Data', 936], [51, 'Annual Contract Admin', 1472], [28, 'Appointment Setter', 2184], [27, 'LinkedIn Relaunch', 1083], [16, 'Title Rep Outreach', 973], [6, 'Pipeline Reporting', 821]],
    invoices: [['Harbor Mortgage Group', 4187, 'paid', 45, 64, 39, true], ['Summit Title Reps', 3264, 'unpaid', -11, 7, null, false], ['Prime Escrow Network', 2879, 'overdue', 5, 24, null, false], ['Oakline Lending', 5826, 'paid', 31, 48, 25, true], ['Redwood Brokers', 1938, 'unpaid', -19, 3, null, false]],
  },
  {
    slug: 'wei-flagship-regtech-compliance-saas',
    name: 'Wei Chen RegTech AI',
    capital: '$184.2K',
    steps: [
      { id: 'capital-1', title: 'First sale month 3', emoji: '📝' },
      { id: 'capital-2', title: 'Churn recovery', emoji: '📄' },
      { id: 'capital-3', title: 'Roadmap release', emoji: '📊' },
    ],
    metrics: { tier: 'Flagship', operator: 'Wei, 31', niche: 'Regtech, AI compliance tooling, SaaS legal ops', firstClientMonth: 3, activeClients: 11, newLeads: 173, bookedCalls: 29, qualifiedMeetings: 14, conversionRate: 12.1, churnMonthRevenue: 16784, stalledLeads: 16, lostDeals: 3, churnedClients: 2, devHoursUsed: 17.5, roadmapTasks: 27, pipelineValue: 94637, mrr: 21936, agentsDeployed: 13, developerHours: 184, followUps: 914, aeCheckins: 9, workHours: '4-8/week', note: 'Two clients churned in month 8; two-week dev batching fixed wasted roadmap hours.' },
    sales: [[118, 6837], [103, 8214], [88, 7396], [72, 16784], [58, 18473], [44, 19268], [34, 20741], [27, 3892], [20, 5684], [14, 3127], [8, 6148], [2, 3085]],
    expenses: [[117, 'Compliance Research', 2186], [102, 'Dev Retainers', 3847], [86, 'Security Review', 2614], [69, 'Legal Ops Data', 1729], [54, 'Churn Save Work', 2963], [39, 'SaaS Infrastructure', 5841], [28, 'API Usage', 2938], [17, 'Model Evaluation', 3247], [6, 'Technical Support', 2749]],
    invoices: [['AuditGrid SaaS', 8217, 'paid', 41, 62, 35, true], ['ComplyNova LegalOps', 7169, 'unpaid', -14, 8, null, false], ['RegSight AI', 10582, 'overdue', 4, 27, null, false], ['PolicyFlow Labs', 6348, 'paid', 78, 96, 71, false], ['TrustLedger Ops', 4839, 'paid', 20, 36, 14, true], ['ClausePilot', 3946, 'unpaid', -25, 3, null, false]],
  },
  {
    slug: 'jessica-flagship-industrial-hvac',
    name: 'Jessica Price Industrial AI',
    capital: '$226.9K',
    steps: [
      { id: 'capital-1', title: 'Network referrals', emoji: '📝' },
      { id: 'capital-2', title: 'Refrigeration lane', emoji: '📄' },
      { id: 'capital-3', title: 'Plain-English contracts', emoji: '📊' },
    ],
    metrics: { tier: 'Flagship', operator: 'Jessica, 51', niche: 'Commercial HVAC, industrial refrigeration, facilities management', firstClientMonth: 2, activeClients: 12, newLeads: 209, bookedCalls: 33, qualifiedMeetings: 18, conversionRate: 13.6, stalledLeads: 21, lostDeals: 4, pausedCampaigns: 1, annualContracts: 3, pipelineValue: 112483, mrr: 25439, agentsDeployed: 15, followUps: 1218, aeCheckins: 11, workHours: '2-4/week', note: 'Commercial solar was dropped; industrial refrigeration became the strongest lane.' },
    sales: [[120, 9327], [104, 10864], [91, 11279], [77, 12936], [63, 13848], [46, 31746], [36, 14482], [28, 6127], [22, 4382], [15, 7064], [9, 3297], [3, 4569]],
    expenses: [[118, 'Industrial Data', 3186], [101, 'Referral Ops', 1742], [87, 'HVAC Sequences', 2647], [70, 'Facilities CRM', 2193], [55, 'Plain-English Contracts', 3974], [42, 'Annual Deal Admin', 6128], [28, 'Refrigeration Lists', 2847], [18, 'AE Check-ins', 3164], [7, 'Reporting QA', 4831]],
    invoices: [['ArcticLine Refrigeration', 12483, 'paid', 38, 56, 31, true], ['Boulder Facilities', 7469, 'unpaid', -10, 6, null, false], ['PrimeAir HVAC', 9184, 'overdue', 3, 24, null, false], ['MetroCool Industrial', 13876, 'paid', 74, 92, 68, true], ['Summit Plant Ops', 5839, 'paid', 19, 34, 12, false], ['CarrierPoint Services', 4268, 'unpaid', -26, 4, null, false]],
  },
  {
    slug: 'carlos-dominion-medical-industrial-brands',
    name: 'Carlos Rivera DualBrand AI',
    capital: '$418.5K',
    steps: [
      { id: 'capital-1', title: 'Two brands live', emoji: '📝' },
      { id: 'capital-2', title: 'Medical 2:1 lead', emoji: '📄' },
      { id: 'capital-3', title: 'Reporting reconciled', emoji: '📊' },
    ],
    metrics: { tier: 'Dominion', operator: 'Carlos, 55', niche: 'Medical and industrial brands', firstClientMonth: 4, activeClients: 19, newLeads: 581, bookedCalls: 86, qualifiedMeetings: 39, conversionRate: 14.8, stalledLeads: 48, lostDeals: 9, pendingOnboarding: 5, reconciliationIssues: 2, pipelineValue: 248916, mrr: 52781, agentsDeployed: 28, brand1Revenue: 35186, brand2Revenue: 17595, followUps: 4163, aeCheckins: 14, workHours: '5-7/week', note: 'Medical outperformed industrial by roughly 2:1; dashboard reconciliation was rocky early.' },
    sales: [[119, 12384], [105, 14726], [89, 18291], [76, 21483], [61, 24617], [48, 28639], [36, 31874], [28, 16094], [23, 9437], [17, 13182], [10, 5976], [4, 8092]],
    expenses: [[118, 'Brand Ops', 8237], [103, 'Industrial Brand Ops', 4761], [88, 'Multi-Location Outreach', 3928], [71, 'Logistics Lists', 2846], [56, 'Pipeline Sync', 5173], [41, 'PM Oversight', 6847], [28, 'Outpatient Campaigns', 6847], [18, 'CRM Infrastructure', 7384], [7, 'Pipeline QA', 8262]],
    invoices: [['MedAxis Urgent Care', 18476, 'paid', 39, 58, 32, true], ['SurgiPoint Outpatient', 22734, 'unpaid', -12, 7, null, false], ['MotionPlus Therapy', 12691, 'paid', 22, 37, 16, false], ['ForgeLine Manufacturing', 9837, 'overdue', 5, 27, null, false], ['Atlas Freight Ops', 7754, 'unpaid', -19, 4, null, false], ['NorthCool Commercial HVAC', 6348, 'paid', 74, 91, 68, true]],
  },
  {
    slug: 'emily-dominion-legal-portfolio',
    name: 'Emily Clarke Legal Portfolio AI',
    capital: '$462.8K',
    steps: [
      { id: 'capital-1', title: 'PM operated', emoji: '📝' },
      { id: 'capital-2', title: 'CTO transition dip', emoji: '📄' },
      { id: 'capital-3', title: 'Portfolio recovery', emoji: '📊' },
    ],
    metrics: { tier: 'Dominion', operator: 'Emily, 46', niche: 'Legal services network and portfolio agency operation', firstClientMonth: 2, activeClients: 21, newLeads: 493, bookedCalls: 72, qualifiedMeetings: 34, conversionRate: 15.7, transitionMonthRevenue: 44326, stalledLeads: 37, lostDeals: 7, pendingOnboarding: 4, strategyCalls: 5, pipelineValue: 271638, mrr: 56491, agentsDeployed: 31, developerHours: 216, followUps: 3927, aeCheckins: 16, workHours: '3-10/week', note: 'Portfolio-style operator with CTO/PM support; month 6 dipped during CTO parental leave.' },
    sales: [[120, 18394], [107, 21467], [94, 23681], [79, 27492], [64, 31276], [46, 44326], [34, 49618], [27, 12148], [21, 17829], [15, 6437], [9, 9241], [3, 10836]],
    expenses: [[119, 'PM Management', 7483], [102, 'Legal Network Data', 6127], [86, 'CTO Transition', 9184], [69, 'Portfolio Reporting', 4286], [54, 'Compliance Review', 3762], [39, 'Developer Cleanup', 8439], [28, 'Legal Outreach', 7846], [17, 'Strategic Review', 6927], [6, 'Client Success Ops', 10013]],
    invoices: [['Barton Legal Network', 21874, 'paid', 41, 62, 35, true], ['Clarity Counsel Group', 17463, 'unpaid', -14, 8, null, false], ['EstateBridge Law', 14829, 'overdue', 4, 24, null, false], ['Summit Probate Partners', 26843, 'paid', 72, 91, 66, false], ['NorthCourt Legal Ops', 11376, 'paid', 20, 35, 13, true], ['Portfolio Admin Desk', 9468, 'unpaid', -27, 5, null, false]],
  },
  {
    slug: 'launch-local-service-variation',
    name: 'Maya Local Service AI',
    capital: '$48.1K',
    steps: [
      { id: 'capital-1', title: 'Early operator', emoji: '📝' },
      { id: 'capital-2', title: 'Local service calls', emoji: '📄' },
      { id: 'capital-3', title: 'Follow-up tuning', emoji: '📊' },
    ],
    metrics: { tier: 'Launch Variation', niche: 'Local med spas and home service operators', firstClientMonth: 3, activeClients: 3, newLeads: 96, bookedCalls: 18, qualifiedMeetings: 7, conversionRate: 7.9, stalledLeads: 11, lostDeals: 2, pendingOnboarding: 1, pipelineValue: 14983, mrr: 4126, agentsDeployed: 4, followUps: 526, aeCheckins: 4 },
    sales: [[118, 583], [99, 746], [82, 814], [65, 932], [49, 1138], [35, 1286], [28, 718], [19, 1293], [11, 864], [4, 1251]],
    expenses: [[115, 'Local Data', 264], [96, 'Email Domains', 187], [78, 'Booking Bot', 429], [61, 'Ad Test', 516], [45, 'CRM Cleanup', 341], [31, 'Follow-up SMS', 384], [23, 'Copy Updates', 611], [13, 'Lead Verification', 729], [5, 'Support Tools', 499]],
    invoices: [['Velvet Med Spa', 1426, 'paid', 37, 55, 31, true], ['BrightFix Services', 1987, 'unpaid', -10, 6, null, false], ['Casa Clean Pros', 926, 'overdue', 6, 23, null, false], ['Oak Wellness Room', 1184, 'paid', 72, 89, 66, false]],
  },
  {
    slug: 'operator-education-real-estate-variation',
    name: 'NicheSwitch Operator AI',
    capital: '$91.7K',
    steps: [
      { id: 'capital-1', title: 'Niche test board', emoji: '📝' },
      { id: 'capital-2', title: 'Swap underperformers', emoji: '📄' },
      { id: 'capital-3', title: 'Pipeline rebuild', emoji: '📊' },
    ],
    metrics: { tier: 'Operator Variation', niche: 'Education and real estate adjacent operators', firstClientMonth: 3, activeClients: 8, newLeads: 264, bookedCalls: 47, qualifiedMeetings: 21, conversionRate: 9.8, stalledLeads: 26, lostDeals: 5, pausedCampaigns: 2, pipelineValue: 53627, mrr: 11384, agentsDeployed: 10, followUps: 1748, aeCheckins: 7 },
    sales: [[117, 2186], [103, 2479], [87, 2318], [70, 2874], [56, 3142], [43, 3491], [33, 3864], [26, 2489], [18, 3616], [10, 2247], [3, 3032]],
    expenses: [[114, 'Education Lists', 684], [97, 'Realty Adjacent Data', 739], [81, 'Paused Niche Ads', 1182], [64, 'CRM Workflow', 847], [48, 'Campaign Rewrite', 923], [35, 'Meeting Setter', 1736], [25, 'Lead QA', 1428], [15, 'Email Infrastructure', 1391], [6, 'Reporting Fixes', 1567]],
    invoices: [['Evergreen Learning Co.', 3187, 'paid', 43, 61, 36, true], ['RealtyBridge Partners', 4269, 'unpaid', -13, 7, null, false], ['Crescent Music Lab', 2194, 'overdue', 5, 27, null, false], ['Parkline Tutoring', 2847, 'paid', 76, 94, 70, false], ['Harbor Prep Studio', 1986, 'unpaid', -22, 4, null, false]],
  },
  {
    slug: 'flagship-industrial-b2b-variation',
    name: 'B2BForge Flagship AI',
    capital: '$205.6K',
    steps: [
      { id: 'capital-1', title: 'Technical buildout', emoji: '📝' },
      { id: 'capital-2', title: 'High-ticket pipeline', emoji: '📄' },
      { id: 'capital-3', title: 'Ops QA pass', emoji: '📊' },
    ],
    metrics: { tier: 'Flagship Variation', niche: 'Industrial B2B and technical service providers', firstClientMonth: 2, activeClients: 10, newLeads: 186, bookedCalls: 31, qualifiedMeetings: 16, conversionRate: 12.9, stalledLeads: 18, lostDeals: 4, devHoursUsed: 14.25, pipelineValue: 104829, mrr: 23847, agentsDeployed: 14, developerHours: 151, followUps: 1096, aeCheckins: 10 },
    sales: [[119, 7862], [104, 9137], [90, 10284], [74, 11863], [59, 12947], [44, 16428], [35, 18372], [27, 3968], [20, 6412], [13, 4973], [7, 3038], [2, 5456]],
    expenses: [[116, 'Technical Research', 2638], [99, 'Industrial Data', 3174], [84, 'Workflow Engineers', 4876], [67, 'Demo Environment', 1963], [52, 'AE Reviews', 1387], [38, 'Pipeline Ops', 2649], [28, 'QA Testing', 3226], [17, 'Cold Email Infra', 2864], [6, 'Reporting Suite', 3383]],
    invoices: [['VectorPlant Systems', 8237, 'paid', 39, 57, 33, true], ['NorthAxis Facilities', 7462, 'unpaid', -11, 7, null, false], ['RailGrid Logistics', 9384, 'overdue', 4, 25, null, false], ['PrimeMech Industrial', 6127, 'paid', 72, 89, 66, false], ['AeroCool Services', 4839, 'unpaid', -24, 5, null, false]],
  },
  {
    slug: 'dominion-two-brand-variation',
    name: 'DominionTwin Operator AI',
    capital: '$436.3K',
    steps: [
      { id: 'capital-1', title: 'Brand one scaling', emoji: '📝' },
      { id: 'capital-2', title: 'Brand two recovery', emoji: '📄' },
      { id: 'capital-3', title: 'Executive dashboard', emoji: '📊' },
    ],
    metrics: { tier: 'Dominion Variation', niche: 'Two-brand operator dashboard', firstClientMonth: 3, activeClients: 23, newLeads: 614, bookedCalls: 91, qualifiedMeetings: 42, conversionRate: 15.2, stalledLeads: 52, lostDeals: 11, pendingOnboarding: 6, pipelineValue: 286417, mrr: 53916, agentsDeployed: 33, brand1Revenue: 32974, brand2Revenue: 20942, followUps: 4826, aeCheckins: 17 },
    sales: [[120, 15384], [106, 17492], [91, 19736], [77, 23841], [62, 26837], [48, 31964], [36, 37618], [28, 14826], [23, 9847], [17, 16391], [9, 5863], [3, 6989]],
    expenses: [[118, 'Brand One Media', 7426], [101, 'Brand Two Data', 5168], [86, 'Operator Payroll', 9384], [71, 'Enterprise CRM', 4372], [55, 'Pipeline Analysts', 6287], [40, 'PM Reviews', 7163], [28, 'Automation QA', 7148], [18, 'Lead Enrichment', 7364], [7, 'Executive Reporting', 8229]],
    invoices: [['BrandOne Medical Ops', 23847, 'paid', 41, 59, 35, true], ['BrandOne Legal Desk', 18693, 'unpaid', -14, 8, null, false], ['BrandTwo Industrial', 14826, 'overdue', 5, 27, null, false], ['BrandTwo Logistics', 11937, 'paid', 77, 96, 70, false], ['Portfolio Shared Services', 9248, 'unpaid', -25, 3, null, false]],
  },
  {
    slug: 'cross-brand-operator-overview',
    name: 'Operator Portfolio Overview',
    capital: '$715.4K',
    steps: [
      { id: 'capital-1', title: 'Tier summary', emoji: '📝' },
      { id: 'capital-2', title: 'Pipeline review', emoji: '📄' },
      { id: 'capital-3', title: 'Capital allocation', emoji: '📊' },
    ],
    metrics: { tier: 'Overview', niche: 'Cross-brand operator dashboard', activeClients: 116, newLeads: 3472, bookedCalls: 526, qualifiedMeetings: 241, conversionRate: 14.3, stalledLeads: 287, lostDeals: 61, pendingOnboarding: 24, pipelineValue: 1396847, mrr: 236914, agentsDeployed: 181, developerHours: 642, followUps: 24739, aeCheckins: 83 },
    sales: [[120, 48273], [108, 53791], [94, 58462], [80, 64937], [66, 71384], [52, 79246], [39, 86317], [30, 92864], [24, 58942], [18, 43816], [11, 67214], [5, 66942]],
    expenses: [[118, 'Launch Tier Ops', 7284], [103, 'Operator Tier Ops', 14839], [87, 'Flagship Build Hours', 28746], [71, 'Dominion PM Layer', 35483], [56, 'Data Infrastructure', 12964], [42, 'Portfolio Reporting', 9837], [30, 'Client Success', 16842], [19, 'Automation QA', 36847], [8, 'Executive Reviews', 52615]],
    invoices: [['Launch Cohort Rollup', 23861, 'paid', 42, 61, 35, true], ['Operator Cohort Rollup', 47829, 'unpaid', -13, 8, null, false], ['Flagship Cohort Rollup', 82637, 'overdue', 4, 25, null, false], ['Dominion Medical Brand', 118473, 'paid', 73, 91, 66, true], ['Dominion Legal Brand', 94268, 'unpaid', -22, 5, null, false], ['Cross-brand Services', 36791, 'paid', 18, 36, 12, false]],
  },
];

export function listAgencyScenarios() {
  return agencyScenarios.map(({ slug, name, metrics }) => ({ slug, name, metrics }));
}

export function createAgencyScenario(slug = agencyScenarios[0].slug) {
  const scenario = agencyScenarios.find((item) => item.slug === slug);

  if (!scenario) {
    throw new Error(`Unknown agency scenario: ${slug}`);
  }

  return {
    settings: {
      company_name: scenario.name,
      logo_url: '',
    },
    capital_plan: {
      available: scenario.capital,
      steps: scenario.steps || defaultSteps,
    },
    agency_metrics: scenario.metrics,
    sales: mapSales(scenario.slug, scenario.sales),
    expenses: mapExpenses(scenario.slug, scenario.expenses),
    invoices: mapInvoices(scenario.slug, scenario.invoices),
  };
}
