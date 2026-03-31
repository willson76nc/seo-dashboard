/* ============================================================
   SEO INTELLIGENCE DASHBOARD — app.js
   ============================================================ */

'use strict';

// ============================================================
// DATA
// ============================================================
const APP_DATA = {
  projects: [
    {
      id: 'zealous-web',
      name: 'Zealous Web',
      domain: 'zealousweb.com',
      color: '#6366f1',
      colorLight: '#eef2ff',
      status: 'active',
      da: 42,
      pa: 38,
      monthlyTraffic: 8420,
      totalKeywords: 127,
      competitors: ['webfx.com', 'brafton.com', 'toptal.com'],
      rankingKeywords: [
        { keyword: 'wordpress development company', position: 3, volume: 2400, difficulty: 45, traffic: 1250, lastUpdated: '2026-03-01' },
        { keyword: 'hire wordpress developer', position: 2, volume: 3200, difficulty: 38, traffic: 1680, lastUpdated: '2026-03-01' },
        { keyword: 'wordpress maintenance services', position: 3, volume: 1300, difficulty: 35, traffic: 680, lastUpdated: '2026-03-01' },
        { keyword: 'laravel development company', position: 4, volume: 1200, difficulty: 41, traffic: 540, lastUpdated: '2026-03-01' },
        { keyword: 'web design and development', position: 4, volume: 6500, difficulty: 68, traffic: 2860, lastUpdated: '2026-03-01' },
        { keyword: 'custom web development services', position: 5, volume: 1800, difficulty: 52, traffic: 720, lastUpdated: '2026-03-01' },
        { keyword: 'php development company', position: 5, volume: 900, difficulty: 40, traffic: 360, lastUpdated: '2026-03-01' },
        { keyword: 'web app development company', position: 6, volume: 1900, difficulty: 55, traffic: 684, lastUpdated: '2026-03-01' },
        { keyword: 'nodejs development company', position: 6, volume: 800, difficulty: 43, traffic: 288, lastUpdated: '2026-03-01' },
        { keyword: 'react development company', position: 7, volume: 1600, difficulty: 48, traffic: 512, lastUpdated: '2026-03-01' },
        { keyword: 'mobile app development company', position: 7, volume: 5600, difficulty: 72, traffic: 1792, lastUpdated: '2026-03-01' },
        { keyword: 'frontend development services', position: 8, volume: 1100, difficulty: 46, traffic: 330, lastUpdated: '2026-03-01' },
        { keyword: 'ecommerce development agency', position: 8, volume: 2800, difficulty: 58, traffic: 840, lastUpdated: '2026-03-01' },
        { keyword: 'website redesign services', position: 9, volume: 1400, difficulty: 44, traffic: 378, lastUpdated: '2026-03-01' },
        { keyword: 'custom software development', position: 10, volume: 4500, difficulty: 65, traffic: 1125, lastUpdated: '2026-03-01' },
      ],
      paidKeywords: [
        { keyword: 'wordpress development services', adPosition: 2, cpc: 12.50, volume: 2100, competition: 'High' },
        { keyword: 'web development company usa', adPosition: 1, cpc: 18.75, volume: 3400, competition: 'High' },
        { keyword: 'hire web developer', adPosition: 3, cpc: 8.20, volume: 4500, competition: 'Medium' },
      ],
      trackedKeywords: [
        { keyword: 'wordpress development company', history: [8,7,6,5,4,3] },
        { keyword: 'hire wordpress developer', history: [6,5,4,3,3,2] },
        { keyword: 'web design and development', history: [7,6,6,5,5,4] },
        { keyword: 'react development company', history: [12,10,9,8,8,7] },
        { keyword: 'ecommerce development agency', history: [11,10,9,9,8,8] },
        { keyword: 'custom web development services', history: [9,8,7,6,6,5] },
        { keyword: 'mobile app development company', history: [10,9,9,8,8,7] },
        { keyword: 'php development company', history: [7,6,6,5,5,5] },
      ],
      savedKeywords: [
        { keyword: 'wordpress plugin development', difficulty: 38, trafficPotential: 890, status: 'saved', dateSaved: '2026-02-15' },
        { keyword: 'woocommerce development', difficulty: 42, trafficPotential: 1240, status: 'tracking', dateSaved: '2026-02-20' },
        { keyword: 'headless wordpress', difficulty: 29, trafficPotential: 680, status: 'saved', dateSaved: '2026-03-01' },
        { keyword: 'wordpress speed optimization', difficulty: 33, trafficPotential: 1100, status: 'active', dateSaved: '2026-03-10' },
        { keyword: 'react native development company', difficulty: 51, trafficPotential: 920, status: 'saved', dateSaved: '2026-03-15' },
      ],
      aiSuggestions: [
        { keyword: 'wordpress seo services', volume: 1800, difficulty: 37, score: 87 },
        { keyword: 'custom wordpress theme development', volume: 1200, difficulty: 32, score: 91 },
        { keyword: 'wordpress support services', volume: 2100, difficulty: 29, score: 94 },
        { keyword: 'magento development company', volume: 900, difficulty: 44, score: 72 },
        { keyword: 'vue js development company', volume: 700, difficulty: 38, score: 75 },
        { keyword: 'wordpress performance optimization', volume: 1400, difficulty: 31, score: 89 },
        { keyword: 'shopify development agency', volume: 2800, difficulty: 48, score: 79 },
        { keyword: 'progressive web app development', volume: 1600, difficulty: 42, score: 82 },
        { keyword: 'api development services', volume: 1900, difficulty: 45, score: 76 },
        { keyword: 'wordpress multisite development', volume: 600, difficulty: 24, score: 88 },
      ],
      competitorGap: [
        { keyword: 'wordpress consulting services', competitorRank: 2, volume: 1400, difficulty: 36, competitor: 'webfx.com' },
        { keyword: 'cms development company', competitorRank: 3, volume: 1100, difficulty: 40, competitor: 'brafton.com' },
        { keyword: 'enterprise web development', competitorRank: 4, volume: 2200, difficulty: 55, competitor: 'toptal.com' },
        { keyword: 'white label wordpress development', competitorRank: 2, volume: 800, difficulty: 28, competitor: 'webfx.com' },
        { keyword: 'wordpress migration services', competitorRank: 5, volume: 1600, difficulty: 33, competitor: 'brafton.com' },
        { keyword: 'woocommerce expert', competitorRank: 3, volume: 1900, difficulty: 41, competitor: 'toptal.com' },
      ],
      industryTrends: [
        { keyword: 'ai website development', volume: 2400, growth: 145, status: 'hot', difficulty: 38 },
        { keyword: 'no code website builder', volume: 8900, growth: 78, status: 'rising', difficulty: 52 },
        { keyword: 'webflow development services', volume: 1800, growth: 112, status: 'hot', difficulty: 35 },
        { keyword: 'jamstack development', volume: 1200, growth: 89, status: 'rising', difficulty: 40 },
        { keyword: 'headless cms development', volume: 900, growth: 67, status: 'emerging', difficulty: 32 },
        { keyword: 'web3 development company', volume: 1500, growth: 55, status: 'emerging', difficulty: 44 },
      ]
    },
    {
      id: 'nobesity',
      name: 'Nobesity',
      domain: 'nobesity.com',
      color: '#10b981',
      colorLight: '#ecfdf5',
      status: 'active',
      da: 28,
      pa: 31,
      monthlyTraffic: 3210,
      totalKeywords: 89,
      competitors: ['weightwatchers.com', 'noom.com', 'optavia.com'],
      rankingKeywords: [
        { keyword: 'clinical weight loss program', position: 3, volume: 1900, difficulty: 44, traffic: 988, lastUpdated: '2026-03-01' },
        { keyword: 'metabolic weight loss', position: 4, volume: 1800, difficulty: 39, traffic: 792, lastUpdated: '2026-03-01' },
        { keyword: 'medically supervised weight loss', position: 4, volume: 2100, difficulty: 46, traffic: 924, lastUpdated: '2026-03-01' },
        { keyword: 'non surgical weight loss', position: 5, volume: 3400, difficulty: 42, traffic: 1292, lastUpdated: '2026-03-01' },
        { keyword: 'weight loss program for obese', position: 6, volume: 2800, difficulty: 45, traffic: 896, lastUpdated: '2026-03-01' },
        { keyword: 'bariatric alternatives', position: 5, volume: 1100, difficulty: 33, traffic: 418, lastUpdated: '2026-03-01' },
        { keyword: 'non invasive weight loss treatment', position: 7, volume: 1600, difficulty: 41, traffic: 464, lastUpdated: '2026-03-01' },
        { keyword: 'prescription weight loss', position: 8, volume: 4200, difficulty: 52, traffic: 1176, lastUpdated: '2026-03-01' },
        { keyword: 'obesity treatment near me', position: 8, volume: 2200, difficulty: 38, traffic: 616, lastUpdated: '2026-03-01' },
        { keyword: 'medical weight management', position: 9, volume: 2400, difficulty: 47, traffic: 624, lastUpdated: '2026-03-01' },
        { keyword: 'obesity doctor near me', position: 10, volume: 3800, difficulty: 36, traffic: 912, lastUpdated: '2026-03-01' },
        { keyword: 'weight loss injections', position: 6, volume: 5600, difficulty: 55, traffic: 1792, lastUpdated: '2026-03-01' },
      ],
      paidKeywords: [
        { keyword: 'weight loss program near me', adPosition: 1, cpc: 6.80, volume: 5500, competition: 'High' },
        { keyword: 'obesity treatment program', adPosition: 2, cpc: 9.25, volume: 2800, competition: 'High' },
      ],
      trackedKeywords: [
        { keyword: 'non surgical weight loss', history: [9,8,7,6,6,5] },
        { keyword: 'clinical weight loss program', history: [7,6,5,4,4,3] },
        { keyword: 'obesity treatment near me', history: [12,11,10,10,9,8] },
        { keyword: 'metabolic weight loss', history: [8,7,6,5,5,4] },
        { keyword: 'weight loss injections', history: [9,8,8,7,7,6] },
        { keyword: 'bariatric alternatives', history: [8,7,6,5,5,5] },
        { keyword: 'medically supervised weight loss', history: [7,6,6,5,5,4] },
      ],
      savedKeywords: [
        { keyword: 'ozempic alternatives natural', difficulty: 28, trafficPotential: 3400, status: 'saved', dateSaved: '2026-02-10' },
        { keyword: 'glp-1 weight loss program', difficulty: 35, trafficPotential: 4800, status: 'tracking', dateSaved: '2026-02-25' },
        { keyword: 'semaglutide weight loss clinic', difficulty: 41, trafficPotential: 5600, status: 'saved', dateSaved: '2026-03-05' },
        { keyword: 'non diabetic ozempic', difficulty: 32, trafficPotential: 2900, status: 'active', dateSaved: '2026-03-12' },
      ],
      aiSuggestions: [
        { keyword: 'glp-1 agonist weight loss', volume: 4800, difficulty: 35, score: 92 },
        { keyword: 'mounjaro weight loss program', volume: 6200, difficulty: 40, score: 88 },
        { keyword: 'wegovy clinic near me', volume: 3800, difficulty: 38, score: 90 },
        { keyword: 'tirzepatide weight loss', volume: 5100, difficulty: 42, score: 86 },
        { keyword: 'non surgical fat reduction', volume: 2200, difficulty: 31, score: 93 },
        { keyword: 'medical weight loss center', volume: 4400, difficulty: 45, score: 83 },
        { keyword: 'online obesity treatment', volume: 2800, difficulty: 29, score: 95 },
        { keyword: 'bmi reduction program', volume: 1600, difficulty: 26, score: 94 },
        { keyword: 'chronic weight management', volume: 1900, difficulty: 33, score: 89 },
      ],
      competitorGap: [
        { keyword: 'weight watchers alternative', competitorRank: 2, volume: 8900, difficulty: 42, competitor: 'noom.com' },
        { keyword: 'noom vs optavia', competitorRank: 3, volume: 3200, difficulty: 38, competitor: 'optavia.com' },
        { keyword: 'calorie deficit plan', competitorRank: 4, volume: 12000, difficulty: 55, competitor: 'weightwatchers.com' },
        { keyword: 'body fat percentage reduction', competitorRank: 3, volume: 4500, difficulty: 40, competitor: 'noom.com' },
        { keyword: 'sustainable weight loss plan', competitorRank: 5, volume: 7800, difficulty: 48, competitor: 'optavia.com' },
      ],
      industryTrends: [
        { keyword: 'ozempic for weight loss non diabetic', volume: 22000, growth: 340, status: 'hot', difficulty: 45 },
        { keyword: 'glp-1 receptor agonist list', volume: 9800, growth: 220, status: 'hot', difficulty: 38 },
        { keyword: 'mounjaro vs wegovy', volume: 14000, growth: 185, status: 'hot', difficulty: 42 },
        { keyword: 'metabolic reset program', volume: 3400, growth: 95, status: 'rising', difficulty: 32 },
        { keyword: 'ai nutrition plan', volume: 5600, growth: 130, status: 'rising', difficulty: 35 },
        { keyword: 'personalized weight loss dna', volume: 2100, growth: 78, status: 'emerging', difficulty: 29 },
      ]
    },
    {
      id: 'disti',
      name: 'The Disti Corporation',
      domain: 'thedisti.com',
      color: '#f59e0b',
      colorLight: '#fffbeb',
      status: 'active',
      da: 35,
      pa: 33,
      monthlyTraffic: 2890,
      totalKeywords: 64,
      competitors: ['grainger.com', 'mscdirect.com', 'uline.com'],
      rankingKeywords: [
        { keyword: 'supply chain distribution', position: 3, volume: 1600, difficulty: 43, traffic: 832, lastUpdated: '2026-03-01' },
        { keyword: 'electronic components wholesale', position: 4, volume: 1900, difficulty: 42, traffic: 836, lastUpdated: '2026-03-01' },
        { keyword: 'b2b product distribution', position: 5, volume: 1200, difficulty: 34, traffic: 456, lastUpdated: '2026-03-01' },
        { keyword: 'distribution center services', position: 5, volume: 900, difficulty: 35, traffic: 342, lastUpdated: '2026-03-01' },
        { keyword: 'wholesale distribution services', position: 7, volume: 1800, difficulty: 38, traffic: 504, lastUpdated: '2026-03-01' },
        { keyword: 'wholesale parts supplier', position: 7, volume: 1400, difficulty: 39, traffic: 392, lastUpdated: '2026-03-01' },
        { keyword: 'product distribution company', position: 6, volume: 1500, difficulty: 40, traffic: 480, lastUpdated: '2026-03-01' },
        { keyword: 'industrial supplies distributor', position: 8, volume: 1100, difficulty: 36, traffic: 286, lastUpdated: '2026-03-01' },
        { keyword: 'bulk wholesale products', position: 10, volume: 3200, difficulty: 48, traffic: 800, lastUpdated: '2026-03-01' },
        { keyword: 'wholesale supplier usa', position: 9, volume: 2800, difficulty: 45, traffic: 700, lastUpdated: '2026-03-01' },
        { keyword: 'value added reseller', position: 6, volume: 1300, difficulty: 37, traffic: 416, lastUpdated: '2026-03-01' },
      ],
      paidKeywords: [
        { keyword: 'wholesale electronics supplier', adPosition: 2, cpc: 4.50, volume: 2900, competition: 'Medium' },
        { keyword: 'b2b wholesale distribution', adPosition: 1, cpc: 7.20, volume: 1600, competition: 'Medium' },
        { keyword: 'industrial parts wholesale', adPosition: 3, cpc: 3.80, volume: 1900, competition: 'Low' },
      ],
      trackedKeywords: [
        { keyword: 'supply chain distribution', history: [7,6,5,4,4,3] },
        { keyword: 'electronic components wholesale', history: [8,7,6,5,5,4] },
        { keyword: 'wholesale distribution services', history: [10,9,9,8,8,7] },
        { keyword: 'b2b product distribution', history: [8,7,7,6,6,5] },
        { keyword: 'product distribution company', history: [9,8,7,7,7,6] },
        { keyword: 'value added reseller', history: [9,8,8,7,7,6] },
      ],
      savedKeywords: [
        { keyword: 'authorized distributor program', difficulty: 31, trafficPotential: 920, status: 'saved', dateSaved: '2026-02-18' },
        { keyword: 'technology distribution partner', difficulty: 36, trafficPotential: 1100, status: 'tracking', dateSaved: '2026-03-02' },
        { keyword: 'wholesale marketplace b2b', difficulty: 44, trafficPotential: 1800, status: 'saved', dateSaved: '2026-03-08' },
        { keyword: 'global distribution network', difficulty: 38, trafficPotential: 1400, status: 'active', dateSaved: '2026-03-20' },
      ],
      aiSuggestions: [
        { keyword: 'electronics distribution company', volume: 1600, difficulty: 36, score: 88 },
        { keyword: 'tier 1 distribution partner', volume: 900, difficulty: 28, score: 92 },
        { keyword: 'reseller program technology', volume: 1400, difficulty: 33, score: 90 },
        { keyword: 'bulk electronics supplier', volume: 2100, difficulty: 40, score: 84 },
        { keyword: 'wholesale it products', volume: 1800, difficulty: 37, score: 87 },
        { keyword: 'hardware distributor usa', volume: 1200, difficulty: 32, score: 89 },
        { keyword: 'network equipment distributor', volume: 800, difficulty: 27, score: 91 },
        { keyword: 'software licensing distributor', volume: 1100, difficulty: 34, score: 86 },
      ],
      competitorGap: [
        { keyword: 'industrial equipment wholesale', competitorRank: 2, volume: 2800, difficulty: 42, competitor: 'grainger.com' },
        { keyword: 'mro supplies distributor', competitorRank: 3, volume: 1600, difficulty: 38, competitor: 'mscdirect.com' },
        { keyword: 'packaging supplies wholesale', competitorRank: 4, volume: 4500, difficulty: 45, competitor: 'uline.com' },
        { keyword: 'safety equipment distributor', competitorRank: 2, volume: 2100, difficulty: 39, competitor: 'grainger.com' },
        { keyword: 'janitorial supplies wholesale', competitorRank: 5, volume: 3200, difficulty: 44, competitor: 'uline.com' },
      ],
      industryTrends: [
        { keyword: 'ai supply chain optimization', volume: 3400, growth: 120, status: 'hot', difficulty: 40 },
        { keyword: 'sustainable distribution', volume: 2800, growth: 88, status: 'rising', difficulty: 36 },
        { keyword: 'same day b2b delivery', volume: 4200, growth: 95, status: 'rising', difficulty: 42 },
        { keyword: 'dropshipping wholesale supplier', volume: 12000, growth: 65, status: 'rising', difficulty: 52 },
        { keyword: 'direct to consumer distribution', volume: 1800, growth: 78, status: 'emerging', difficulty: 35 },
        { keyword: 'blockchain supply chain', volume: 2200, growth: 55, status: 'emerging', difficulty: 38 },
      ]
    }
  ]
};

// ============================================================
// STATE
// ============================================================
const state = {
  currentPage: 'home',
  selectedProjectId: {
    keywords: 'zealous-web',
    research: 'zealous-web',
    tracking: 'zealous-web',
    library: 'zealous-web'
  },
  trackingPeriod: 6,
  sortState: {},
  selectedKeywords: [],
  positionChart: null,
  keywordsCurrentTab: 'ranking',
  researchCurrentTab: 'ahrefs-suggest'
};

const MONTHS_6 = ['Oct 2025','Nov 2025','Dec 2025','Jan 2026','Feb 2026','Mar 2026'];
const MONTHS_3 = ['Jan 2026','Feb 2026','Mar 2026'];
const MONTHS_1 = ['Mar 2026'];

const CHART_COLORS = [
  '#6366f1','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6','#ec4899','#14b8a6','#f97316','#06b6d4'
];

// ============================================================
// UTILITY HELPERS
// ============================================================
function getProject(id) {
  return APP_DATA.projects.find(p => p.id === id);
}

function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getDiffClass(d) {
  if (d <= 30) return 'easy';
  if (d <= 60) return 'medium';
  return 'hard';
}

function getPosClass(p) {
  if (p <= 3) return 'pos-top3';
  if (p <= 10) return 'pos-mid';
  return 'pos-low';
}

function calcOpportunityScore(volume, difficulty) {
  const normalizedVolume = Math.min(volume / 100, 100);
  const difficultyFactor = Math.max(0, (100 - difficulty) / 100);
  const score = Math.round(normalizedVolume * difficultyFactor);
  return Math.min(99, Math.max(10, score));
}

function getOpportunityLevel(score) {
  if (score >= 80) return 'high';
  if (score >= 55) return 'medium';
  return 'low';
}

function difficultyBar(difficulty) {
  const cls = getDiffClass(difficulty);
  return `<div class="diff-bar-wrap">
    <div class="diff-bar"><div class="diff-bar-fill ${cls}" style="width:${difficulty}%"></div></div>
    <span class="diff-num ${cls}">${difficulty}</span>
  </div>`;
}

function opportunityBadge(level) {
  const icons = { high: 'fa-circle-up', medium: 'fa-circle-half-stroke', low: 'fa-circle-down' };
  const labels = { high: 'High', medium: 'Medium', low: 'Low' };
  return `<span class="badge badge-${level}"><i class="fa-solid ${icons[level]}"></i> ${labels[level]}</span>`;
}

function trendStatusBadge(status) {
  const map = {
    hot: '<span class="badge badge-hot"><i class="fa-solid fa-fire"></i> Hot</span>',
    rising: '<span class="badge badge-rising"><i class="fa-solid fa-arrow-trend-up"></i> Rising</span>',
    emerging: '<span class="badge badge-emerging"><i class="fa-solid fa-bolt"></i> Emerging</span>'
  };
  return map[status] || status;
}

function aiScoreBadge(score) {
  const cls = score >= 80 ? 'score-high' : score >= 60 ? 'score-mid' : 'score-low';
  return `<span class="ai-score ${cls}"><i class="fa-solid fa-robot"></i> ${score}</span>`;
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const iconMap = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info',
    warning: 'fa-triangle-exclamation'
  };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${iconMap[type] || iconMap.info} toast-icon"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 320);
  }, 3200);
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(page) {
  state.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  const navEl = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  const labels = {
    home: 'Project Overview',
    keywords: 'Keywords by Project',
    research: 'Keyword Research',
    tracking: 'Tracking & Analytics',
    library: 'Keyword Library'
  };
  document.getElementById('pageBreadcrumb').textContent = labels[page] || page;

  switch (page) {
    case 'home': renderHome(); break;
    case 'keywords': renderKeywords(state.selectedProjectId.keywords); break;
    case 'research': renderResearch(state.selectedProjectId.research); break;
    case 'tracking': renderTracking(state.selectedProjectId.tracking); break;
    case 'library': renderLibrary(state.selectedProjectId.library); break;
  }
}

// ============================================================
// POPULATE ALL PROJECT SELECTORS
// ============================================================
function populateSelectors() {
  const selectors = ['keywordsProjectSelect','researchProjectSelect','trackingProjectSelect','libraryProjectSelect','modalProjectSelect'];
  selectors.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = APP_DATA.projects.map(p =>
      `<option value="${p.id}">${p.name}</option>`
    ).join('');
  });
}

// ============================================================
// PAGE 1: HOME
// ============================================================
function renderHome() {
  renderHomeStats();
  renderProjectCards();
}

function renderHomeStats() {
  const totalTraffic = APP_DATA.projects.reduce((s, p) => s + p.monthlyTraffic, 0);
  const totalKeywords = APP_DATA.projects.reduce((s, p) => s + p.totalKeywords, 0);
  const avgDA = Math.round(APP_DATA.projects.reduce((s, p) => s + p.da, 0) / APP_DATA.projects.length);
  const totalSaved = APP_DATA.projects.reduce((s, p) => s + p.savedKeywords.length, 0);

  const stats = [
    { icon: 'fa-layer-group', color: '#6366f1', bg: '#eef2ff', label: 'Active Projects', value: '3', change: '', changeDir: '' },
    { icon: 'fa-chart-line', color: '#10b981', bg: '#ecfdf5', label: 'Total Monthly Traffic', value: formatNum(totalTraffic), change: '+12.4%', changeDir: 'up' },
    { icon: 'fa-key', color: '#f59e0b', bg: '#fffbeb', label: 'Total Keywords', value: totalKeywords, change: '+18 this month', changeDir: 'up' },
    { icon: 'fa-shield-halved', color: '#3b82f6', bg: '#eff6ff', label: 'Avg. Domain Authority', value: avgDA, change: '+2 pts', changeDir: 'up' },
    { icon: 'fa-bookmark', color: '#8b5cf6', bg: '#f5f3ff', label: 'Saved Keywords', value: totalSaved, change: '', changeDir: '' },
  ];

  document.getElementById('homeStats').innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-icon" style="background:${s.bg}; color:${s.color}">
        <i class="fa-solid ${s.icon}"></i>
      </div>
      <div class="stat-info">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
        ${s.change ? `<div class="stat-change ${s.changeDir}"><i class="fa-solid fa-arrow-${s.changeDir}"></i> ${s.change}</div>` : ''}
      </div>
    </div>
  `).join('');
}

function renderProjectCards() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = APP_DATA.projects.map(p => {
    const topKeywords = p.rankingKeywords.filter(k => k.position <= 3).length;
    const savedCount = p.savedKeywords.length;
    const trackedCount = p.trackedKeywords.length;
    return `
    <div class="project-card" data-project="${p.id}">
      <div class="project-card-top" style="border-top: 4px solid ${p.color}">
        <div class="project-card-header">
          <div>
            <div class="project-card-title">${p.name}</div>
            <div class="project-card-domain"><i class="fa-solid fa-globe" style="font-size:11px;margin-right:4px;color:${p.color}"></i>${p.domain}</div>
          </div>
          <span class="project-status-badge ${p.status}">${p.status.charAt(0).toUpperCase() + p.status.slice(1)}</span>
        </div>
      </div>
      <div class="project-metrics">
        <div class="project-metric">
          <div class="project-metric-label">Monthly Traffic</div>
          <div class="project-metric-value" style="color:${p.color}">${formatNum(p.monthlyTraffic)}</div>
          <div class="project-metric-sub">est. organic visits</div>
        </div>
        <div class="project-metric">
          <div class="project-metric-label">Total Keywords</div>
          <div class="project-metric-value">${p.totalKeywords}</div>
          <div class="project-metric-sub">${topKeywords} in top 3</div>
        </div>
        <div class="project-metric">
          <div class="project-metric-label">Domain Authority</div>
          <div class="project-metric-value">${p.da}</div>
          <div class="project-metric-sub">PA: ${p.pa}</div>
        </div>
        <div class="project-metric">
          <div class="project-metric-label">Tracked / Saved</div>
          <div class="project-metric-value">${trackedCount} / ${savedCount}</div>
          <div class="project-metric-sub">keywords</div>
        </div>
      </div>
      <div class="project-card-footer">
        <button class="btn btn-secondary btn-sm" onclick="goToProjectKeywords('${p.id}')"><i class="fa-solid fa-key"></i> Keywords</button>
        <button class="btn btn-secondary btn-sm" onclick="goToProjectTracking('${p.id}')"><i class="fa-solid fa-chart-mixed"></i> Tracking</button>
        <button class="btn btn-primary btn-sm" onclick="goToProjectResearch('${p.id}')"><i class="fa-solid fa-magnifying-glass-chart"></i> Research</button>
      </div>
    </div>`;
  }).join('');
}

function goToProjectKeywords(id) {
  state.selectedProjectId.keywords = id;
  navigateTo('keywords');
  document.getElementById('keywordsProjectSelect').value = id;
}

function goToProjectTracking(id) {
  state.selectedProjectId.tracking = id;
  navigateTo('tracking');
  document.getElementById('trackingProjectSelect').value = id;
}

function goToProjectResearch(id) {
  state.selectedProjectId.research = id;
  navigateTo('research');
  document.getElementById('researchProjectSelect').value = id;
}

// ============================================================
// PAGE 2: KEYWORDS BY PROJECT
// ============================================================
function renderKeywords(projectId) {
  const project = getProject(projectId);
  if (!project) return;
  renderRankingTable(project);
  renderOrganicTable(project);
  renderPaidTable(project);
}

function renderRankingTable(project) {
  const body = document.getElementById('rankingTableBody');
  const maxTraffic = Math.max(...project.rankingKeywords.map(k => k.traffic));
  body.innerHTML = project.rankingKeywords.map(k => {
    const pct = Math.round((k.traffic / maxTraffic) * 100);
    const oppScore = calcOpportunityScore(k.volume, k.difficulty);
    const oppLevel = getOpportunityLevel(oppScore);
    return `
    <tr>
      <td class="keyword-cell">${k.keyword}</td>
      <td><span class="pos-badge ${getPosClass(k.position)}">#${k.position}</span></td>
      <td class="vol-cell">${formatNum(k.volume)}</td>
      <td>${difficultyBar(k.difficulty)}</td>
      <td>
        <div class="traffic-bar-wrap">
          <div class="traffic-bar"><div class="traffic-bar-fill" style="width:${pct}%"></div></div>
          <span style="font-weight:600;font-size:12.5px;white-space:nowrap">${formatNum(k.traffic)}</span>
        </div>
      </td>
      <td style="color:var(--text-muted);font-size:12.5px">${formatDate(k.lastUpdated)}</td>
      <td>
        <div class="table-actions">
          <button class="btn-table" onclick="addToTrackingFromTable('${project.id}','${k.keyword}')"><i class="fa-solid fa-radar"></i> Track</button>
          <button class="btn-table btn-table-success" onclick="saveKeywordFromTable('${project.id}','${k.keyword}',${k.difficulty},${k.traffic})">${opportunityBadge(oppLevel).replace('</span>','')}</span></button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function renderOrganicTable(project) {
  const body = document.getElementById('organicTableBody');
  const totalTraffic = project.rankingKeywords.reduce((s, k) => s + k.traffic, 0);
  body.innerHTML = project.rankingKeywords.map(k => {
    const share = totalTraffic > 0 ? Math.round((k.traffic / totalTraffic) * 100) : 0;
    const prev = k.position + Math.round((Math.random() - 0.4) * 2);
    const trendDiff = prev - k.position;
    let trendHtml;
    if (trendDiff > 0) trendHtml = `<span class="trend-up"><i class="fa-solid fa-arrow-up"></i> +${trendDiff}</span>`;
    else if (trendDiff < 0) trendHtml = `<span class="trend-down"><i class="fa-solid fa-arrow-down"></i> ${trendDiff}</span>`;
    else trendHtml = `<span class="trend-stable"><i class="fa-solid fa-minus"></i></span>`;
    return `
    <tr>
      <td class="keyword-cell">${k.keyword}</td>
      <td><span class="pos-badge ${getPosClass(k.position)}">#${k.position}</span></td>
      <td class="vol-cell" style="color:var(--primary)">${formatNum(k.traffic)}</td>
      <td>${formatNum(k.volume)}</td>
      <td>
        <div class="share-bar">
          <div class="share-bar-track"><div class="share-bar-fill" style="width:${Math.min(share * 3, 100)}%"></div></div>
          <span class="share-pct">${share}%</span>
        </div>
      </td>
      <td>${trendHtml}</td>
    </tr>`;
  }).join('');
}

function renderPaidTable(project) {
  const body = document.getElementById('paidTableBody');
  if (!project.paidKeywords || project.paidKeywords.length === 0) {
    body.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="fa-solid fa-dollar-sign"></i><p>No paid keywords found for this project.</p></div></td></tr>`;
    return;
  }
  body.innerHTML = project.paidKeywords.map(k => {
    const compCls = k.competition === 'High' ? 'comp-high' : k.competition === 'Medium' ? 'comp-medium' : 'comp-low';
    return `
    <tr>
      <td class="keyword-cell">${k.keyword}</td>
      <td><span class="pos-badge ${getPosClass(k.adPosition)}">#${k.adPosition}</span></td>
      <td class="cpc-badge">$${k.cpc.toFixed(2)}</td>
      <td>${formatNum(k.volume)}</td>
      <td><span class="${compCls}">${k.competition}</span></td>
      <td><span class="badge badge-active">Active</span></td>
    </tr>`;
  }).join('');
}

function filterRankingTable(project) {
  const searchVal = document.getElementById('rankingSearch').value.toLowerCase();
  const posFilter = document.getElementById('positionFilter').value;
  const diffFilter = document.getElementById('diffFilter').value;
  const body = document.getElementById('rankingTableBody');

  const rows = body.querySelectorAll('tr');
  project.rankingKeywords.forEach((k, i) => {
    const row = rows[i];
    if (!row) return;
    let show = true;
    if (searchVal && !k.keyword.toLowerCase().includes(searchVal)) show = false;
    if (posFilter) {
      const [min, max] = posFilter.split('-').map(Number);
      if (k.position < min || k.position > max) show = false;
    }
    if (diffFilter) {
      if (diffFilter === 'easy' && k.difficulty > 30) show = false;
      if (diffFilter === 'medium' && (k.difficulty < 31 || k.difficulty > 60)) show = false;
      if (diffFilter === 'hard' && k.difficulty < 61) show = false;
    }
    row.style.display = show ? '' : 'none';
  });
}

// ============================================================
// PAGE 3: KEYWORD RESEARCH
// ============================================================
function renderResearch(projectId) {
  const project = getProject(projectId);
  if (!project) return;
  renderAISuggestions(project);
  renderCompetitorGap(project);
  renderIndustryTrends(project);
}

function renderAISuggestions(project) {
  const body = document.getElementById('suggestTableBody');
  body.innerHTML = project.aiSuggestions.map((s, idx) => {
    const oppLevel = getOpportunityLevel(s.score);
    return `
    <tr>
      <td><input type="checkbox" class="suggest-check" data-keyword="${s.keyword}" data-idx="${idx}" onchange="updateSelectedCount()"></td>
      <td class="keyword-cell">${s.keyword}</td>
      <td>${formatNum(s.volume)}</td>
      <td>${difficultyBar(s.difficulty)}</td>
      <td>${aiScoreBadge(s.score)}</td>
      <td>${opportunityBadge(oppLevel)}</td>
      <td>
        <div class="table-actions">
          <button class="btn-table btn-table-success" onclick="quickSaveKeyword('${project.id}','${s.keyword}',${s.difficulty},${s.volume})"><i class="fa-solid fa-bookmark"></i> Save</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function renderCompetitorGap(project) {
  const header = document.getElementById('competitorHeader');
  header.innerHTML = project.competitors.map(c => `
    <div class="competitor-chip">
      <i class="fa-solid fa-chart-bar"></i>
      <span>${c}</span>
    </div>`).join('');

  const body = document.getElementById('gapTableBody');
  body.innerHTML = project.competitorGap.map((g, idx) => {
    const oppScore = calcOpportunityScore(g.volume, g.difficulty);
    const oppLevel = getOpportunityLevel(oppScore);
    return `
    <tr>
      <td><input type="checkbox" class="gap-check" data-keyword="${g.keyword}" onchange="updateSelectedCount()"></td>
      <td class="keyword-cell">${g.keyword}<small>via ${g.competitor}</small></td>
      <td><span class="pos-badge ${getPosClass(g.competitorRank)}">#${g.competitorRank}</span></td>
      <td>${formatNum(g.volume)}</td>
      <td>${difficultyBar(g.difficulty)}</td>
      <td>${opportunityBadge(oppLevel)}</td>
      <td>
        <div class="table-actions">
          <button class="btn-table btn-table-success" onclick="quickSaveKeyword('${project.id}','${g.keyword}',${g.difficulty},${g.volume})"><i class="fa-solid fa-bookmark"></i> Save</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function renderIndustryTrends(project) {
  const rising = project.industryTrends.filter(t => t.status === 'rising').length;
  const hot = project.industryTrends.filter(t => t.status === 'hot').length;
  const emerging = project.industryTrends.filter(t => t.status === 'emerging').length;

  document.getElementById('trendingCount').textContent = rising;
  document.getElementById('hotCount').textContent = hot;
  document.getElementById('emergingCount').textContent = emerging;

  const body = document.getElementById('trendsTableBody');
  body.innerHTML = project.industryTrends.map((t, idx) => {
    const growthCls = t.growth >= 100 ? 'hot-growth' : 'positive';
    return `
    <tr>
      <td><input type="checkbox" class="trend-check" data-keyword="${t.keyword}" onchange="updateSelectedCount()"></td>
      <td class="keyword-cell">${t.keyword}</td>
      <td>${formatNum(t.volume)}</td>
      <td><span class="growth-badge ${growthCls}"><i class="fa-solid fa-arrow-trend-up"></i> +${t.growth}%</span></td>
      <td>${trendStatusBadge(t.status)}</td>
      <td>${difficultyBar(t.difficulty)}</td>
      <td>
        <div class="table-actions">
          <button class="btn-table btn-table-success" onclick="quickSaveKeyword('${project.id}','${t.keyword}',${t.difficulty},${t.volume})"><i class="fa-solid fa-bookmark"></i> Save</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function updateSelectedCount() {
  const checks = document.querySelectorAll('.suggest-check:checked, .gap-check:checked, .trend-check:checked');
  const count = checks.length;
  document.getElementById('selectedCount').textContent = count;
  state.selectedKeywords = Array.from(checks).map(c => c.dataset.keyword);
}

function runAiScan() {
  const bar = document.getElementById('aiScanBar');
  const fill = document.getElementById('aiScanFill');
  bar.style.display = 'block';
  fill.style.width = '0%';

  const projectId = state.selectedProjectId.research;
  const project = getProject(projectId);

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 8 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(() => {
        bar.style.display = 'none';
        fill.style.width = '0%';
        renderAISuggestions(project);
        showToast('AI scan complete! Recommendations updated.', 'success');
      }, 500);
    }
    fill.style.width = progress + '%';
  }, 80);
}

// ============================================================
// SAVE MODAL
// ============================================================
function openSaveModal(keywords) {
  if (!keywords || keywords.length === 0) {
    showToast('Please select at least one keyword to save.', 'warning');
    return;
  }
  const listEl = document.getElementById('modalKeywordList');
  listEl.innerHTML = keywords.map(k => `<span class="modal-keyword-tag">${k}</span>`).join('');
  const modal = document.getElementById('saveModal');
  modal.classList.add('open');

  const select = document.getElementById('modalProjectSelect');
  select.value = state.selectedProjectId.research;
}

function closeSaveModal() {
  document.getElementById('saveModal').classList.remove('open');
}

function confirmSaveKeywords() {
  const projectId = document.getElementById('modalProjectSelect').value;
  const project = getProject(projectId);
  if (!project) return;

  const keywords = state.selectedKeywords;
  let added = 0;
  keywords.forEach(kw => {
    const exists = project.savedKeywords.some(s => s.keyword === kw);
    if (!exists) {
      project.savedKeywords.push({
        keyword: kw,
        difficulty: Math.floor(Math.random() * 40) + 20,
        trafficPotential: Math.floor(Math.random() * 3000) + 500,
        status: 'saved',
        dateSaved: new Date().toISOString().split('T')[0]
      });
      added++;
    }
  });

  closeSaveModal();
  state.selectedKeywords = [];
  document.getElementById('selectedCount').textContent = '0';
  document.querySelectorAll('.suggest-check, .gap-check, .trend-check').forEach(c => c.checked = false);
  document.getElementById('selectAllSuggest').checked = false;

  showToast(`${added} keyword${added !== 1 ? 's' : ''} saved to ${project.name}!`, 'success');
}

function quickSaveKeyword(projectId, keyword, difficulty, volume) {
  const project = getProject(projectId);
  if (!project) return;
  const exists = project.savedKeywords.some(s => s.keyword === keyword);
  if (exists) {
    showToast(`"${keyword}" is already in your library.`, 'info');
    return;
  }
  project.savedKeywords.push({
    keyword,
    difficulty,
    trafficPotential: volume,
    status: 'saved',
    dateSaved: new Date().toISOString().split('T')[0]
  });
  showToast(`"${keyword}" saved to ${project.name} library!`, 'success');
}

// ============================================================
// PAGE 4: TRACKING & ANALYTICS
// ============================================================
function renderTracking(projectId) {
  const project = getProject(projectId);
  if (!project) return;

  renderTrackedChips(project);
  updateTrackingLimitBadge(project);
  renderPositionChart(project, state.trackingPeriod);
  renderPositionHistoryTable(project, state.trackingPeriod);
  renderAnalyticsCards(project);
  renderAlerts(project);
}

function renderTrackedChips(project) {
  const container = document.getElementById('trackedChips');
  if (project.trackedKeywords.length === 0) {
    container.innerHTML = `<span style="color:var(--text-muted);font-size:13px">No keywords tracked yet. Add keywords below or auto-populate from rankings.</span>`;
    return;
  }
  container.innerHTML = project.trackedKeywords.map((tk, idx) => `
    <div class="tracked-chip">
      <span>${tk.keyword}</span>
      <button class="tracked-chip-remove" title="Remove" onclick="removeTrackedKeyword('${project.id}', ${idx})">
        <i class="fa-solid fa-times"></i>
      </button>
    </div>`).join('');
}

function updateTrackingLimitBadge(project) {
  document.getElementById('trackingLimitBadge').textContent = `${project.trackedKeywords.length}/10 Keywords`;
}

function removeTrackedKeyword(projectId, idx) {
  const project = getProject(projectId);
  if (!project) return;
  const removed = project.trackedKeywords.splice(idx, 1);
  showToast(`"${removed[0].keyword}" removed from tracking.`, 'info');
  renderTracking(projectId);
}

function addTrackKeyword(projectId) {
  const input = document.getElementById('trackKeywordInput');
  const kw = input.value.trim();
  if (!kw) { showToast('Please enter a keyword.', 'warning'); return; }
  const project = getProject(projectId);
  if (!project) return;
  if (project.trackedKeywords.length >= 10) {
    showToast('Tracking limit reached (10 keywords max).', 'error');
    return;
  }
  if (project.trackedKeywords.some(t => t.keyword.toLowerCase() === kw.toLowerCase())) {
    showToast(`"${kw}" is already being tracked.`, 'info');
    return;
  }
  project.trackedKeywords.push({
    keyword: kw,
    history: [
      Math.floor(Math.random() * 10) + 5,
      Math.floor(Math.random() * 10) + 4,
      Math.floor(Math.random() * 9) + 4,
      Math.floor(Math.random() * 8) + 3,
      Math.floor(Math.random() * 7) + 3,
      Math.floor(Math.random() * 6) + 2
    ]
  });
  input.value = '';
  showToast(`"${kw}" added to tracking!`, 'success');
  renderTracking(projectId);
}

function autoPopulateTracking(projectId) {
  const project = getProject(projectId);
  if (!project) return;
  const slots = 10 - project.trackedKeywords.length;
  if (slots <= 0) { showToast('Tracking limit reached (10 keywords max).', 'error'); return; }
  const top5 = project.rankingKeywords
    .sort((a, b) => a.position - b.position)
    .slice(0, 5);
  let added = 0;
  top5.forEach(k => {
    if (project.trackedKeywords.length >= 10) return;
    if (!project.trackedKeywords.some(t => t.keyword === k.keyword)) {
      project.trackedKeywords.push({
        keyword: k.keyword,
        history: [k.position + 5, k.position + 4, k.position + 3, k.position + 2, k.position + 1, k.position]
      });
      added++;
    }
  });
  if (added > 0) {
    showToast(`${added} keyword${added !== 1 ? 's' : ''} added from top rankings!`, 'success');
    renderTracking(projectId);
  } else {
    showToast('All top keywords are already tracked.', 'info');
  }
}

function addToTrackingFromTable(projectId, keyword) {
  const project = getProject(projectId);
  if (!project) return;
  if (project.trackedKeywords.length >= 10) {
    showToast('Tracking limit reached (10 keywords max).', 'error');
    return;
  }
  if (project.trackedKeywords.some(t => t.keyword === keyword)) {
    showToast(`"${keyword}" is already tracked.`, 'info');
    return;
  }
  const kData = project.rankingKeywords.find(k => k.keyword === keyword);
  const basePos = kData ? kData.position : Math.floor(Math.random() * 8) + 3;
  project.trackedKeywords.push({
    keyword,
    history: [basePos + 5, basePos + 4, basePos + 3, basePos + 2, basePos + 1, basePos]
  });
  showToast(`"${keyword}" added to tracking!`, 'success');
  if (state.currentPage === 'tracking') renderTracking(projectId);
}

function saveKeywordFromTable(projectId, keyword, difficulty, traffic) {
  quickSaveKeyword(projectId, keyword, difficulty, traffic);
}

// ============================================================
// POSITION CHART
// ============================================================
function renderPositionChart(project, period) {
  const canvas = document.getElementById('positionChart');
  const ctx = canvas.getContext('2d');

  const months = period === 1 ? MONTHS_1 : period === 3 ? MONTHS_3 : MONTHS_6;
  const sliceStart = period === 1 ? 5 : period === 3 ? 3 : 0;

  const datasets = project.trackedKeywords.map((tk, i) => ({
    label: tk.keyword,
    data: tk.history.slice(sliceStart),
    borderColor: CHART_COLORS[i % CHART_COLORS.length],
    backgroundColor: CHART_COLORS[i % CHART_COLORS.length] + '22',
    tension: 0.4,
    pointRadius: 5,
    pointHoverRadius: 7,
    borderWidth: 2.5,
    fill: false,
    pointBackgroundColor: CHART_COLORS[i % CHART_COLORS.length],
    pointBorderColor: '#fff',
    pointBorderWidth: 2
  }));

  if (state.positionChart) {
    state.positionChart.destroy();
  }

  state.positionChart = new Chart(ctx, {
    type: 'line',
    data: { labels: months, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            boxHeight: 12,
            borderRadius: 3,
            padding: 12,
            font: { size: 11 },
            color: '#64748b'
          }
        },
        tooltip: {
          backgroundColor: '#1e293b',
          titleColor: '#f1f5f9',
          bodyColor: '#94a3b8',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: #${ctx.parsed.y}`
          }
        }
      },
      scales: {
        y: {
          reverse: true,
          min: 1,
          title: { display: true, text: 'Position (lower = better)', color: '#64748b', font: { size: 12 } },
          grid: { color: '#f1f5f9' },
          ticks: { color: '#94a3b8', font: { size: 11 }, stepSize: 1 }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8', font: { size: 11 } }
        }
      }
    }
  });
}

// ============================================================
// POSITION HISTORY TABLE
// ============================================================
function renderPositionHistoryTable(project, period) {
  const sliceStart = period === 1 ? 5 : period === 3 ? 3 : 0;
  const months = period === 1 ? MONTHS_1 : period === 3 ? MONTHS_3 : MONTHS_6;

  const head = document.getElementById('positionHistoryHead');
  const body = document.getElementById('positionHistoryBody');

  head.innerHTML = `<tr>
    <th>Keyword</th>
    ${months.map(m => `<th>${m}</th>`).join('')}
    <th>Change</th>
  </tr>`;

  body.innerHTML = project.trackedKeywords.map(tk => {
    const hist = tk.history.slice(sliceStart);
    const cells = hist.map((pos, i) => {
      if (i === 0) return `<td><span class="pos-badge ${getPosClass(pos)}">#${pos}</span></td>`;
      const prev = hist[i - 1];
      const diff = prev - pos; // positive = improved (lower position number)
      let cls = '', arrow = '';
      if (diff > 0) { cls = 'pos-improved'; arrow = `<i class="fa-solid fa-arrow-up"></i> +${diff}`; }
      else if (diff < 0) { cls = 'pos-declined'; arrow = `<i class="fa-solid fa-arrow-down"></i> ${diff}`; }
      else { cls = 'pos-stable'; arrow = '<i class="fa-solid fa-minus"></i>'; }
      return `<td><span class="pos-badge ${getPosClass(pos)}">#${pos}</span> <span class="${cls}" style="font-size:11px">${arrow}</span></td>`;
    });

    const first = hist[0];
    const last = hist[hist.length - 1];
    const overallDiff = first - last;
    let overallHtml;
    if (overallDiff > 0) overallHtml = `<span class="pos-improved"><i class="fa-solid fa-arrow-trend-up"></i> +${overallDiff} positions</span>`;
    else if (overallDiff < 0) overallHtml = `<span class="pos-declined"><i class="fa-solid fa-arrow-trend-down"></i> ${overallDiff} positions</span>`;
    else overallHtml = `<span class="pos-stable">No change</span>`;

    return `<tr>
      <td class="keyword-cell" style="max-width:200px">${tk.keyword}</td>
      ${cells.join('')}
      <td>${overallHtml}</td>
    </tr>`;
  }).join('');
}

// ============================================================
// ANALYTICS CARDS
// ============================================================
function renderAnalyticsCards(project) {
  const improved = [];
  const declined = [];
  const stable = [];

  project.trackedKeywords.forEach(tk => {
    const hist = tk.history;
    if (hist.length < 2) return;
    const latest = hist[hist.length - 1];
    const previous = hist[hist.length - 2];
    const diff = previous - latest; // positive = improved
    if (diff > 0) improved.push({ keyword: tk.keyword, diff: `+${diff} pos` });
    else if (diff < 0) declined.push({ keyword: tk.keyword, diff: `${diff} pos` });
    else stable.push({ keyword: tk.keyword, diff: 'No change' });
  });

  const renderItems = (items) => {
    if (items.length === 0) return `<div class="empty-state" style="padding:20px"><i class="fa-solid fa-inbox"></i><p>None this period</p></div>`;
    return items.map(item => `
      <div class="analytics-item">
        <span class="analytics-item-keyword">${item.keyword}</span>
        <span class="analytics-item-change">${item.diff}</span>
      </div>`).join('');
  };

  document.getElementById('improvedKeywords').innerHTML = renderItems(improved);
  document.getElementById('declinedKeywords').innerHTML = renderItems(declined);
  document.getElementById('stableKeywords').innerHTML = renderItems(stable);
}

// ============================================================
// ALERTS
// ============================================================
function renderAlerts(project) {
  const alerts = [];

  project.trackedKeywords.forEach(tk => {
    const latest = tk.history[tk.history.length - 1];
    const prev = tk.history[tk.history.length - 2];
    const diff = prev - latest; // positive = improved

    if (latest >= 4 && latest <= 10) {
      alerts.push({
        type: 'alert-opportunity',
        icon: 'fa-rocket',
        title: `Near-ranking: "${tk.keyword}"`,
        desc: `Currently at position #${latest}. Optimize content to break into top 3.`
      });
    }

    if (diff <= -2) {
      alerts.push({
        type: 'alert-risk',
        icon: 'fa-triangle-exclamation',
        title: `Position decline: "${tk.keyword}"`,
        desc: `Dropped ${Math.abs(diff)} positions (from #${prev} to #${latest}). Immediate review recommended.`
      });
    }
  });

  if (alerts.length === 0) {
    alerts.push({
      type: 'alert-info',
      icon: 'fa-circle-check',
      title: 'All keywords stable',
      desc: 'No significant position changes detected. Keep up the great work!'
    });
  }

  document.getElementById('alertsGrid').innerHTML = alerts.map(a => `
    <div class="alert-card ${a.type}">
      <div class="alert-icon"><i class="fa-solid ${a.icon}"></i></div>
      <div class="alert-content">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
    </div>`).join('');
}

// ============================================================
// PAGE 5: KEYWORD LIBRARY
// ============================================================
function renderLibrary(projectId) {
  const project = getProject(projectId);
  if (!project) return;
  renderLibraryStats(project);
  renderLibraryTable(project);
}

function renderLibraryStats(project) {
  const kws = project.savedKeywords;
  const total = kws.length;
  const high = kws.filter(k => getOpportunityLevel(calcOpportunityScore(k.trafficPotential, k.difficulty)) === 'high').length;
  const tracking = kws.filter(k => k.status === 'tracking').length;
  const active = kws.filter(k => k.status === 'active').length;

  document.getElementById('libraryStats').innerHTML = `
    <div class="library-stat">
      <div class="library-stat-num">${total}</div>
      <div class="library-stat-label">Total Saved</div>
    </div>
    <div class="library-stat">
      <div class="library-stat-num" style="color:var(--success)">${high}</div>
      <div class="library-stat-label">High Opportunity</div>
    </div>
    <div class="library-stat">
      <div class="library-stat-num" style="color:var(--info)">${tracking}</div>
      <div class="library-stat-label">In Tracking</div>
    </div>
    <div class="library-stat">
      <div class="library-stat-num" style="color:var(--primary)">${active}</div>
      <div class="library-stat-label">Active</div>
    </div>`;
}

function renderLibraryTable(project, filterSearch = '', filterOpp = '', filterStatus = '') {
  const body = document.getElementById('libraryTableBody');
  let kws = project.savedKeywords;

  if (filterSearch) kws = kws.filter(k => k.keyword.toLowerCase().includes(filterSearch.toLowerCase()));
  if (filterOpp) {
    kws = kws.filter(k => {
      const level = getOpportunityLevel(calcOpportunityScore(k.trafficPotential, k.difficulty));
      return level === filterOpp;
    });
  }
  if (filterStatus) kws = kws.filter(k => k.status === filterStatus);

  if (kws.length === 0) {
    body.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="fa-solid fa-bookmark"></i><p>No keywords found. Save keywords from Keyword Research.</p></div></td></tr>`;
    return;
  }

  body.innerHTML = kws.map((k, idx) => {
    const oppScore = calcOpportunityScore(k.trafficPotential, k.difficulty);
    const oppLevel = getOpportunityLevel(oppScore);
    const isTracked = project.trackedKeywords.some(t => t.keyword === k.keyword);
    const statusBadge = `<span class="badge badge-${k.status}">${k.status.charAt(0).toUpperCase() + k.status.slice(1)}</span>`;

    return `
    <tr>
      <td class="keyword-cell">${k.keyword}</td>
      <td>${difficultyBar(k.difficulty)}</td>
      <td class="vol-cell">${formatNum(k.trafficPotential)}</td>
      <td>${opportunityBadge(oppLevel)}</td>
      <td>${statusBadge}</td>
      <td style="color:var(--text-muted);font-size:12.5px">${formatDate(k.dateSaved)}</td>
      <td>
        <div class="table-actions">
          ${!isTracked ? `<button class="btn-table btn-table-success" onclick="addLibraryKeywordToTracking('${project.id}','${k.keyword}')"><i class="fa-solid fa-radar"></i></button>` : '<span style="font-size:11px;color:var(--text-muted)">Tracked</span>'}
          <button class="btn-table" onclick="setLibraryKeywordActive('${project.id}','${k.keyword}')"><i class="fa-solid fa-check"></i></button>
          <button class="btn-table btn-table-danger" onclick="removeLibraryKeyword('${project.id}','${k.keyword}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function addLibraryKeywordToTracking(projectId, keyword) {
  addToTrackingFromTable(projectId, keyword);
  renderLibrary(projectId);
}

function setLibraryKeywordActive(projectId, keyword) {
  const project = getProject(projectId);
  if (!project) return;
  const kw = project.savedKeywords.find(k => k.keyword === keyword);
  if (kw) {
    kw.status = 'active';
    showToast(`"${keyword}" marked as active!`, 'success');
    renderLibrary(projectId);
  }
}

function removeLibraryKeyword(projectId, keyword) {
  const project = getProject(projectId);
  if (!project) return;
  const idx = project.savedKeywords.findIndex(k => k.keyword === keyword);
  if (idx > -1) {
    project.savedKeywords.splice(idx, 1);
    showToast(`"${keyword}" removed from library.`, 'info');
    renderLibrary(projectId);
  }
}

// ============================================================
// TABLE SORTING
// ============================================================
function initTableSort(tableId, getData, renderFn) {
  const table = document.getElementById(tableId);
  if (!table) return;
  table.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      const stateKey = tableId + '_' + key;
      const currentDir = state.sortState[stateKey] || 'asc';
      const newDir = currentDir === 'asc' ? 'desc' : 'asc';
      state.sortState[stateKey] = newDir;

      table.querySelectorAll('th[data-sort]').forEach(h => {
        h.querySelector('i').className = 'fa-solid fa-sort';
      });
      th.querySelector('i').className = `fa-solid fa-sort-${newDir === 'asc' ? 'up' : 'down'}`;

      const data = getData();
      data.sort((a, b) => {
        let aVal = a[key], bVal = b[key];
        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();
        if (aVal < bVal) return newDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return newDir === 'asc' ? 1 : -1;
        return 0;
      });
      renderFn(data);
    });
  });
}

// ============================================================
// KEYWORD TABS (Page 2)
// ============================================================
function initKeywordTabs() {
  const tabBtns = document.querySelectorAll('#page-keywords .tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      state.keywordsCurrentTab = tab;
      document.querySelectorAll('#page-keywords .tab-content').forEach(tc => tc.classList.remove('active'));
      document.getElementById('tab-' + tab)?.classList.add('active');
    });
  });
}

// ============================================================
// RESEARCH TABS (Page 3)
// ============================================================
function initResearchTabs() {
  const tabBtns = document.querySelectorAll('#page-research .tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      state.researchCurrentTab = tab;
      document.querySelectorAll('#page-research .tab-content').forEach(tc => tc.classList.remove('active'));
      document.getElementById('tab-' + tab)?.classList.add('active');
    });
  });
}

// ============================================================
// SIDEBAR TOGGLE
// ============================================================
function initSidebarToggle() {
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
  });
}

// ============================================================
// PROJECT PILLS (sidebar)
// ============================================================
function initProjectPills() {
  document.querySelectorAll('.project-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const pid = pill.dataset.project;
      const page = state.currentPage;
      if (page === 'keywords') { state.selectedProjectId.keywords = pid; document.getElementById('keywordsProjectSelect').value = pid; renderKeywords(pid); }
      else if (page === 'research') { state.selectedProjectId.research = pid; document.getElementById('researchProjectSelect').value = pid; renderResearch(pid); }
      else if (page === 'tracking') { state.selectedProjectId.tracking = pid; document.getElementById('trackingProjectSelect').value = pid; renderTracking(pid); }
      else if (page === 'library') { state.selectedProjectId.library = pid; document.getElementById('libraryProjectSelect').value = pid; renderLibrary(pid); }
      else { goToProjectKeywords(pid); }
    });
  });
}

// ============================================================
// VIEW TOGGLE (grid / list)
// ============================================================
function initViewToggle() {
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('projectsGrid');
      if (btn.dataset.view === 'list') grid.classList.add('list-view');
      else grid.classList.remove('list-view');
    });
  });
}

// ============================================================
// SELECT ALL CHECKBOXES
// ============================================================
function initSelectAll() {
  document.getElementById('selectAllSuggest').addEventListener('change', function () {
    document.querySelectorAll('.suggest-check').forEach(c => c.checked = this.checked);
    updateSelectedCount();
  });
  document.getElementById('selectAllGap')?.addEventListener('change', function () {
    document.querySelectorAll('.gap-check').forEach(c => c.checked = this.checked);
    updateSelectedCount();
  });
  document.getElementById('selectAllTrends')?.addEventListener('change', function () {
    document.querySelectorAll('.trend-check').forEach(c => c.checked = this.checked);
    updateSelectedCount();
  });
}

// ============================================================
// PERIOD BUTTONS
// ============================================================
function initPeriodButtons() {
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = parseInt(btn.dataset.period);
      state.trackingPeriod = period;
      const projectId = state.selectedProjectId.tracking;
      const project = getProject(projectId);
      if (project) {
        renderPositionChart(project, period);
        renderPositionHistoryTable(project, period);
      }
    });
  });
}

// ============================================================
// PROJECT SELECTORS (dropdowns in each page)
// ============================================================
function initProjectSelectors() {
  document.getElementById('keywordsProjectSelect').addEventListener('change', function () {
    state.selectedProjectId.keywords = this.value;
    renderKeywords(this.value);
  });
  document.getElementById('researchProjectSelect').addEventListener('change', function () {
    state.selectedProjectId.research = this.value;
    renderResearch(this.value);
  });
  document.getElementById('trackingProjectSelect').addEventListener('change', function () {
    state.selectedProjectId.tracking = this.value;
    renderTracking(this.value);
  });
  document.getElementById('libraryProjectSelect').addEventListener('change', function () {
    state.selectedProjectId.library = this.value;
    renderLibrary(this.value);
  });
}

// ============================================================
// SEARCH / FILTER LISTENERS
// ============================================================
function initSearchFilters() {
  // Ranking search
  document.getElementById('rankingSearch').addEventListener('input', () => {
    const project = getProject(state.selectedProjectId.keywords);
    if (project) filterRankingTable(project);
  });

  document.getElementById('positionFilter').addEventListener('change', () => {
    const project = getProject(state.selectedProjectId.keywords);
    if (project) filterRankingTable(project);
  });

  document.getElementById('diffFilter').addEventListener('change', () => {
    const project = getProject(state.selectedProjectId.keywords);
    if (project) filterRankingTable(project);
  });

  // Organic search
  document.getElementById('organicSearch').addEventListener('input', function () {
    const val = this.value.toLowerCase();
    document.querySelectorAll('#organicTableBody tr').forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = val === '' || text.includes(val) ? '' : 'none';
    });
  });

  // Suggest search
  document.getElementById('suggestSearch').addEventListener('input', function () {
    const val = this.value.toLowerCase();
    document.querySelectorAll('#suggestTableBody tr').forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = val === '' || text.includes(val) ? '' : 'none';
    });
  });

  // Suggest opportunity filter
  document.getElementById('oppFilter').addEventListener('change', function () {
    const val = this.value;
    document.querySelectorAll('#suggestTableBody tr').forEach(row => {
      if (!val) { row.style.display = ''; return; }
      const badge = row.querySelector('.badge');
      const text = badge ? badge.textContent.toLowerCase() : '';
      row.style.display = text.includes(val) ? '' : 'none';
    });
  });

  // Library search
  document.getElementById('librarySearch').addEventListener('input', function () {
    const project = getProject(state.selectedProjectId.library);
    if (project) {
      const oppFilter = document.getElementById('libraryOppFilter').value;
      const statusFilter = document.getElementById('libraryStatusFilter').value;
      renderLibraryTable(project, this.value, oppFilter, statusFilter);
    }
  });

  document.getElementById('libraryOppFilter').addEventListener('change', function () {
    const project = getProject(state.selectedProjectId.library);
    if (project) {
      const search = document.getElementById('librarySearch').value;
      const statusFilter = document.getElementById('libraryStatusFilter').value;
      renderLibraryTable(project, search, this.value, statusFilter);
    }
  });

  document.getElementById('libraryStatusFilter').addEventListener('change', function () {
    const project = getProject(state.selectedProjectId.library);
    if (project) {
      const search = document.getElementById('librarySearch').value;
      const oppFilter = document.getElementById('libraryOppFilter').value;
      renderLibraryTable(project, search, oppFilter, this.value);
    }
  });
}

// ============================================================
// TRACKING PAGE EVENT LISTENERS
// ============================================================
function initTrackingListeners() {
  document.getElementById('addTrackKeyword').addEventListener('click', () => {
    addTrackKeyword(state.selectedProjectId.tracking);
  });

  document.getElementById('trackKeywordInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTrackKeyword(state.selectedProjectId.tracking);
  });

  document.getElementById('autoPopulate').addEventListener('click', () => {
    autoPopulateTracking(state.selectedProjectId.tracking);
  });
}

// ============================================================
// MODAL LISTENERS
// ============================================================
function initModalListeners() {
  document.getElementById('saveSelectedBtn').addEventListener('click', () => {
    openSaveModal(state.selectedKeywords);
  });
  document.getElementById('modalClose').addEventListener('click', closeSaveModal);
  document.getElementById('modalCancel').addEventListener('click', closeSaveModal);
  document.getElementById('modalConfirm').addEventListener('click', confirmSaveKeywords);
  document.getElementById('saveModal').addEventListener('click', function (e) {
    if (e.target === this) closeSaveModal();
  });
}

// ============================================================
// AI SCAN LISTENER
// ============================================================
function initAIScanListener() {
  document.getElementById('runAiScan').addEventListener('click', runAiScan);
}

// ============================================================
// NAVIGATION LISTENERS
// ============================================================
function initNavListeners() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;
      if (page) navigateTo(page);
    });
  });
}

// ============================================================
// GLOBAL SEARCH
// ============================================================
function initGlobalSearch() {
  document.getElementById('globalSearch').addEventListener('input', function () {
    const val = this.value.trim().toLowerCase();
    if (!val) return;
    // Search across all projects and navigate to keywords
    const allKeywords = [];
    APP_DATA.projects.forEach(p => {
      p.rankingKeywords.forEach(k => {
        if (k.keyword.includes(val)) allKeywords.push({ project: p, keyword: k.keyword });
      });
    });
    if (allKeywords.length > 0) {
      const firstMatch = allKeywords[0];
      state.selectedProjectId.keywords = firstMatch.project.id;
      if (state.currentPage !== 'keywords') navigateTo('keywords');
      else renderKeywords(firstMatch.project.id);
    }
  });
}

// ============================================================
// REFRESH BUTTON
// ============================================================
function initRefreshButton() {
  document.querySelector('.btn-icon[title="Refresh Data"]').addEventListener('click', () => {
    const page = state.currentPage;
    showToast('Data refreshed successfully!', 'success');
    navigateTo(page);
  });
}

// ============================================================
// INIT
// ============================================================
function init() {
  populateSelectors();
  initNavListeners();
  initSidebarToggle();
  initProjectPills();
  initViewToggle();
  initKeywordTabs();
  initResearchTabs();
  initPeriodButtons();
  initProjectSelectors();
  initSearchFilters();
  initTrackingListeners();
  initModalListeners();
  initAIScanListener();
  initGlobalSearch();
  initRefreshButton();
  initSelectAll();

  // Render initial page
  renderHome();
}

document.addEventListener('DOMContentLoaded', init);
