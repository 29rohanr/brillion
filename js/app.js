// Brillion — Main Application Engine (Krillion-Matched Visuals, Sinking Answer & Tick-Only Audio)
import { PUZZLES, TIERS, getRankBand } from './puzzles.js?v=114';
import { matchAnswer, normalize, getAllTieredAnswers, getBrillionTwist, checkTwist } from './matcher.js?v=114';
import { loadWikiBanks, preloadPuzzleMegaBanks, verifyLiveWithWikidata, enrichPuzzleFacts } from './wiki.js?v=114';
import { BluffingBlightGame } from './blight.js?v=114';
import { sound } from './sound.js?v=114';

const QUESTION_TIME_SECONDS = 25;
const STORAGE_KEY = 'brillion_save_v1';
const SUPPORTER_KEY = 'brillion_supporter_unlocked';
const THEME_KEY = 'brillion_theme';
const VALID_SUPPORTER_CODES = ['BRILLION-DEEP', 'BRILLION-PRO', 'BRILLION-30'];
// Paste your live Stripe Payment Link or Ko-fi / Buy Me a Coffee URL here so donations go directly to your bank!
const DONATE_CHECKOUT_URL = 'https://ko-fi.com/';
const LAUNCH_DATE_ET = '2026-12-11';

const DIVER_LEVELS = [
  { level: 1,  minPts: 0,     title: 'Groundling',        emoji: '🪨' },
  { level: 2,  minPts: 250,   title: 'Dust Drifter',      emoji: '🌬️' },
  { level: 3,  minPts: 600,   title: 'Cloud Hopper',      emoji: '☁️' },
  { level: 4,  minPts: 1100,  title: 'Sky Climber',       emoji: '🌤️' },
  { level: 5,  minPts: 1800,  title: 'Jetstream Ace',     emoji: '✈️' },
  { level: 6,  minPts: 2700,  title: 'Aurora Chaser',     emoji: '🌈' },
  { level: 7,  minPts: 3800,  title: 'Stratosphere Pro',  emoji: '🎈' },
  { level: 8,  minPts: 5200,  title: 'Orbit Breaker',     emoji: '🚀' },
  { level: 9,  minPts: 7000,  title: 'Starlight Seeker',  emoji: '🌠' },
  { level: 10, minPts: 9500,  title: 'Nebula Voyager',    emoji: '🌌' },
  { level: 11, minPts: 12500, title: 'Supernova Master',  emoji: '💫' },
  { level: 12, minPts: 16000, title: 'Pure Brillion',     emoji: '🌟' }
];

function getLifetimeScore(save) {
  const st = save?.stats || {};
  if (typeof st.lifetimeScore === 'number') return st.lifetimeScore;
  return Math.round((st.totalDepth || 0) / 10);
}

function getLevelInfo(totalPts) {
  let current = DIVER_LEVELS[0];
  let next = DIVER_LEVELS[1];
  for (let i = 0; i < DIVER_LEVELS.length; i++) {
    if (totalPts >= DIVER_LEVELS[i].minPts) {
      current = DIVER_LEVELS[i];
      next = DIVER_LEVELS[i + 1] || null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((totalPts - current.minPts) / (next.minPts - current.minPts)) * 100))
    : 100;
  return { current, next, totalPts, pct };
}

let packsData = [];
let altChoicesData = [];
let publishedAltsMap = {};
let altChoicesPromise = null;
let blightGame = null;
let lastBlightMode = 'bots';
let lastBlightNames = [];

// ============================================================================
// DAILY RESET SCHEDULER (9:00 PM PT = Midnight America/New_York)
// ============================================================================

function getEasternDateParts(now = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const parts = {};
  for (const p of fmt.formatToParts(now)) parts[p.type] = p.value;
  const hour = Number(parts.hour) === 24 ? 0 : Number(parts.hour);
  return {
    dateStr: `${parts.year}-${parts.month}-${parts.day}`,
    hour,
    minute: Number(parts.minute),
    second: Number(parts.second)
  };
}

function getCountdownToReset() {
  const et = getEasternDateParts(new Date());
  const secsPassed = et.hour * 3600 + et.minute * 60 + et.second;
  const remaining = Math.max(0, 86400 - secsPassed);
  const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function daysBetween(dateStrA, dateStrB) {
  const [y1, m1, d1] = dateStrA.split('-').map(Number);
  const [y2, m2, d2] = dateStrB.split('-').map(Number);
  return Math.floor((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

function getTodayPuzzleNumber() {
  const et = getEasternDateParts(new Date());
  const diff = daysBetween(LAUNCH_DATE_ET, et.dateStr);
  if (diff < 0) return PUZZLES.length;
  return diff + 1;
}

function getPuzzleByNumber(num) {
  const exact = PUZZLES.find(p => p.id === num);
  if (exact) return exact;
  const idx = ((num - 1) % PUZZLES.length + PUZZLES.length) % PUZZLES.length;
  const base = PUZZLES[idx];
  return { ...base, id: num, title: `Brillion #${num}` };
}

function getAvailableArchiveNumbers() {
  const todayNum = getTodayPuzzleNumber();
  const maxAvailable = Math.max(todayNum, PUZZLES.length);
  const nums = [];
  for (let n = maxAvailable; n >= 1; n--) {
    if (n <= todayNum || n <= PUZZLES.length) nums.push(n);
  }
  return nums;
}

// ============================================================================
// PERSISTENCE
// ============================================================================

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    completed: {},
    stats: {
      gamesPlayed: 0,
      totalDepth: 0,
      bestScore: 0,
      streak: 0,
      bestStreak: 0,
      lastDailyId: null,
      tierCounts: { brillion: 0, deep_cut: 0, rare: 0, schooler: 0, too_clever: 0, plankton: 0, miss: 0 }
    }
  };
}

function persistSave(save) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (_) {}
}

// ============================================================================
// STATE & DOM
// ============================================================================

const state = {
  save: loadSave(),
  todayNum: getTodayPuzzleNumber(),
  activePuzzle: null,
  qIndex: 0,
  results: [],
  score: 0,
  depth: 0,
  timerId: null,
  awaitingNext: false,
  activeChallenge: null,
  isReplayRun: false,
  roundPairs: [],
  chosenQuestions: [],
  chosenSides: []
};

const els = {
  backdrop: document.getElementById('ocean-backdrop'),
  surfaceLayer: document.getElementById('surface-layer'),

  headerEdition: document.getElementById('header-edition'),
  headerLevelPill: document.getElementById('header-level-pill'),
  btnHome: document.getElementById('btn-home'),
  btnPacks: document.getElementById('btn-packs'),
  btnBlight: document.getElementById('btn-blight'),
  btnPerks: document.getElementById('btn-perks'),
  btnArchive: document.getElementById('btn-archive'),
  btnStats: document.getElementById('btn-stats'),
  btnHelp: document.getElementById('btn-help'),
  btnMute: document.getElementById('btn-mute'),
  muteIcon: document.getElementById('mute-icon'),

  viewLanding: document.getElementById('view-landing'),
  viewGame: document.getElementById('view-game'),
  viewSummary: document.getElementById('view-summary'),
  viewBlight: document.getElementById('view-blight'),

  landingEditionLabel: document.getElementById('landing-edition-label'),
  challengeBanner: document.getElementById('challenge-banner'),
  challengeBannerTitle: document.getElementById('challenge-banner-title'),
  challengeBannerSub: document.getElementById('challenge-banner-sub'),
  btnAcceptChallenge: document.getElementById('btn-accept-challenge'),
  gameChallengePill: document.getElementById('game-challenge-pill'),
  challengeResultBanner: document.getElementById('challenge-result-banner'),
  btnChallengeFriend: document.getElementById('btn-challenge-friend'),
  btnStartDaily: document.getElementById('btn-start-daily'),
  btnOpenPacksHero: document.getElementById('btn-open-packs-hero'),
  btnOpenBlightHero: document.getElementById('btn-open-blight-hero'),
  btnOpenArchiveHero: document.getElementById('btn-open-archive-hero'),
  landingCountdown: document.getElementById('landing-countdown'),

  modalPacks: document.getElementById('modal-packs'),
  packsDonateBanner: document.getElementById('packs-donate-banner'),
  btnOpenDonate: document.getElementById('btn-open-donate'),
  packsListView: document.getElementById('packs-list-view'),
  packDetailView: document.getElementById('pack-detail-view'),
  btnPackBack: document.getElementById('btn-pack-back'),
  packDetailHeading: document.getElementById('pack-detail-heading'),
  packGamesGrid: document.getElementById('pack-games-grid'),

  modalDonate: document.getElementById('modal-donate'),
  btnDonateLink: document.getElementById('btn-donate-link'),
  supporterCodeInput: document.getElementById('supporter-code-input'),
  btnRedeemCode: document.getElementById('btn-redeem-code'),
  supporterCodeMsg: document.getElementById('supporter-code-msg'),

  hudProgress: document.getElementById('hud-progress'),
  hudCombo: document.getElementById('hud-combo'),
  hudDepth: document.getElementById('hud-depth'),
  hudScore: document.getElementById('hud-score'),
  diveDots: document.getElementById('dive-dots'),
  categoryChoiceCard: document.getElementById('category-choice-card'),
  choiceKicker: document.getElementById('choice-kicker'),
  choiceRoundNum: document.getElementById('choice-round-num'),
  btnChoiceA: document.getElementById('btn-choice-a'),
  btnChoiceB: document.getElementById('btn-choice-b'),
  choiceAEmoji: document.getElementById('choice-a-emoji'),
  choiceACat: document.getElementById('choice-a-cat'),
  choiceBEmoji: document.getElementById('choice-b-emoji'),
  choiceBCat: document.getElementById('choice-b-cat'),
  questionCard: document.getElementById('question-card'),
  cardKicker: document.getElementById('card-kicker'),

  timerBarFill: document.getElementById('timer-bar-fill'),
  timerText: document.getElementById('timer-text'),
  questionPrompt: document.getElementById('question-prompt'),
  questionTwist: document.getElementById('question-twist'),
  questionTwistText: document.getElementById('question-twist-text'),
  questionHint: document.getElementById('question-hint'),

  answerForm: document.getElementById('answer-form'),
  answerInput: document.getElementById('answer-input'),
  retryFeedback: document.getElementById('retry-feedback'),
  btnPressureBet: document.getElementById('btn-pressure-bet'),
  btnSonarHint: document.getElementById('btn-sonar-hint'),
  btnSkip: document.getElementById('btn-skip'),

  revealPanel: document.getElementById('reveal-panel'),
  sinkOceanStage: document.getElementById('sink-ocean-stage'),
  sinkLinesLayer: document.getElementById('sink-lines-layer'),
  sinkingAnswerPill: document.getElementById('sinking-answer-pill'),
  revealUserAnswer: document.getElementById('reveal-user-answer'),
  revealResultBox: document.getElementById('reveal-result-box'),
  revealRankArt: document.getElementById('reveal-rank-art'),
  revealTierBadge: document.getElementById('reveal-tier-badge'),
  revealFinalAnswer: document.getElementById('reveal-final-answer'),
  revealPoints: document.getElementById('reveal-points'),
  revealQuip: document.getElementById('reveal-quip'),
  btnNext: document.getElementById('btn-next'),

  summaryEdition: document.getElementById('summary-edition'),
  summaryRankEmoji: document.getElementById('summary-rank-emoji'),
  summaryRankTitle: document.getElementById('summary-rank-title'),
  summaryZone: document.getElementById('summary-zone'),
  summaryDepth: document.getElementById('summary-depth'),
  summaryScore: document.getElementById('summary-score'),
  levelUpBanner: document.getElementById('level-up-banner'),
  summaryLevelTitle: document.getElementById('summary-level-title'),
  summaryLevelXp: document.getElementById('summary-level-xp'),
  summaryLevelFill: document.getElementById('summary-level-fill'),
  btnShare: document.getElementById('btn-share'),
  btnSummaryArchive: document.getElementById('btn-summary-archive'),
  btnReplay: document.getElementById('btn-replay'),
  shareToast: document.getElementById('share-toast'),
  summaryCountdown: document.getElementById('summary-countdown'),
  btnToggleAllTiers: document.getElementById('btn-toggle-all-tiers'),
  summaryBreakdown: document.getElementById('summary-breakdown'),

  modalArchive: document.getElementById('modal-archive'),
  archiveGrid: document.getElementById('archive-grid'),
  modalStats: document.getElementById('modal-stats'),
  statsKpiGrid: document.getElementById('stats-kpi-grid'),
  statsLevelCard: document.getElementById('stats-level-card'),
  statsTierBars: document.getElementById('stats-tier-bars'),
  modalHelp: document.getElementById('modal-help')
};

function switchView(name) {
  els.viewLanding.classList.toggle('active', name === 'landing');
  els.viewGame.classList.toggle('active', name === 'game');
  els.viewSummary.classList.toggle('active', name === 'summary');
  els.viewBlight.classList.toggle('active', name === 'blight');
  if (name !== 'blight' && blightGame) blightGame.stop();
}

function isCreatorLocalhost() {
  const h = window.location.hostname;
  return h === '127.0.0.1' || h === 'localhost';
}

function isSupporterUnlocked() {
  return isCreatorLocalhost() || localStorage.getItem(SUPPORTER_KEY) === 'true';
}

function loadCreatorVaultIfLocal() {
  if (!isCreatorLocalhost()) return Promise.resolve(false);
  return fetch('/__creator__/upcoming_990.json')
    .then(r => (r.ok ? r.json() : null))
    .then(list => {
      if (!Array.isArray(list) || !list.length) return false;
      const existingIds = new Set(PUZZLES.map(p => p.id));
      for (const pz of list) {
        if (pz && typeof pz.id === 'number' && !existingIds.has(pz.id)) {
          PUZZLES.push(pz);
          existingIds.add(pz.id);
        }
      }
      PUZZLES.sort((a, b) => a.id - b.id);
      window.__BRILLION_CREATOR_MODE__ = true;
      if (els.headerEdition) {
        els.headerEdition.textContent = `👑 Creator (${PUZZLES.length})`;
      }
      return true;
    })
    .catch(() => false);
}

function loadPacks() {
  return fetch('./data/packs.json?v=114')
    .then(r => (r.ok ? r.json() : []))
    .then(data => { packsData = Array.isArray(data) ? data : []; return packsData; })
    .catch(() => []);
}

function applySavedTheme() {
  const unlocked = isSupporterUnlocked();
  const saved = unlocked ? (localStorage.getItem(THEME_KEY) || 'classic') : 'classic';
  document.body.setAttribute('data-theme', saved);
  const note = document.getElementById('theme-lock-note');
  if (note) {
    note.textContent = unlocked ? '(Unlocked!)' : '(Supporter Exclusive)';
    note.style.color = unlocked ? '#34d399' : '';
  }
  document.querySelectorAll('.theme-chip-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === saved);
  });
}

function loadAltChoices() {
  if (altChoicesPromise) return altChoicesPromise;
  altChoicesPromise = Promise.all([
    fetch('./data/published_alts.json?v=114').then(r => (r.ok ? r.json() : {})).catch(() => ({})),
    fetch('./data/alt_choices.json?v=114').then(r => (r.ok ? r.json() : [])).catch(() => ([]))
  ]).then(([pubMap, pool]) => {
    publishedAltsMap = (pubMap && typeof pubMap === 'object') ? pubMap : {};
    altChoicesData = Array.isArray(pool) ? pool : [];
    return altChoicesData;
  });
  return altChoicesPromise;
}

function getCategoryEmoji(cat) {
  const c = String(cat || '').toLowerCase();
  if (c.includes('object') || c.includes('item')) return '🧳';
  if (c.includes('geo') || c.includes('world')) return '🌍';
  if (c.includes('element') || c.includes('chem') || c.includes('science') || c.includes('space')) return '🧪';
  if (c.includes('sport')) return '⚽';
  if (c.includes('food') || c.includes('drink') || c.includes('cuisine')) return '🍽️';
  if (c.includes('nature') || c.includes('wild') || c.includes('animal')) return '🌿';
  if (c.includes('music') || c.includes('art')) return '🎵';
  if (c.includes('book') || c.includes('lit')) return '📚';
  if (c.includes('film') || c.includes('movie') || c.includes('pop')) return '🎬';
  if (c.includes('game')) return '🎲';
  if (c.includes('myth') || c.includes('folk')) return '🐉';
  if (c.includes('people') || c.includes('famous') || c.includes('history')) return '🌟';
  if (c.includes('date') || c.includes('holiday')) return '🗓️';
  return '✨';
}

function buildRoundPairs(puzzle) {
  const qs = puzzle?.questions || [];
  const pool = altChoicesData.length ? altChoicesData : [];
  const seedBase = String(puzzle?.id || '1').split('').reduce((acc, ch) => ((acc * 31 + ch.charCodeAt(0)) >>> 0), 7);
  const usedPrompts = new Set(qs.map(q => (q.prompt || '').toLowerCase()));
  const pairs = [];

  for (let i = 0; i < qs.length; i++) {
    const optA = qs[i];
    // 1. Prefer dedicated globally-unique Option B attached to the question (future Brillions #17-#1000)
    // 2. Next prefer dedicated globally-unique Option B from published_alts.json (#1-#16)
    // 3. Fallback to altChoicesData pool (for Themed Packs)
    let optB = optA.alt || (!puzzle?.isPack ? publishedAltsMap[`${puzzle?.id}-${i}`] : null) || null;
    if (!optB && pool.length) {
      const start = (seedBase + i * 5) % pool.length;
      for (let step = 0; step < pool.length; step++) {
        const cand = pool[(start + step) % pool.length];
        if (!cand) continue;
        const sameCat = (cand.category || '').toLowerCase() === (optA.category || '').toLowerCase();
        if (!sameCat && !usedPrompts.has((cand.prompt || '').toLowerCase())) {
          optB = cand;
          usedPrompts.add((cand.prompt || '').toLowerCase());
          break;
        }
      }
      if (!optB) {
        optB = pool[start];
      }
    }
    pairs.push({ a: optA, b: optB });
  }
  return pairs;
}

function getActiveQuestion(idx) {
  return state.chosenQuestions[idx] || state.activePuzzle?.questions?.[idx];
}

async function showCategoryChoice(idx) {
  if (!altChoicesData.length && !Object.keys(publishedAltsMap).length) {
    await loadAltChoices();
    if (state.activePuzzle) {
      state.roundPairs = buildRoundPairs(state.activePuzzle);
      preloadPuzzleMegaBanks({ questions: state.roundPairs.flatMap(p => [p.a, p.b].filter(Boolean)) });
    }
  }
  const pair = state.roundPairs[idx] || { a: state.activePuzzle.questions[idx], b: null };
  // If no distinct Option B is available yet, go straight into Option A
  if (!pair.b || !els.categoryChoiceCard) {
    state.chosenQuestions[idx] = pair.a;
    state.chosenSides[idx] = 'A';
    loadQuestion(idx);
    return;
  }

  stopTimer();
  state.awaitingNext = false;
  els.hudProgress.textContent = `PROMPT ${idx + 1} OF 7`;
  els.hudDepth.textContent = `${state.depth.toLocaleString()}m`;
  els.hudScore.textContent = String(state.score);
  if (els.hudCombo) {
    if (state.deepCombo >= 2) {
      els.hudCombo.textContent = `🔥 ${state.deepCombo}× COMBO`;
      els.hudCombo.classList.remove('hidden');
    } else {
      els.hudCombo.classList.add('hidden');
    }
  }

  els.choiceKicker.textContent = `PROMPT ${idx + 1} OF 7 · CHOOSE YOUR CATEGORY`;
  els.choiceRoundNum.textContent = String(idx + 1);
  els.choiceAEmoji.textContent = getCategoryEmoji(pair.a.category);
  els.choiceACat.textContent = pair.a.category || 'Category A';
  els.choiceBEmoji.textContent = getCategoryEmoji(pair.b.category);
  els.choiceBCat.textContent = pair.b.category || 'Category B';

  els.questionCard.classList.add('hidden');
  els.revealPanel.classList.add('hidden');
  els.categoryChoiceCard.classList.remove('hidden');
  renderDiveDots();

  els.btnChoiceA.onclick = () => {
    sound.playKeyClick();
    state.chosenQuestions[idx] = pair.a;
    state.chosenSides[idx] = 'A';
    els.categoryChoiceCard.classList.add('hidden');
    loadQuestion(idx);
  };
  els.btnChoiceB.onclick = () => {
    sound.playKeyClick();
    state.chosenQuestions[idx] = pair.b;
    state.chosenSides[idx] = 'B';
    els.categoryChoiceCard.classList.add('hidden');
    loadQuestion(idx);
  };
}

function startPackGame(pack, game, forceReplay = false) {
  stopTimer();
  const puzzleObj = {
    id: game.id,
    title: game.title,
    isPack: true,
    packName: pack.name,
    questions: game.questions
  };
  state.activePuzzle = puzzleObj;
  preloadPuzzleMegaBanks(puzzleObj);
  enrichPuzzleFacts(puzzleObj);
  els.headerEdition.textContent = `${pack.emoji} ${game.title}`;

  const existing = state.save.completed[game.id];
  if (existing && !forceReplay) {
    state.isReplayRun = false;
    state.results = existing.results;
    state.score = typeof existing.firstScore === 'number' ? existing.firstScore : existing.score;
    state.depth = state.score * 10;
    renderSummary();
    return;
  }

  state.isReplayRun = Boolean(forceReplay && existing);
  state.roundPairs = buildRoundPairs(puzzleObj);
  state.chosenQuestions = [];
  state.chosenSides = [];
  preloadPuzzleMegaBanks({ questions: state.roundPairs.flatMap(p => [p.a, p.b].filter(Boolean)) });
  state.qIndex = 0;
  state.results = [];
  state.score = 0;
  state.depth = 0;
  state.awaitingNext = false;
  state.sonarHintsLeft = isSupporterUnlocked() ? 1 : 0;
  state.pressureBetUsed = false;
  state.pressureBetArmed = false;
  state.deepCombo = 0;

  updateOceanDepth(0);
  if (els.gameChallengePill) els.gameChallengePill.classList.add('hidden');
  switchView('game');
  renderDiveDots();
  showCategoryChoice(0);
}

function renderPacksModal() {
  const unlocked = isSupporterUnlocked();
  if (unlocked) {
    els.packsDonateBanner.classList.add('unlocked');
    els.packsDonateBanner.innerHTML = `
      <div>
        <strong class="green-text">🌟 Supporter Pass Active!</strong>
        <p class="donate-sub">All 30 Brillions in every themed pack (150 pack games) are unlocked!</p>
      </div>
    `;
  }

  els.packDetailView.classList.add('hidden');
  els.packsListView.classList.remove('hidden');
  els.packsListView.innerHTML = '';

  for (const pack of packsData) {
    const avail = unlocked ? pack.totalCount : pack.freeCount;
    const card = document.createElement('button');
    card.className = 'pack-card';
    card.innerHTML = `
      <div class="pack-card-top">
        <span class="pack-emoji">${pack.emoji}</span>
        <span class="pack-count-pill">${avail} / ${pack.totalCount} UNLOCKED</span>
      </div>
      <div class="pack-name" style="color:${pack.accent}">${escapeHtml(pack.name)}</div>
      <div class="pack-desc">${escapeHtml(pack.description)}</div>
    `;
    card.addEventListener('click', () => openPackDetail(pack));
    els.packsListView.appendChild(card);
  }
  openModal(els.modalPacks);
}

function openPackDetail(pack) {
  const unlocked = isSupporterUnlocked();
  els.packsListView.classList.add('hidden');
  els.packDetailView.classList.remove('hidden');
  els.packDetailHeading.textContent = `${pack.emoji} ${pack.name} (${unlocked ? 30 : 5} / 30)`;
  els.packGamesGrid.innerHTML = '';

  for (const g of pack.games) {
    const isLocked = g.locked && !unlocked;
    const saved = state.save.completed[g.id];
    const tile = document.createElement('button');
    tile.className = `archive-tile${isLocked ? ' locked' : ''}`;

    let statusLine = '<span class="archive-score" style="color:#7f97b4">Free · Play →</span>';
    if (isLocked) {
      statusLine = '<span class="archive-score gold-text">🔒 Donate $4.99</span>';
    } else if (saved) {
      const band = getRankBand(saved.score);
      statusLine = `<span class="archive-score" style="color:${band.color}">${band.emoji} ${(saved.score * 10).toLocaleString()}m (${saved.score}/1,010)</span>`;
    }

    tile.innerHTML = `
      <div class="archive-top">
        <span class="archive-num">#${g.num}</span>
        <span class="archive-badge${saved ? ' done' : ''}">${isLocked ? 'LOCKED' : (saved ? 'DONE' : 'FREE')}</span>
      </div>
      <span class="archive-date">${escapeHtml(pack.name)}</span>
      ${statusLine}
    `;

    tile.addEventListener('click', () => {
      if (isLocked) {
        openModal(els.modalDonate);
      } else {
        closeModal(els.modalPacks);
        startPackGame(pack, g, false);
      }
    });
    els.packGamesGrid.appendChild(tile);
  }
}

function openBlightMode(autoJoinCode = null) {
  stopTimer();
  updateOceanDepth(260);
  els.headerEdition.textContent = '☣️ Bluffing Blight';
  document.getElementById('blight-lobby').classList.remove('hidden');
  document.getElementById('blight-online-box').classList.add('hidden');
  document.getElementById('blight-play-area').classList.add('hidden');
  document.getElementById('blight-winner-box').classList.add('hidden');
  switchView('blight');

  if (autoJoinCode) {
    document.getElementById('blight-lobby').classList.add('hidden');
    document.getElementById('blight-online-box').classList.remove('hidden');
    document.getElementById('blight-join-code').value = autoJoinCode;
    document.getElementById('blight-online-status').textContent = `Invite detected for Room ${autoJoinCode}! Enter your name and click Join →`;
  }
}

function updateOceanDepth(score) {
  let zone = 'surface';
  if (score >= 450) zone = 'hadal';
  else if (score >= 351) zone = 'abyssal';
  else if (score >= 251) zone = 'midnight';
  else if (score >= 151) zone = 'twilight';

  els.backdrop.setAttribute('data-zone', zone);

  // Gently slide the barren ground horizon DOWNWARD as you rise higher into the sky!
  const shiftPct = Math.min(100, (score / 450) * 100);
  els.surfaceLayer.style.transform = `translateY(${shiftPct}%)`;
}

function openModal(el) { el.classList.remove('hidden'); }
function closeModal(el) { el.classList.add('hidden'); }

// ============================================================================
// GAMEPLAY
// ============================================================================

function startPuzzle(puzzleNum, forceReplay = false) {
  stopTimer();
  const puzzle = getPuzzleByNumber(puzzleNum);
  state.activePuzzle = puzzle;
  preloadPuzzleMegaBanks(puzzle);
  enrichPuzzleFacts(puzzle);

  const isToday = puzzle.id === state.todayNum;
  els.headerEdition.textContent = isToday ? `#${puzzle.id} · Today` : `#${puzzle.id} · Archive`;

  const existing = state.save.completed[puzzle.id];
  if (existing && !forceReplay) {
    state.isReplayRun = false;
    state.results = existing.results;
    state.score = typeof existing.firstScore === 'number' ? existing.firstScore : existing.score;
    state.depth = state.score * 10;
    renderSummary();
    return;
  }

  state.isReplayRun = Boolean(forceReplay && existing);
  state.roundPairs = buildRoundPairs(puzzle);
  state.chosenQuestions = [];
  state.chosenSides = [];
  preloadPuzzleMegaBanks({ questions: state.roundPairs.flatMap(p => [p.a, p.b].filter(Boolean)) });
  state.qIndex = 0;
  state.results = [];
  state.score = 0;
  state.depth = 0;
  state.awaitingNext = false;
  state.sonarHintsLeft = isSupporterUnlocked() ? 1 : 0;
  state.pressureBetUsed = false;
  state.pressureBetArmed = false;
  state.deepCombo = 0;

  updateOceanDepth(0);
  if (els.gameChallengePill) {
    const ch = state.activeChallenge;
    if (ch && ch.puzzleId === puzzle.id) {
      els.gameChallengePill.textContent = `⚔️ CHALLENGE TARGET: Beat ${ch.by}'s ${ch.score} pts (${(ch.score * 10).toLocaleString()}m)`;
      els.gameChallengePill.classList.remove('hidden');
    } else {
      els.gameChallengePill.classList.add('hidden');
    }
  }
  switchView('game');
  renderDiveDots();
  showCategoryChoice(0);
}

function renderDiveDots() {
  els.diveDots.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const dot = document.createElement('div');
    dot.className = 'dive-dot';
    if (i < state.results.length) {
      const tier = TIERS[state.results[i].tierId];
      dot.style.background = tier.color;
      dot.style.borderColor = tier.color;
    } else if (i === state.qIndex) {
      dot.classList.add('current');
    }
    els.diveDots.appendChild(dot);
  }
}

function loadQuestion(idx) {
  const q = getActiveQuestion(idx);
  state.awaitingNext = false;
  state.activeTwist = getBrillionTwist(q, state.activePuzzle.id, idx);

  els.hudProgress.textContent = `PROMPT ${idx + 1} OF 7`;
  if (els.hudCombo) {
    if (state.deepCombo >= 2) {
      els.hudCombo.textContent = `🔥 ${state.deepCombo}× COMBO`;
      els.hudCombo.classList.remove('hidden');
    } else {
      els.hudCombo.classList.add('hidden');
    }
  }
  state.pressureBetArmed = false;
  if (els.btnPressureBet) {
    els.btnPressureBet.classList.remove('armed');
    els.btnPressureBet.disabled = Boolean(state.pressureBetUsed);
    els.btnPressureBet.textContent = state.pressureBetUsed ? '🚀 Bet Used' : '🚀 Sky Bet (2× · Starlight+)';
  }
  els.cardKicker.textContent = `PROMPT ${idx + 1} OF 7 · ${q.category.toUpperCase()}`;
  els.hudDepth.textContent = `${state.depth.toLocaleString()}m`;
  els.hudScore.textContent = String(state.score);

  els.questionPrompt.textContent = q.prompt.replace(/\s*\[(?:World Geography|Periodic Table & Science|Pop Culture & Movies|Famous People|Food, Drink & Culture|Pack|Daily|Round)[^\]]*\]/gi, '').trim();
  if (state.activeTwist) {
    els.questionTwistText.textContent = state.activeTwist.label;
    els.questionTwist.classList.remove('hidden');
  } else {
    els.questionTwist.classList.add('hidden');
  }
  els.questionHint.textContent = q.hint || '';

  els.questionCard.classList.remove('hidden');
  els.answerForm.classList.remove('hidden');
  els.revealPanel.classList.add('hidden');
  els.retryFeedback.classList.add('hidden');
  els.answerInput.classList.remove('shake');
  els.answerInput.value = '';
  els.answerInput.disabled = false;
  if (els.btnSonarHint) {
    if (isSupporterUnlocked()) {
      els.btnSonarHint.classList.remove('hidden');
      els.btnSonarHint.disabled = state.sonarHintsLeft <= 0;
      els.btnSonarHint.textContent = state.sonarHintsLeft > 0 ? `📡 Radar Hint (${state.sonarHintsLeft})` : '📡 Radar Used';
    } else {
      els.btnSonarHint.classList.add('hidden');
    }
  }
  setTimeout(() => els.answerInput.focus(), 40);

  renderDiveDots();
  startTimer();
}

function startTimer() {
  stopTimer();
  const startMs = performance.now();
  const totalMs = QUESTION_TIME_SECONDS * 1000;
  let lastWholeSec = QUESTION_TIME_SECONDS;

  els.timerBarFill.style.width = '100%';
  els.timerBarFill.className = 'timer-bar-fill';
  els.timerText.className = 'timer-pill mono';
  els.timerText.textContent = `${QUESTION_TIME_SECONDS}s`;

  state.timerId = setInterval(() => {
    const elapsed = performance.now() - startMs;
    const remainingMs = Math.max(0, totalMs - elapsed);
    const pct = (remainingMs / totalMs) * 100;
    const wholeSec = Math.ceil(remainingMs / 1000);

    els.timerBarFill.style.width = `${pct}%`;
    els.timerText.textContent = `${wholeSec}s`;

    // ONLY turn red and tick when <= 5 seconds remain!
    if (wholeSec <= 5) {
      els.timerBarFill.className = 'timer-bar-fill danger';
      els.timerText.className = 'timer-pill mono danger';
    }

    if (wholeSec !== lastWholeSec && wholeSec > 0 && wholeSec <= 5) {
      sound.playTick(wholeSec <= 3);
    }
    lastWholeSec = wholeSec;

    if (remainingMs <= 0) {
      stopTimer();
      submitAnswer(els.answerInput.value, true, false);
    }
  }, 60);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

async function submitAnswer(rawInput, timedOut = false, skipped = false) {
  if (state.awaitingNext || state.verifyingLive) return;

  const q = getActiveQuestion(state.qIndex);
  const trimmed = rawInput.trim();

  if (!timedOut && !skipped && !trimmed) {
    els.answerInput.focus();
    return;
  }

  // If time ran out AND the user had text typed in the box, still try local match/autocorrect + live Wikidata!
  let matched = (!skipped && trimmed) ? matchAnswer(trimmed, q) : null;

  // Live Wikidata API Fallback: verifies ANY of 3,000,000+ cities & 100M+ real-world entities in ~180ms!
  if (!skipped && !matched && trimmed.length >= 3) {
    state.verifyingLive = true;
    els.retryFeedback.style.color = '#7dd3fc';
    els.retryFeedback.textContent = `🔍 Checking "${trimmed}" in live Wikidata archive...`;
    els.retryFeedback.classList.remove('hidden');
    const liveHit = await verifyLiveWithWikidata(trimmed, q);
    state.verifyingLive = false;
    if (state.awaitingNext) return;
    if (liveHit) {
      matched = liveHit;
    }
  }

  // On timeout: if the autocorrected/matched answer breaks the active twist, treat as miss (0 pts)
  if (timedOut && matched && state.activeTwist && !checkTwist(matched.name, state.activeTwist)) {
    matched = null;
  }

  // Enforce the signature Brillion Twist! If it breaks the twist, shake + keep timer ticking!
  if (!timedOut && !skipped && matched && state.activeTwist && !checkTwist(matched.name, state.activeTwist)) {
    sound.playNoEcho();
    els.retryFeedback.style.color = '#fca5a5';
    els.retryFeedback.textContent = `"${matched.name}" breaks the Brillion Twist (${state.activeTwist.label}) — try again!`;
    els.retryFeedback.classList.remove('hidden');
    els.answerInput.classList.remove('shake');
    void els.answerInput.offsetWidth;
    els.answerInput.classList.add('shake');
    els.answerInput.select();
    els.answerInput.focus();
    return;
  }

  // Retry on invalid answer while timer keeps ticking! (Krillion exact phrasing)
  if (!timedOut && !skipped && !matched) {
    sound.playNoEcho();
    els.retryFeedback.style.color = '#fca5a5';
    els.retryFeedback.textContent = `"${trimmed}": no echo. try again`;
    els.retryFeedback.classList.remove('hidden');
    els.answerInput.classList.remove('shake');
    void els.answerInput.offsetWidth;
    els.answerInput.classList.add('shake');
    els.answerInput.select();
    els.answerInput.focus();
    return;
  }

  // PRE-SUBMIT AUTOCORRECT PREVIEW:
  // If user's input was autocorrected (typo, missing article/word, or Wikidata canonicalization),
  // show what it autocorrected to inside the input box; pressing Enter again submits it!
  if (!timedOut && !skipped && matched) {
    const cleanSurface = (s) => String(s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[’'`]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const surfIn = cleanSurface(trimmed);
    const surfCanon = cleanSurface(matched.name);
    if (surfIn !== surfCanon) {
      sound.playKeyClick();
      els.answerInput.value = matched.name;
      els.retryFeedback.style.color = '#fde047';
      els.retryFeedback.textContent = `✨ Autocorrected: "${trimmed}" → "${matched.name}" — press Enter to submit!`;
      els.retryFeedback.classList.remove('hidden');
      els.answerInput.focus();
      els.answerInput.setSelectionRange(matched.name.length, matched.name.length);
      return;
    }
  }

  stopTimer();
  state.awaitingNext = true;

  const tierId = matched ? matched.tier : 'miss';
  const tier = TIERS[tierId];

  const prevScore = state.score;
  const prevDepth = state.depth;
  const isDeepHit = tierId === 'rare' || tierId === 'deep_cut' || tierId === 'brillion';

  // Original Brillion Depth Combo Streak: 2+ Rare/Deep Cut/Brillion in a row earns +10/+20/+30... bonus!
  if (isDeepHit) state.deepCombo = (state.deepCombo || 0) + 1;
  else state.deepCombo = 0;
  const comboBonus = state.deepCombo >= 2 ? (state.deepCombo - 1) * 10 : 0;

  // Original Brillion Pressure Bet (2x Risk/Reward once per dive — requires Deep Cut or Brillion!)
  const wasBetArmed = Boolean(state.pressureBetArmed);
  const isBetWin = tierId === 'deep_cut' || tierId === 'brillion';
  let earnedPoints = tier.points;
  let betOutcome = null; // 'won' | 'crushed' | null
  if (state.pressureBetArmed) {
    state.pressureBetUsed = true;
    state.pressureBetArmed = false;
    if (isBetWin) {
      earnedPoints = tier.points * 2;
      betOutcome = 'won';
    } else {
      earnedPoints = 0;
      betOutcome = 'crushed';
    }
  }
  earnedPoints += comboBonus;
  // Depth is ALWAYS strictly 10x total points (including Pressure Bet 2x & Depth Combo bonuses!)
  const earnedDepth = earnedPoints * 10;

  state.score += earnedPoints;
  state.depth = state.score * 10;

  const record = {
    questionIndex: state.qIndex,
    userInput: trimmed,
    matchedName: matched ? matched.name : null,
    tierId,
    points: earnedPoints,
    depth: earnedDepth,
    betOutcome,
    comboAtHit: state.deepCombo,
    comboBonus,
    quip: matched?.quip || '',
    timedOut,
    chosenSide: state.chosenSides[state.qIndex] || 'A'
  };
  state.results.push(record);

  els.questionCard.classList.add('hidden');
  els.answerForm.classList.add('hidden');
  els.revealPanel.classList.remove('hidden');
  els.revealResultBox.classList.add('hidden');

  const displayWord = matched ? `"${matched.name.toUpperCase()}"` : '"NOTHING LANDED"';
  els.revealUserAnswer.textContent = displayWord;

  const getRankSvg = (tid) => {
    switch (tid) {
      case 'brillion':
        // Radiant golden 8-point Brillion star
        return `<svg viewBox="0 0 32 32" width="60" height="60"><polygon points="16,2 19,12 30,16 19,20 16,30 13,20 2,16 13,12" fill="#fde047"/><polygon points="16,7 18,13 25,16 18,19 16,25 14,19 7,16 14,13" fill="#ffffff"/></svg>`;
      case 'deep_cut':
        // Blazing violet-white Starlight comet
        return `<svg viewBox="0 0 32 32" width="58" height="58"><polygon points="22,4 24,10 30,12 24,14 22,20 20,14 14,12 20,10" fill="#e9d5ff"/><rect x="8" y="16" width="8" height="3" fill="#d896ff"/><rect x="4" y="21" width="10" height="3" fill="#c084fc"/><rect x="2" y="26" width="6" height="2" fill="#a855f7"/></svg>`;
      case 'rare':
        // Glowing Aurora sky ribbons
        return `<svg viewBox="0 0 32 32" width="58" height="58"><rect x="4" y="18" width="24" height="4" fill="#ff5c93"/><rect x="6" y="13" width="20" height="4" fill="#f472b6"/><rect x="9" y="8" width="14" height="4" fill="#38bdf8"/><rect x="12" y="4" width="8" height="3" fill="#a7f3d0"/></svg>`;
      case 'schooler':
        // Crisp sky-blue pixel Cloud
        return `<svg viewBox="0 0 32 32" width="56" height="56"><rect x="11" y="10" width="10" height="5" fill="#7dd3fc"/><rect x="7" y="14" width="18" height="6" fill="#38bdf8"/><rect x="5" y="18" width="22" height="5" fill="#0ea5e9"/></svg>`;
      case 'too_clever':
        // Bright crackling orange Spark bolt!
        return `<svg viewBox="0 0 32 32" width="58" height="58"><polygon points="18,2 7,17 15,17 12,30 25,13 17,13" fill="#ff7a00"/><polygon points="17,6 10,16 16,16 14,25 22,14 16,14" fill="#ffcc00"/><rect x="4" y="8" width="3" height="3" fill="#ffaa00"/><rect x="25" y="20" width="3" height="3" fill="#ffaa00"/></svg>`;
      case 'plankton':
        // Barren ground rock silhouette
        return `<svg viewBox="0 0 32 32" width="54" height="54"><polygon points="4,26 10,14 18,17 24,11 28,26" fill="#64748b"/><polygon points="10,14 14,26 4,26" fill="#94a3b8"/></svg>`;
      default:
        // Grounded flat horizon
        return `<svg viewBox="0 0 32 32" width="54" height="54"><rect x="4" y="18" width="24" height="3" fill="#64748b"/><rect x="9" y="23" width="14" height="2" fill="#475569"/></svg>`;
    }
  };

  let brillionSoundPlayed = false;

  const finalizeReveal = () => {
    els.sinkOceanStage.classList.add('hidden');
    els.hudScore.textContent = String(state.score);
    els.hudDepth.textContent = `${state.depth.toLocaleString()}m`;
    updateOceanDepth(state.score);
    renderDiveDots();
    if (!brillionSoundPlayed) {
      sound.playTier(tierId);
    }

    els.revealRankArt.innerHTML = getRankSvg(tierId);
    els.revealRankArt.className = `reveal-rank-art tier-glow-${tierId}` +
      (tierId === 'too_clever' ? ' crackling' : '') +
      (tierId === 'brillion' ? ' brillion-glow' : '');

    els.revealTierBadge.textContent = tier.label;
    els.revealTierBadge.style.color = tier.color;
    els.revealTierBadge.className = `reveal-rank-title tier-glow-${tierId}` +
      (tierId === 'too_clever' ? ' crackling-text' : '');

    els.revealFinalAnswer.textContent = matched
      ? `"${matched.name}"`
      : `"${trimmed}"`;

    let ptsLine = `+${earnedPoints} PTS · rise ${earnedDepth.toLocaleString()}m`;
    if (betOutcome === 'won') ptsLine = `🚀 SKY BET 2×! +${earnedPoints} PTS · ${earnedDepth.toLocaleString()}m`;
    else if (betOutcome === 'crushed') ptsLine = `💥 SKY BET DROPPED! 0 PTS (needed Starlight or Brillion)`;
    if (comboBonus > 0) ptsLine += ` · 🔥 ${state.deepCombo}× COMBO (+${comboBonus})`;

    els.revealPoints.textContent = ptsLine;
    els.revealPoints.style.color = betOutcome === 'crushed' ? '#f87171' : (betOutcome === 'won' ? '#fbbf24' : tier.color);
    if (els.hudCombo) {
      if (state.deepCombo >= 2) {
        els.hudCombo.textContent = `🔥 ${state.deepCombo}× COMBO`;
        els.hudCombo.classList.remove('hidden');
      } else {
        els.hudCombo.classList.add('hidden');
      }
    }

    els.revealQuip.textContent = record.quip || tier.description;
    els.btnNext.textContent = state.qIndex === 6 ? 'VIEW SUMMIT ▲' : 'ASCEND ▲';
    els.revealResultBox.classList.remove('hidden');
    setTimeout(() => els.btnNext.focus(), 60);
  };

  // If no answer / Grounded -> show clean Grounded reveal right away!
  if (tierId === 'miss') {
    finalizeReveal();
    return;
  }

  // True proportional Sky Ascent Shaft:
  // Normal: 1,580px (0m -> 100m at ~14px/m).
  // 2x Sky Bet armed: 3,020px so Starlight (+170m) & Brillion (+200m) soar proportionally WAY higher above Aurora (+60m)!
  sound.playSplashDive();
  els.sinkOceanStage.classList.remove('hidden');
  const camTrack = document.getElementById('sink-camera-track');
  const stageH = els.sinkOceanStage.clientHeight || 420;
  const pxPerMeter = 14;
  const trackH = wasBetArmed ? 3020 : 1580;
  const startY = trackH - 65;
  const sinkStops = [
    { id: 'plankton',   meters: 10 },
    { id: 'too_clever', meters: 16 },
    { id: 'schooler',   meters: 30 },
    { id: 'rare',       meters: 60 },
    { id: 'deep_cut',   meters: wasBetArmed ? 170 : 85 },
    { id: 'brillion',   meters: wasBetArmed ? 200 : 100 }
  ].map(s => ({ ...s, yPx: Math.round(startY - s.meters * pxPerMeter) }));

  if (camTrack) {
    camTrack.style.height = `${trackH}px`;
  }

  const startBanner = `<div class="sink-start-marker mono" style="top:${trackH - 42}px">LAUNCHING FROM ${prevDepth.toLocaleString()}m ▲${wasBetArmed ? ' · 🚀 2× BET ARMED' : ''}</div>`;
  els.sinkLinesLayer.innerHTML = startBanner + sinkStops.map(s => {
    const t = TIERS[s.id];
    const isDoubled = wasBetArmed && (s.id === 'deep_cut' || s.id === 'brillion');
    const stepDepthDisplay = s.meters * 10;
    const cumDepth = prevDepth + stepDepthDisplay;
    const betTag = isDoubled ? ' (2×!)' : '';
    return `<div class="sink-depth-line zone-${s.id} mono" data-stop="${s.id}" style="top:${s.yPx}px">${t.label} · +${s.meters}m${betTag} → ${cumDepth.toLocaleString()}m</div>`;
  }).join('');

  const ZONE_GLOW = {
    plankton:   { border: '#94a3b8', bg: 'rgba(15, 23, 42, 0.72)', shadow: '0 0 12px rgba(148, 163, 184, 0.35)', bright: 0.95 },
    too_clever: { border: '#ff8800', bg: 'rgba(42, 22, 6, 0.80)',  shadow: '0 0 22px rgba(255, 136, 0, 0.75)',   bright: 1.08 },
    schooler:   { border: '#38bdf8', bg: 'rgba(8, 30, 52, 0.80)',  shadow: '0 0 24px rgba(56, 189, 248, 0.75), 0 0 42px rgba(56, 189, 248, 0.35)', bright: 1.12 },
    rare:       { border: '#ff5c93', bg: 'rgba(46, 12, 32, 0.84)', shadow: '0 0 32px rgba(255, 92, 147, 0.9), 0 0 60px rgba(255, 92, 147, 0.5)',   bright: 1.24 },
    deep_cut:   { border: '#d896ff', bg: 'rgba(38, 14, 58, 0.88)', shadow: '0 0 40px rgba(216, 150, 255, 1), 0 0 78px rgba(192, 132, 252, 0.78), 0 0 115px rgba(233, 213, 255, 0.42)', bright: 1.38 },
    brillion:   { border: '#fef08a', bg: 'rgba(58, 42, 6, 0.92)',  shadow: '0 0 46px #fde047, 0 0 92px #f59e0b, 0 0 140px rgba(254, 240, 138, 0.85)', bright: 1.6 }
  };
  const applyPillZoneGlow = (zoneId, heightFrac = 0) => {
    const g = ZONE_GLOW[zoneId] || ZONE_GLOW.plankton;
    const boostedBright = Math.min(1.68, g.bright + heightFrac * 0.08);
    els.sinkingAnswerPill.style.borderColor = g.border;
    els.sinkingAnswerPill.style.background = g.bg;
    els.sinkingAnswerPill.style.boxShadow = g.shadow;
    els.sinkingAnswerPill.style.filter = `brightness(${boostedBright.toFixed(2)})`;
  };

  const targetIdx = sinkStops.findIndex(s => s.id === tierId);
  const targetStop = sinkStops[targetIdx];
  const extraLiftPx = (betOutcome === 'won' || comboBonus > 0) ? 44 : 0;
  const endY = Math.max(48, targetStop.yPx - extraLiftPx);

  if (camTrack) {
    camTrack.classList.remove('brillion-slow');
    const initCam = Math.max(0, Math.min(trackH - stageH, startY - stageH * 0.65));
    camTrack.style.transform = `translateY(-${initCam.toFixed(1)}px)`;
  }
  applyPillZoneGlow('plankton', 0);
  els.sinkingAnswerPill.style.top = `${startY}px`;
  els.sinkingAnswerPill.classList.remove('crackling-pill', 'brillion-slow', 'brillion-flash-pill');

  // Continuous 60fps upward sky ascent: starts slow near barren ground, accelerates higher, glows brighter every zone!
  let curY = startY;
  let lastTs = null;
  let nextCrossIdx = 0;
  let activeZoneId = 'plankton';
  const maxClimbSpan = Math.max(1350, startY - 120);

  const animateContinuousAscent = (ts) => {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const heightFactor = Math.min(1, (startY - curY) / maxClimbSpan);
    let speed = 255 + heightFactor * (wasBetArmed ? 720 : 430);
    const distLeft = curY - endY;
    if (tierId === 'brillion' && distLeft < 190) {
      speed = Math.max(130, speed * (distLeft / 190));
    } else if (tierId === 'too_clever' && distLeft < 95) {
      speed = Math.max(115, speed * (distLeft / 95));
    } else if (distLeft < 70) {
      speed = Math.max(150, speed * (distLeft / 70));
    }

    curY = Math.max(endY, curY - speed * dt);
    els.sinkingAnswerPill.style.top = `${curY.toFixed(1)}px`;

    if (camTrack) {
      const camOffset = Math.max(0, Math.min(trackH - stageH, curY - stageH * 0.46));
      camTrack.style.transform = `translateY(-${camOffset.toFixed(1)}px)`;
    }

    // Light up each sky altitude line & intensify brightness the exact instant we rise past it!
    while (nextCrossIdx <= targetIdx && curY <= sinkStops[nextCrossIdx].yPx + 2) {
      const crossedStop = sinkStops[nextCrossIdx];
      const stepTier = TIERS[crossedStop.id];
      const lineEl = els.sinkLinesLayer.querySelector(`[data-stop="${crossedStop.id}"]`);
      if (lineEl) lineEl.classList.add('crossed');
      activeZoneId = crossedStop.id;
      applyPillZoneGlow(activeZoneId, heightFactor);
      const livePts = nextCrossIdx === targetIdx ? earnedPoints : stepTier.points;
      els.hudScore.textContent = String(prevScore + livePts);
      els.hudDepth.textContent = `${((prevScore + livePts) * 10).toLocaleString()}m`;
      updateOceanDepth(prevScore + livePts);
      sound.playDescentTick(nextCrossIdx);
      nextCrossIdx += 1;
    }

    if (curY > endY + 0.5) {
      requestAnimationFrame(animateContinuousAscent);
      return;
    }

    // Reached final altitude with full zone radiance!
    applyPillZoneGlow(tierId, 1);
    if (tierId === 'too_clever') {
      els.sinkingAnswerPill.classList.add('crackling-pill');
      setTimeout(finalizeReveal, 1050);
    } else if (tierId === 'brillion') {
      els.sinkingAnswerPill.classList.add('brillion-flash-pill');
      const flash = document.getElementById('brillion-flash-overlay');
      if (flash) {
        flash.classList.remove('active');
        void flash.offsetWidth;
        flash.classList.add('active');
      }
      brillionSoundPlayed = true;
      sound.playTier('brillion');
      setTimeout(finalizeReveal, 1180);
    } else {
      setTimeout(finalizeReveal, 360);
    }
  };

  requestAnimationFrame(animateContinuousAscent);
}

function advanceQuestion() {
  if (!state.awaitingNext) return;
  sound.playDescend();
  if (state.qIndex < 6) {
    state.qIndex += 1;
    showCategoryChoice(state.qIndex);
  } else {
    finishPuzzle();
  }
}

function finishPuzzle() {
  const pid = state.activePuzzle.id;
  const prevRec = state.save.completed[pid];
  const firstTime = !prevRec;
  const prevPts = getLifetimeScore(state.save);
  const prevLvl = getLevelInfo(prevPts).current.level;

  if (firstTime) {
    state.save.completed[pid] = {
      firstScore: state.score,
      score: state.score,
      depth: state.depth,
      results: state.results,
      datePlayed: new Date().toISOString()
    };

    const st = state.save.stats;
    st.gamesPlayed += 1;
    st.totalDepth += state.depth;
    const earnedXp = isSupporterUnlocked() ? Math.round(state.score * 1.25) : state.score;
    st.lifetimeScore = prevPts + earnedXp;
    if (state.score > st.bestScore) st.bestScore = state.score;
    for (const r of state.results) {
      st.tierCounts[r.tierId] = (st.tierCounts[r.tierId] || 0) + 1;
    }
    if (pid === state.todayNum) {
      if (st.lastDailyId === pid - 1) st.streak += 1;
      else if (st.lastDailyId !== pid) st.streak = 1;
      st.lastDailyId = pid;
      if (st.streak > st.bestStreak) st.bestStreak = st.streak;
    }
  } else if (typeof prevRec.firstScore !== 'number') {
    prevRec.firstScore = prevRec.score;
  }

  const newLvl = getLevelInfo(getLifetimeScore(state.save)).current.level;
  state.justLeveledUp = firstTime && newLvl > prevLvl;

  // ONLY the 1st-try score counts toward the Global Average & Global Leaderboard!
  let globalSubmitPromise = null;
  if (firstTime) {
    recordPuzzleScore(pid, state.score);
    globalSubmitPromise = recordGlobalPuzzleScore(pid, state.score);
  }

  persistSave(state.save);
  updateHeaderLevelPill();
  updateLandingButtonLabel();
  renderSummary(globalSubmitPromise);
}

function updateHeaderLevelPill() {
  if (!els.headerLevelPill) return;
  const info = getLevelInfo(getLifetimeScore(state.save));
  const crown = isSupporterUnlocked() ? '👑 ' : '';
  els.headerLevelPill.textContent = `${crown}${info.current.emoji} LVL ${info.current.level}`;
  els.headerLevelPill.title = `Level ${info.current.level}: ${info.current.title} (${info.totalPts.toLocaleString()} pts)${isSupporterUnlocked() ? ' · Supporter 1.25× XP' : ''}`;
}

// ============================================================================
// SUMMARY & ARCHIVE & STATS
// ============================================================================

async function renderSummary(pendingGlobalSubmit = null) {
  await loadAltChoices();
  const chosenForPreload = state.chosenQuestions.length
    ? state.chosenQuestions
    : buildRoundPairs(state.activePuzzle).flatMap(p => [p.a, p.b].filter(Boolean));
  await Promise.all([
    preloadPuzzleMegaBanks({ questions: chosenForPreload }),
    enrichPuzzleFacts(state.activePuzzle)
  ]);
  switchView('summary');
  updateOceanDepth(state.score);

  const band = getRankBand(state.score);
  const puzzle = state.activePuzzle;

  els.summaryEdition.textContent = `BRILLION #${puzzle.id}`;
  els.summaryRankEmoji.textContent = band.emoji;
  els.summaryRankTitle.textContent = band.title;
  els.summaryRankTitle.style.color = band.color;
  els.summaryZone.textContent = band.zone;
  els.summaryDepth.textContent = `${(state.score * 10).toLocaleString()}m`;
  els.summaryScore.textContent = `${state.score.toLocaleString()} / 1,010`;
  els.shareToast.classList.add('hidden');

  // Show Friend Challenge Win/Tie/Loss Comparison Banner if playing a challenged Brillion
  if (els.challengeResultBanner) {
    const ch = state.activeChallenge;
    if (ch && ch.puzzleId === puzzle.id) {
      const diff = state.score - ch.score;
      els.challengeResultBanner.className = 'challenge-result-banner';
      if (diff > 0) {
        els.challengeResultBanner.classList.add('win');
        els.challengeResultBanner.textContent = `🏆 YOU BEAT ${ch.by.toUpperCase()} BY +${diff} PTS! (${state.score} vs ${ch.score}) — Send a counter-challenge below!`;
      } else if (diff === 0) {
        els.challengeResultBanner.classList.add('tie');
        els.challengeResultBanner.textContent = `🤝 DEAD HEAT! You tied ${ch.by} at ${state.score} pts (${(state.score * 10).toLocaleString()}m)!`;
      } else {
        els.challengeResultBanner.classList.add('loss');
        els.challengeResultBanner.textContent = `🔥 ${ch.by} leads by ${Math.abs(diff)} pts (${ch.score} vs ${state.score}) — Replay or challenge someone else!`;
      }
      els.challengeResultBanner.classList.remove('hidden');
    } else {
      els.challengeResultBanner.classList.add('hidden');
    }
  }

  // Render Diver Level & XP Progress Bar (+ Level Up Celebration!)
  const lvlInfo = getLevelInfo(getLifetimeScore(state.save));
  els.summaryLevelTitle.textContent = `${lvlInfo.current.emoji} LVL ${lvlInfo.current.level} · ${lvlInfo.current.title}`;
  els.summaryLevelXp.textContent = lvlInfo.next
    ? `${lvlInfo.totalPts.toLocaleString()} / ${lvlInfo.next.minPts.toLocaleString()} PTS → LVL ${lvlInfo.next.level}`
    : `${lvlInfo.totalPts.toLocaleString()} PTS · MAX LEVEL!`;
  els.summaryLevelFill.style.width = `${lvlInfo.pct}%`;

  if (state.justLeveledUp) {
    els.levelUpBanner.textContent = `🎉 LEVEL UP! YOU REACHED LVL ${lvlInfo.current.level} — ${lvlInfo.current.title.toUpperCase()}!`;
    els.levelUpBanner.classList.remove('hidden');
    sound.playTier('brillion');
    state.justLeveledUp = false;
  } else {
    els.levelUpBanner.classList.add('hidden');
  }

  // Render live Global Score Distribution Bell Curve + Opt-In Global Leaderboard
  const savedRec = state.save?.completed?.[puzzle.id];
  const officialFirstScore = savedRec
    ? (typeof savedRec.firstScore === 'number' ? savedRec.firstScore : savedRec.score)
    : state.score;
  renderScoreBellCurve(state.score, puzzle.id, pendingGlobalSubmit);
  renderGlobalLeaderboard(puzzle.id, officialFirstScore, state.isReplayRun);

  els.summaryBreakdown.innerHTML = '';
  const pairsForSummary = state.roundPairs.length === 7 ? state.roundPairs : buildRoundPairs(puzzle);
  state.results.forEach((r, idx) => {
    const q = state.chosenQuestions[idx]
      || (r.chosenSide === 'B' && pairsForSummary[idx]?.b ? pairsForSummary[idx].b : puzzle.questions[idx]);
    const tier = TIERS[r.tierId];
    const twist = getBrillionTwist(q, puzzle.id, idx);
    const allGrouped = getAllTieredAnswers(q, twist);

    // Build flat searchable entries with quip lookup
    const quipMap = new Map();
    for (const a of q.answers) {
      if (a.quip) quipMap.set(a.name.toLowerCase(), a.quip);
    }

    const tierOrder = ['brillion', 'deep_cut', 'rare', 'schooler', 'too_clever', 'plankton'];
    const allEntries = [];
    for (const tid of tierOrder) {
      const names = (allGrouped[tid] || []).slice().sort((x, y) => x.localeCompare(y));
      for (const name of names) {
        allEntries.push({
          name,
          tierId: tid,
          quip: quipMap.get(name.toLowerCase()) || ''
        });
      }
    }

    const item = document.createElement('div');
    item.className = 'breakdown-item';

    const header = document.createElement('div');
    header.className = 'breakdown-summary';
    const cleanRaw = (r.userInput === '(Time Up)' || r.userInput === '(Skipped)' || r.userInput === 'nothing') ? '' : (r.userInput || '');
    const displayAns = r.matchedName ? `"${r.matchedName}"` : `"${cleanRaw}"`;
    const twistLine = twist ? `<span class="catch-twist-badge">⚡ ${escapeHtml(twist.label)}</span>` : '';
    header.innerHTML = `
      <div class="catch-row-left">
        <span class="catch-num mono">${idx + 1}</span>
        <span class="catch-icon">${tier.emoji}</span>
        <div class="breakdown-left">
          <span class="breakdown-q">${escapeHtml(q.prompt.replace(/\s*\[(?:World Geography|Periodic Table & Science|Pop Culture & Movies|Famous People|Food, Drink & Culture|Pack|Daily|Round)[^\]]*\]/gi, '').trim())}</span>
          ${twistLine}
          <span class="breakdown-ans">${escapeHtml(displayAns)}</span>
        </div>
      </div>
      <div class="breakdown-right">
        <span class="catch-pts mono" style="color:${tier.color}">${r.points}</span>
        <span class="catch-toggle mono">+</span>
      </div>
    `;

    const drawer = document.createElement('div');
    drawer.className = 'breakdown-drawer hidden';

    // Filter tabs: All + each non-empty tier with exact counts
    const tabsWrap = document.createElement('div');
    tabsWrap.className = 'tier-filter-tabs';

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'catch-search';
    searchInput.placeholder = 'Search All answers...';

    const listWrap = document.createElement('div');
    listWrap.className = 'catch-answer-list';

    let activeFilter = 'all';

    const renderFilteredList = () => {
      const query = searchInput.value.trim().toLowerCase();
      const filtered = allEntries.filter(ent => {
        if (activeFilter !== 'all' && ent.tierId !== activeFilter) return false;
        if (query && !ent.name.toLowerCase().includes(query)) return false;
        return true;
      });

      if (!filtered.length) {
        listWrap.innerHTML = `<div class="catch-empty">No matching answers found.</div>`;
        return;
      }

      const cap = 200;
      const slice = filtered.slice(0, cap);
      listWrap.innerHTML = slice.map(ent => {
        const t = TIERS[ent.tierId];
        return `
          <div class="catch-answer-row">
            <div class="catch-answer-main">
              <span>${t.emoji}</span>
              <div>
                <div class="catch-answer-name">${escapeHtml(ent.name)}</div>
                ${ent.quip ? `<div class="catch-answer-quip">${escapeHtml(ent.quip)}</div>` : ''}
              </div>
            </div>
            <span class="catch-answer-pts mono" style="color:${t.color}">+${t.points}</span>
          </div>
        `;
      }).join('');

      if (filtered.length > cap) {
        const more = document.createElement('div');
        more.className = 'catch-empty';
        more.textContent = `Showing ${cap} of ${filtered.length.toLocaleString()} answers — type in the search bar to filter.`;
        listWrap.appendChild(more);
      }
    };

    const tabDefs = [{ id: 'all', label: 'All', count: allEntries.length, color: '#ffffff' }];
    for (const tid of tierOrder) {
      const c = (allGrouped[tid] || []).length;
      if (c > 0) {
        tabDefs.push({ id: tid, label: TIERS[tid].shortLabel, count: c, color: TIERS[tid].color });
      }
    }

    tabDefs.forEach(td => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tier-tab${td.id === 'all' ? ' active' : ''}`;
      btn.style.color = td.color;
      btn.innerHTML = `${td.label}<span class="tier-tab-count">${td.count.toLocaleString()}</span>`;
      btn.addEventListener('click', () => {
        activeFilter = td.id;
        tabsWrap.querySelectorAll('.tier-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        searchInput.placeholder = td.id === 'all'
          ? 'Search All answers...'
          : `Search ${TIERS[td.id].label} answers...`;
        renderFilteredList();
      });
      tabsWrap.appendChild(btn);
    });

    searchInput.addEventListener('input', renderFilteredList);

    drawer.appendChild(tabsWrap);
    drawer.appendChild(searchInput);
    drawer.appendChild(listWrap);

    let renderedOnce = false;
    header.addEventListener('click', () => {
      const nowHidden = drawer.classList.toggle('hidden');
      header.querySelector('.catch-toggle').textContent = nowHidden ? '+' : '−';
      if (!nowHidden && !renderedOnce) {
        renderedOnce = true;
        renderFilteredList();
      }
    });

    item.appendChild(header);
    item.appendChild(drawer);
    els.summaryBreakdown.appendChild(item);
  });
}

const PUZZLE_SCORES_KEY = 'brillion_puzzle_scores_v1';
const GLOBAL_SYNCED_KEY = 'brillion_global_synced_v4';
const SCORES_API_BASE = 'https://brillion-scores.brillion.workers.dev';
const LEADERBOARD_USER_KEY = 'brillion_username_v1';
const LEADERBOARD_UID_KEY = 'brillion_uid_v1';

function sanitizePid(puzzleId) {
  return String(puzzleId || '0').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 36) || '0';
}

function getOrCreatePlayerUid() {
  let uid = localStorage.getItem(LEADERBOARD_UID_KEY);
  if (!uid) {
    uid = 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    localStorage.setItem(LEADERBOARD_UID_KEY, uid);
  }
  return uid;
}

function getSyncedMap() {
  try { return JSON.parse(localStorage.getItem(GLOBAL_SYNCED_KEY) || '{}') || {}; }
  catch (_) { return {}; }
}

function markSynced(pid) {
  try {
    const m = getSyncedMap();
    m[pid] = true;
    localStorage.setItem(GLOBAL_SYNCED_KEY, JSON.stringify(m));
  } catch (_) {}
}

async function fetchGlobalPuzzleStats(puzzleId) {
  const pid = sanitizePid(puzzleId);
  try {
    const r = await fetch(`${SCORES_API_BASE}/puzzle?id=${encodeURIComponent(pid)}`, { cache: 'no-store' });
    if (!r.ok) return null;
    return await r.json();
  } catch (_) {
    return null;
  }
}

// Records a player's EXACT anonymous score globally via Cloudflare Workers + KV (100,000 req/day!)
async function recordGlobalPuzzleScore(puzzleId, score) {
  const pid = sanitizePid(puzzleId);
  const synced = getSyncedMap();
  if (synced[pid]) return null;
  const uid = getOrCreatePlayerUid();
  const clamped = Math.max(0, Math.min(1010, Math.round(Number(score) || 0)));
  try {
    const res = await fetch(`${SCORES_API_BASE}/score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ puzzleId: pid, uid, score: clamped })
    });
    if (res.ok) {
      markSynced(pid);
      return await res.json();
    }
    return null;
  } catch (_) {
    return null;
  }
}

// Auto-sync any previously completed puzzles on this device to Cloudflare KV (anonymous 1st-try score)
async function syncCompletedScoresToGlobal() {
  const completed = state.save?.completed || {};
  const synced = getSyncedMap();
  const jobs = [];
  for (const [pid, rec] of Object.entries(completed)) {
    const clean = sanitizePid(pid);
    const sc = rec && (typeof rec.firstScore === 'number' ? rec.firstScore : rec.score);
    if (!synced[clean] && typeof sc === 'number') {
      jobs.push(recordGlobalPuzzleScore(clean, sc));
    }
  }
  await Promise.all(jobs.slice(0, 12));
}

function getPuzzleScoreLog(puzzleId) {
  try {
    const all = JSON.parse(localStorage.getItem(PUZZLE_SCORES_KEY) || '{}');
    return Array.isArray(all[puzzleId]) ? all[puzzleId] : [];
  } catch (_) {
    return [];
  }
}

function recordPuzzleScore(puzzleId, score) {
  try {
    const all = JSON.parse(localStorage.getItem(PUZZLE_SCORES_KEY) || '{}');
    if (!Array.isArray(all[puzzleId])) all[puzzleId] = [];
    all[puzzleId].push(Number(score) || 0);
    if (all[puzzleId].length > 500) all[puzzleId] = all[puzzleId].slice(-500);
    localStorage.setItem(PUZZLE_SCORES_KEY, JSON.stringify(all));
  } catch (_) {}
}

function drawBellCurveSvg(score, mean, sd, labelText) {
  const wrap = document.getElementById('bell-curve-svg-wrap');
  const pctEl = document.getElementById('bell-percentile');
  const peakLabelEl = document.getElementById('bell-peak-label');
  if (!wrap) return;

  const maxScore = 1010;
  if (peakLabelEl) peakLabelEl.textContent = labelText;

  const W = 360;
  const H = 92;
  const baseY = 82;
  const amp = 62;

  const gaussian = (x) => Math.exp(-0.5 * Math.pow((x - mean) / sd, 2));

  // Build smooth SVG path for the bell curve
  const pts = [];
  for (let i = 0; i <= 72; i++) {
    const s = (i / 72) * maxScore;
    const px = (s / maxScore) * W;
    const py = baseY - gaussian(s) * amp;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const linePath = `M ${pts.join(' L ')}`;
  const areaPath = `M 0,${baseY} L ${pts.join(' L ')} L ${W},${baseY} Z`;

  // Player marker position + normal CDF percentile
  const clamped = Math.max(0, Math.min(maxScore, score));
  const ux = (clamped / maxScore) * W;
  const uy = baseY - gaussian(clamped) * amp;
  const z = (clamped - mean) / sd;
  const erf = (v) => {
    const sign = v < 0 ? -1 : 1;
    const a = Math.abs(v);
    const t = 1 / (1 + 0.3275911 * a);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
    return sign * y;
  };
  const cdf = 0.5 * (1 + erf(z / Math.SQRT2));
  const topPct = Math.max(1, Math.min(99, Math.round((1 - cdf) * 100)));
  if (pctEl) {
    pctEl.textContent = score >= 750 ? `🌟 Top ${topPct}% · Sky Legend!` : `Top ${topPct}% of players`;
  }

  const peakX = (mean / maxScore) * W;
  const labelX = Math.max(34, Math.min(W - 34, ux));

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="Score distribution bell curve">
      <defs>
        <linearGradient id="bellGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#64748b" stop-opacity="0.35"/>
          <stop offset="34%" stop-color="#38bdf8" stop-opacity="0.55"/>
          <stop offset="65%" stop-color="#c084fc" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.7"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#bellGrad)" />
      <path d="${linePath}" fill="none" stroke="#7dd3fc" stroke-width="2" />
      <line x1="${peakX.toFixed(1)}" y1="20" x2="${peakX.toFixed(1)}" y2="${baseY}" stroke="rgba(125,211,252,0.35)" stroke-dasharray="3 3" stroke-width="1" />
      <line x1="${ux.toFixed(1)}" y1="14" x2="${ux.toFixed(1)}" y2="${baseY}" stroke="#f45b84" stroke-width="2.5" />
      <circle cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="4.5" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
      <text x="${labelX.toFixed(1)}" y="11" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">YOU · ${score}</text>
    </svg>
  `;
}

async function renderScoreBellCurve(score, puzzleId, pendingGlobalSubmit = null) {
  // 1. Instant initial baseline render while live global stats sync
  drawBellCurveSvg(score, 350, 150, 'LOADING ALL-PLAYER AVG...');

  // 2. Ensure this player's anonymous 1st-try score is recorded globally (even without leaderboard opt-in!),
  //    and use the fresh POST response directly so Cloudflare KV eventual consistency never hides their score!
  let globalStats = null;
  if (pendingGlobalSubmit) {
    try { globalStats = await pendingGlobalSubmit; } catch (_) {}
  } else if (state.save?.completed?.[puzzleId]) {
    const rec = state.save.completed[puzzleId];
    const sc = typeof rec.firstScore === 'number' ? rec.firstScore : rec.score;
    try { globalStats = await recordGlobalPuzzleScore(puzzleId, sc); } catch (_) {}
  }

  if (!globalStats || !globalStats.totalPlays) {
    globalStats = await fetchGlobalPuzzleStats(puzzleId);
  }

  if (globalStats && globalStats.totalPlays > 0) {
    const pWord = globalStats.totalPlays === 1 ? 'player' : 'players';
    drawBellCurveSvg(score, globalStats.mean, globalStats.sd, `ALL PLAYERS AVG ${globalStats.mean} (${globalStats.totalPlays} ${pWord})`);
  } else {
    drawBellCurveSvg(score, 350, 150, 'AVG 350 (baseline)');
  }
}

// ============================================================================
// OPT-IN GLOBAL LEADERBOARD (Cloudflare Workers + KV · Top 50 per Brillion!)
// ============================================================================

async function saveLeaderboardScore(puzzleId, username, score) {
  const pid = sanitizePid(puzzleId);
  const uid = getOrCreatePlayerUid();
  const cleanName = String(username || '').replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 18);
  if (!cleanName) return null;
  localStorage.setItem(LEADERBOARD_USER_KEY, cleanName);

  const clampedScore = Math.max(0, Math.min(1010, Math.round(Number(score) || 0)));
  try {
    const res = await fetch(`${SCORES_API_BASE}/score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        puzzleId: pid,
        uid,
        score: clampedScore,
        username: cleanName,
        crown: isSupporterUnlocked() ? 1 : 0
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    markSynced(pid);
    if (data && data.totalPlays > 0) {
      const pWord = data.totalPlays === 1 ? 'player' : 'players';
      drawBellCurveSvg(clampedScore, data.mean, data.sd, `ALL PLAYERS AVG ${data.mean} (${data.totalPlays} ${pWord})`);
    }
    return Array.isArray(data?.leaderboard) ? data.leaderboard : [];
  } catch (_) {
    return null;
  }
}

function drawLeaderboardRows(listEl, countEl, entries) {
  const myUid = getOrCreatePlayerUid();
  if (countEl) {
    countEl.textContent = entries.length
      ? `${entries.length} ${entries.length === 1 ? 'player' : 'players'} ranked`
      : 'Be the first to opt in!';
  }
  if (!entries.length) {
    listEl.innerHTML = `<div class="lb-empty">No opted-in scores for this Brillion yet. Enter a username above to claim #1!</div>`;
    return;
  }
  listEl.innerHTML = entries.map((ent, idx) => {
    const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
    const band = getRankBand(ent.s || 0);
    const isMe = ent.id === myUid;
    const crown = ent.c ? '👑 ' : '';
    return `
      <div class="lb-row${isMe ? ' me' : ''}">
        <div class="lb-row-left">
          <span class="lb-rank mono">${medal}</span>
          <span class="lb-name">${crown}${escapeHtml(ent.u || 'Player')}</span>
        </div>
        <div class="lb-row-right mono">
          <span style="color:${band.color};font-weight:800">${band.emoji} ${ent.s}</span>
          <span style="color:#7f97b4;font-size:11px">${((ent.s || 0) * 10).toLocaleString()}m</span>
        </div>
      </div>
    `;
  }).join('');
}

async function renderGlobalLeaderboard(puzzleId, firstTryScore, isReplayRun = false) {
  const listEl = document.getElementById('lb-list');
  const countEl = document.getElementById('lb-count');
  const form = document.getElementById('lb-optin-form');
  const input = document.getElementById('lb-username-input');
  const statusEl = document.getElementById('lb-status');
  if (!listEl || !form || !input) return;

  const savedUser = localStorage.getItem(LEADERBOARD_USER_KEY) || '';
  if (savedUser && !input.value) input.value = savedUser;

  if (isReplayRun) {
    form.classList.add('hidden');
    if (statusEl) {
      statusEl.style.color = '#fbbf24';
      statusEl.textContent = `↻ Replay Practice — Replay scores cannot enter the leaderboard or affect the global average. Only your 1st-try score (${firstTryScore} pts) counts.`;
      statusEl.classList.remove('hidden');
    }
  } else {
    form.classList.remove('hidden');
    if (statusEl) statusEl.classList.add('hidden');
  }
  listEl.innerHTML = `<div class="lb-empty">Loading global leaderboard...</div>`;

  const data = await fetchGlobalPuzzleStats(puzzleId);
  const entries = Array.isArray(data?.leaderboard) ? data.leaderboard : [];
  drawLeaderboardRows(listEl, countEl, entries);

  form.onsubmit = async (e) => {
    e.preventDefault();
    if (isReplayRun) return;
    const uname = input.value.trim();
    if (!uname) {
      if (statusEl) {
        statusEl.style.color = '#f87171';
        statusEl.textContent = 'Please enter a username first!';
        statusEl.classList.remove('hidden');
      }
      input.focus();
      return;
    }
    const btn = document.getElementById('btn-lb-submit');
    if (btn) { btn.disabled = true; btn.textContent = 'Posting...'; }
    const updated = await saveLeaderboardScore(puzzleId, uname, firstTryScore);
    if (btn) { btn.disabled = false; btn.textContent = 'Post Score ↑'; }
    if (updated) {
      drawLeaderboardRows(listEl, countEl, updated);
      if (statusEl) {
        statusEl.style.color = '#34d399';
        statusEl.textContent = `🏆 Posted "${uname}" (${firstTryScore} pts · 1st try) to the Global Leaderboard!`;
        statusEl.classList.remove('hidden');
      }
      sound.playTier('rare');
    } else if (statusEl) {
      statusEl.style.color = '#f87171';
      statusEl.textContent = 'Could not reach leaderboard right now — please try again.';
      statusEl.classList.remove('hidden');
    }
  };
}

function parseChallengeFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get('p'), 10);
    const c = parseInt(params.get('c'), 10);
    if (!Number.isFinite(p) || p < 1 || !Number.isFinite(c) || c < 0) return null;
    const rawBy = params.get('by') || 'A Friend';
    const by = rawBy.replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 18) || 'A Friend';
    return { puzzleId: p, score: Math.max(0, Math.min(1010, c)), by };
  } catch (_) {
    return null;
  }
}

function renderChallengeBanner() {
  const ch = state.activeChallenge;
  if (!els.challengeBanner || !ch) return;
  els.challengeBannerTitle.textContent = `⚔️ ${ch.by.toUpperCase()} CHALLENGED YOU ON BRILLION #${ch.puzzleId}!`;
  els.challengeBannerSub.textContent = `Target to beat: ${ch.score.toLocaleString()} pts (${(ch.score * 10).toLocaleString()}m altitude) — can you rise higher?`;
  els.challengeBanner.classList.remove('hidden');
}

function copyChallengeLink() {
  const puzzle = state.activePuzzle;
  if (!puzzle) return;
  const band = getRankBand(state.score);
  const inputName = document.getElementById('lb-username-input')?.value?.trim() || '';
  const savedName = localStorage.getItem(LEADERBOARD_USER_KEY) || '';
  const byName = (inputName || savedName || 'A Friend').replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 18) || 'A Friend';

  const baseUrl = window.location.origin + window.location.pathname;
  const url = puzzle.isPack
    ? baseUrl
    : `${baseUrl}?p=${encodeURIComponent(puzzle.id)}&c=${encodeURIComponent(state.score)}&by=${encodeURIComponent(byName)}`;

  const label = puzzle.isPack ? `${puzzle.packName} #${puzzle.num}` : `Brillion #${puzzle.id}`;
  const text = [
    `⚔️ I scored ${state.score}/1,010 (${(state.score * 10).toLocaleString()}m) on ${label} — ${band.emoji} ${band.title}!`,
    `Think you know rarer trivia? Beat my score:`,
    url
  ].join('\n');

  navigator.clipboard.writeText(text).then(() => {
    els.shareToast.textContent = '⚔️ Challenge link copied! Send it to a friend to beat your score!';
    els.shareToast.classList.remove('hidden');
    setTimeout(() => els.shareToast.classList.add('hidden'), 3500);
  }).catch(() => prompt('Copy your Brillion challenge link:', text));
}

function copyShareResults() {
  const puzzle = state.activePuzzle;
  const band = getRankBand(state.score);
  const grid = state.results.map(r => TIERS[r.tierId].emoji).join('');
  const crown = isSupporterUnlocked() ? '👑 ' : '';
  const baseUrl = window.location.origin + window.location.pathname;
  const text = [
    `${crown}🌟 Brillion #${puzzle.id} — ${band.emoji} ${band.title}`,
    `Altitude: ${(state.score * 10).toLocaleString()}m (${state.score}/1,010)`,
    grid,
    baseUrl
  ].join('\n');

  navigator.clipboard.writeText(text).then(() => {
    els.shareToast.textContent = 'Copied spoiler-free results to clipboard!';
    els.shareToast.classList.remove('hidden');
    setTimeout(() => els.shareToast.classList.add('hidden'), 3000);
  }).catch(() => prompt('Copy your Brillion results:', text));
}

function renderArchiveModal() {
  els.archiveGrid.innerHTML = '';
  const allNums = getAvailableArchiveNumbers();
  const isCreator = Boolean(window.__BRILLION_CREATOR_MODE__);

  const renderTiles = (numsToRender) => {
    // Keep the quick-jump bar at the top if present
    els.archiveGrid.querySelectorAll('.archive-tile, .archive-empty-note').forEach(el => el.remove());
    const slice = numsToRender.slice(0, 120);
    for (const num of slice) {
      const puzzle = getPuzzleByNumber(num);
      const saved = state.save.completed[num];
      const isToday = num === state.todayNum;
      const isFuture = num > state.todayNum;
      const tile = document.createElement('button');
      tile.className = `archive-tile${isToday ? ' today' : ''}`;
      let scoreLine = '<span class="archive-score" style="color:#7f97b4">Not played yet →</span>';
      if (saved) {
        const band = getRankBand(saved.score);
        scoreLine = `<span class="archive-score" style="color:${band.color}">${band.emoji} ${(saved.score * 10).toLocaleString()}m (${saved.score}/1,010)</span>`;
      }
      const badgeTxt = isToday ? 'TODAY' : (isFuture ? 'FUTURE' : (saved ? 'DONE' : 'PLAY'));
      tile.innerHTML = `
        <div class="archive-top">
          <span class="archive-num">#${num}</span>
          <span class="archive-badge${saved ? ' done' : ''}"${isFuture ? ' style="color:#fde047;border-color:rgba(253,224,71,0.5)"' : ''}>${badgeTxt}</span>
        </div>
        <span class="archive-date">${puzzle.date || 'Daily Ascent'}</span>
        ${scoreLine}
      `;
      tile.addEventListener('click', () => {
        closeModal(els.modalArchive);
        startPuzzle(num, false);
      });
      els.archiveGrid.appendChild(tile);
    }
    if (numsToRender.length > slice.length) {
      const note = document.createElement('div');
      note.className = 'archive-empty-note';
      note.style.cssText = 'grid-column:1/-1;text-align:center;font-size:12px;color:#94a3b8;padding:8px';
      note.textContent = `Showing ${slice.length} of ${numsToRender.length.toLocaleString()} Brillions — type any # (1–${PUZZLES.length}) above to jump right to it!`;
      els.archiveGrid.appendChild(note);
    }
  };

  if (isCreator) {
    const bar = document.createElement('div');
    bar.style.cssText = 'grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 12px;margin-bottom:6px;border-radius:10px;background:rgba(253,224,71,0.08);border:1px solid rgba(253,224,71,0.35)';
    bar.innerHTML = `
      <span class="mono" style="font-size:11.5px;color:#fde047;font-weight:800">👑 CREATOR VAULT (${PUZZLES.length} BRILLIONS · LOCALHOST ONLY)</span>
      <input type="number" id="creator-jump-num" min="1" max="${PUZZLES.length}" placeholder="Jump to # (1-${PUZZLES.length})" style="flex:1;min-width:150px;padding:6px 10px;border-radius:6px;border:1px solid #334155;background:#0a1422;color:#fff;font-family:var(--font-mono);font-size:12px" />
      <button type="button" id="creator-jump-go" class="btn-primary" style="padding:6px 12px;font-size:12px">Play # →</button>
      <button type="button" id="creator-filter-pub" class="btn-ghost-sm">Published (#1–${state.todayNum})</button>
      <button type="button" id="creator-filter-fut" class="btn-ghost-sm">Future (#${state.todayNum + 1}–${PUZZLES.length})</button>
    `;
    els.archiveGrid.appendChild(bar);

    const inp = bar.querySelector('#creator-jump-num');
    const go = () => {
      const n = Math.max(1, Math.min(PUZZLES.length, parseInt(inp.value, 10) || 0));
      if (!n) return;
      closeModal(els.modalArchive);
      startPuzzle(n, false);
    };
    bar.querySelector('#creator-jump-go').addEventListener('click', go);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    inp.addEventListener('input', () => {
      const q = inp.value.trim();
      if (!q) { renderTiles(allNums); return; }
      renderTiles(allNums.filter(n => String(n).includes(q)));
    });
    bar.querySelector('#creator-filter-pub').addEventListener('click', () => {
      renderTiles(allNums.filter(n => n <= state.todayNum));
    });
    bar.querySelector('#creator-filter-fut').addEventListener('click', () => {
      const fut = allNums.filter(n => n > state.todayNum).reverse();
      renderTiles(fut);
    });
  }

  renderTiles(allNums);
  openModal(els.modalArchive);
}

function renderStatsModal() {
  const st = state.save.stats;
  const avgDepth = st.gamesPlayed ? Math.round(st.totalDepth / st.gamesPlayed) : 0;
  const lvlInfo = getLevelInfo(getLifetimeScore(state.save));
  els.statsKpiGrid.innerHTML = `
    <div class="kpi-box"><span class="kpi-val mono">${st.gamesPlayed}</span><span class="kpi-label">Ascents Completed</span></div>
    <div class="kpi-box"><span class="kpi-val mono gold-text">${st.bestScore}</span><span class="kpi-label">Best Score / 1,010</span></div>
    <div class="kpi-box"><span class="kpi-val mono cyan-text">${avgDepth.toLocaleString()}m</span><span class="kpi-label">Average Altitude</span></div>
    <div class="kpi-box"><span class="kpi-val mono green-text">${st.streak} 🔥</span><span class="kpi-label">Daily Streak (Best: ${st.bestStreak})</span></div>
  `;
  if (els.statsLevelCard) {
    const xpLine = lvlInfo.next
      ? `${lvlInfo.totalPts.toLocaleString()} / ${lvlInfo.next.minPts.toLocaleString()} PTS → LVL ${lvlInfo.next.level} (${lvlInfo.next.title})`
      : `${lvlInfo.totalPts.toLocaleString()} PTS · MAX LEVEL!`;
    els.statsLevelCard.innerHTML = `
      <div class="level-row-top">
        <span class="level-title">${lvlInfo.current.emoji} LVL ${lvlInfo.current.level} · ${lvlInfo.current.title}</span>
        <span class="level-xp mono">${xpLine}</span>
      </div>
      <div class="level-bar-track"><div class="level-bar-fill" style="width:${lvlInfo.pct}%"></div></div>
    `;
  }
  const counts = st.tierCounts || {};
  const maxVal = Math.max(1, ...Object.values(counts));
  const order = ['brillion', 'deep_cut', 'rare', 'schooler', 'too_clever', 'plankton', 'miss'];
  els.statsTierBars.innerHTML = order.map(tid => {
    const t = TIERS[tid];
    const c = counts[tid] || 0;
    const pct = Math.round((c / maxVal) * 100);
    return `
      <div class="tier-bar-row">
        <span style="color:${t.color};font-weight:700">${t.emoji} ${t.shortLabel}</span>
        <div class="tier-bar-track"><div class="tier-bar-inner" style="width:${pct}%;background:${t.color}"></div></div>
        <span class="mono" style="text-align:right">${c}</span>
      </div>
    `;
  }).join('');
  openModal(els.modalStats);
}

function updateLandingButtonLabel() {
  const todayDone = Boolean(state.save.completed[state.todayNum]);
  els.landingEditionLabel.textContent = `BRILLION #${state.todayNum} · TODAY'S ASCENT`;
  els.btnStartDaily.textContent = todayDone ? "View Today's Results →" : "Start Today's Ascent ↑";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// RETRO PIXEL SKY & STARFIELD CANVAS (Twinkling stars, drifting clouds & comet!)
// ============================================================================

function initOceanCanvas() {
  const canvas = document.getElementById('ocean-canvas');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Twinkling pixel stars scattered across the upper sky
  const stars = Array.from({ length: 48 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight * 0.78,
    size: Math.random() < 0.25 ? 3 : 2,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.04
  }));

  // Soft drifting pixel clouds across the mid-sky
  const clouds = Array.from({ length: 8 }, () => ({
    x: Math.random() * window.innerWidth,
    y: window.innerHeight * (0.18 + Math.random() * 0.45),
    vx: 0.14 + Math.random() * 0.22,
    w: 36 + Math.floor(Math.random() * 34),
    h: 10 + Math.floor(Math.random() * 6)
  }));

  // Glowing golden-pink Brillion star floating peacefully in the upper right sky
  let t = 0;

  function frame() {
    t += 0.03;
    ctx.clearRect(0, 0, w, h);

    // Draw twinkling pixel stars
    for (const s of stars) {
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * (s.speed * 45) + s.phase));
      ctx.fillStyle = `rgba(254, 249, 195, ${alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(s.x % w), Math.round(s.y % h), s.size, s.size);
    }

    // Draw drifting soft pixel clouds
    for (const c of clouds) {
      c.x += c.vx;
      if (c.x > w + 90) c.x = -90;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.09)';
      ctx.fillRect(Math.round(c.x), Math.round(c.y), c.w, c.h);
      ctx.fillRect(Math.round(c.x + c.w * 0.2), Math.round(c.y - c.h * 0.5), c.w * 0.6, c.h * 0.6);
    }

    // Draw radiant golden Brillion star beacon in the upper-right sky
    const bx = w * 0.85 + Math.sin(t * 0.6) * 8;
    const by = h * 0.28 + Math.cos(t * 0.9) * 8;
    const glow = ctx.createRadialGradient(bx, by, 2, bx, by, 32);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
    glow.addColorStop(0.5, 'rgba(244, 91, 132, 0.22)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(bx, by, 32, 0, Math.PI * 2);
    ctx.fill();

    // Crisp pixel star core
    ctx.fillStyle = '#fde047';
    ctx.fillRect(Math.round(bx - 2), Math.round(by - 7), 4, 14);
    ctx.fillRect(Math.round(bx - 7), Math.round(by - 2), 14, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(bx - 2), Math.round(by - 2), 4, 4);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ============================================================================
// BOOT
// ============================================================================

function boot() {
  loadWikiBanks();
  loadPacks();
  loadAltChoices();
  loadCreatorVaultIfLocal();
  initOceanCanvas();
  syncCompletedScoresToGlobal();
  applySavedTheme();
  updateHeaderLevelPill();
  updateLandingButtonLabel();
  state.activeChallenge = parseChallengeFromUrl();
  if (state.activeChallenge) renderChallengeBanner();
  if (els.btnAcceptChallenge) {
    els.btnAcceptChallenge.addEventListener('click', () => {
      if (state.activeChallenge) startPuzzle(state.activeChallenge.puzzleId, true);
    });
  }
  if (els.btnChallengeFriend) {
    els.btnChallengeFriend.addEventListener('click', copyChallengeLink);
  }
  if (els.btnDonateLink) els.btnDonateLink.href = DONATE_CHECKOUT_URL;
  els.muteIcon.textContent = sound.muted ? '🔇' : '🔊';

  // Wire Bluffing Blight controller (Online P2P + Solo Bots + Pass & Play)
  blightGame = new BluffingBlightGame({
    lobby: document.getElementById('blight-lobby'),
    onlineBox: document.getElementById('blight-online-box'),
    onlineRoomCode: document.getElementById('blight-room-code'),
    onlineStatus: document.getElementById('blight-online-status'),
    onlinePlayersList: document.getElementById('blight-online-players'),
    onlineStartBtn: document.getElementById('btn-online-start'),
    onlineNameInput: document.getElementById('blight-online-name'),
    publicRoomsList: document.getElementById('blight-public-rooms-list'),
    playArea: document.getElementById('blight-play-area'),
    winnerBox: document.getElementById('blight-winner-box'),
    winnerTitle: document.getElementById('blight-winner-title'),
    playersRow: document.getElementById('blight-players-row'),
    sporeOrb: document.getElementById('blight-spore-orb'),
    categoryLabel: document.getElementById('blight-category-label'),
    holderLabel: document.getElementById('blight-holder-label'),
    botThinking: document.getElementById('blight-bot-thinking'),
    inputWrap: document.getElementById('blight-input-wrap'),
    input: document.getElementById('blight-input'),
    callBtn: document.getElementById('btn-call-blight'),
    bluffPromptBox: document.getElementById('blight-bluff-prompt'),
    bluffPromptText: document.getElementById('blight-bluff-prompt-text'),
    bluffConfirmBtn: document.getElementById('btn-confirm-bluff'),
    feedback: document.getElementById('blight-feedback'),
    logList: document.getElementById('blight-log-list')
  });

  const lobby = document.getElementById('blight-lobby');
  const onlineBox = document.getElementById('blight-online-box');
  const localSetup = document.getElementById('blight-local-setup');
  const namesInput = document.getElementById('blight-names-input');

  document.getElementById('btn-blight-online').addEventListener('click', () => {
    lobby.classList.add('hidden');
    onlineBox.classList.remove('hidden');
    blightGame.refreshPublicRooms();
  });
  document.getElementById('btn-refresh-rooms').addEventListener('click', () => {
    blightGame.refreshPublicRooms();
  });
  document.getElementById('btn-online-host').addEventListener('click', () => {
    const nm = document.getElementById('blight-online-name').value.trim() || 'Host';
    const isPub = Boolean(document.getElementById('blight-public-toggle')?.checked);
    blightGame.hostOnlineRoom(nm, isPub);
  });
  document.getElementById('btn-online-join').addEventListener('click', () => {
    const nm = document.getElementById('blight-online-name').value.trim() || 'Diver';
    const code = document.getElementById('blight-join-code').value.trim();
    blightGame.joinOnlineRoom(code, nm);
  });
  document.getElementById('btn-online-start').addEventListener('click', () => {
    blightGame.startOnlineMatchAsHost();
  });
  document.getElementById('btn-copy-room-link').addEventListener('click', () => {
    if (!blightGame.roomCode) return;
    const url = `${window.location.href.split('#')[0]}#blight=${blightGame.roomCode}`;
    navigator.clipboard.writeText(url).then(() => {
      document.getElementById('blight-online-status').textContent = `Copied invite link for Room ${blightGame.roomCode}!`;
    }).catch(() => prompt('Share this invite link:', url));
  });

  document.getElementById('btn-blight-bots').addEventListener('click', () => {
    lastBlightMode = 'bots';
    lobby.classList.add('hidden');
    blightGame.startMatch('bots');
  });
  document.getElementById('btn-blight-local').addEventListener('click', () => {
    localSetup.classList.toggle('hidden');
    namesInput.focus();
  });
  document.getElementById('btn-blight-start-local').addEventListener('click', () => {
    lastBlightMode = 'local';
    lastBlightNames = namesInput.value.split(',').map(s => s.trim()).filter(Boolean);
    lobby.classList.add('hidden');
    blightGame.startMatch('local', lastBlightNames);
  });
  document.getElementById('blight-form').addEventListener('submit', (e) => {
    e.preventDefault();
    blightGame.submitHuman(document.getElementById('blight-input').value, false);
  });
  document.getElementById('blight-input').addEventListener('input', () => {
    blightGame.clearBluffAsk();
  });
  document.getElementById('btn-confirm-bluff').addEventListener('click', () => {
    blightGame.confirmPendingBluff();
  });
  document.getElementById('btn-call-blight').addEventListener('click', () => blightGame.callBlight());
  document.getElementById('btn-blight-rematch').addEventListener('click', () => {
    if (blightGame.netRole === 'host') blightGame.startOnlineMatchAsHost();
    else blightGame.startMatch(lastBlightMode, lastBlightNames);
  });
  document.getElementById('btn-blight-back-lobby').addEventListener('click', () => openBlightMode(null));
  document.getElementById('btn-blight-exit').addEventListener('click', () => {
    blightGame.stop(false);
    updateOceanDepth(0);
    els.headerEdition.textContent = 'Daily Dive';
    switchView('landing');
  });

  // Auto-open Bluffing Blight join screen if opened via #blight=XXXX invite link!
  const hashMatch = window.location.hash.match(/^#blight=([A-Z0-9]{4})/i);
  if (hashMatch) {
    openBlightMode(hashMatch[1].toUpperCase());
  }

  // Wire Packs, Perks, Themes, Sonar Hint & $4.99 Donate modal
  els.btnPacks.addEventListener('click', renderPacksModal);
  els.btnOpenPacksHero.addEventListener('click', renderPacksModal);
  els.btnPackBack.addEventListener('click', renderPacksModal);
  els.btnBlight.addEventListener('click', () => openBlightMode(null));
  els.btnOpenBlightHero.addEventListener('click', () => openBlightMode(null));
  if (els.btnPerks) {
    els.btnPerks.addEventListener('click', () => {
      applySavedTheme();
      openModal(els.modalDonate);
    });
  }
  if (els.btnOpenDonate) {
    els.btnOpenDonate.addEventListener('click', () => {
      applySavedTheme();
      openModal(els.modalDonate);
    });
  }

  document.querySelectorAll('.theme-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      if (theme !== 'classic' && !isSupporterUnlocked()) {
        els.supporterCodeMsg.style.color = '#fbbf24';
        els.supporterCodeMsg.textContent = 'Donate $4.99 & enter your Supporter Code below to unlock custom ocean themes!';
        els.supporterCodeMsg.classList.remove('hidden');
        return;
      }
      localStorage.setItem(THEME_KEY, theme);
      applySavedTheme();
      sound.playKeyClick();
    });
  });

  if (els.btnPressureBet) {
    els.btnPressureBet.addEventListener('click', () => {
      if (state.pressureBetUsed || state.awaitingNext) return;
      state.pressureBetArmed = !state.pressureBetArmed;
      els.btnPressureBet.classList.toggle('armed', state.pressureBetArmed);
      els.btnPressureBet.textContent = state.pressureBetArmed ? '🚀 ARMED · STARLIGHT+ = 2×!' : '🚀 Sky Bet (2× · Starlight+)';
      if (state.pressureBetArmed) {
        els.retryFeedback.style.color = '#fcd34d';
        els.retryFeedback.textContent = '🚀 Sky Bet armed: Starlight or Brillion = 2× points! Aurora, Cloud, Spark, or Bare = 0 pts.';
        els.retryFeedback.classList.remove('hidden');
      } else {
        els.retryFeedback.classList.add('hidden');
      }
      sound.playKeyClick();
      els.answerInput.focus();
    });
  }

  if (els.btnSonarHint) {
    els.btnSonarHint.addEventListener('click', () => {
      if (!isSupporterUnlocked() || state.sonarHintsLeft <= 0 || state.awaitingNext) return;
      const q = getActiveQuestion(state.qIndex);
      if (!q) return;
      const grouped = getAllTieredAnswers(q, state.activeTwist);
      const brPool = grouped.brillion && grouped.brillion.length
        ? grouped.brillion
        : (q.answers?.filter(a => a.tier === 'brillion').map(a => a.name) || []);
      const pick = brPool[0] || (grouped.deep_cut || [])[0];
      if (!pick) return;
      state.sonarHintsLeft -= 1;
      els.btnSonarHint.disabled = true;
      els.btnSonarHint.textContent = '📡 Radar Used';
      sound.playKeyClick();
      const wordCount = pick.trim().split(/\s+/).filter(Boolean).length;
      els.retryFeedback.style.color = '#fde047';
      els.retryFeedback.textContent = `🌟 Radar Ping: The BRILLION starts with "${pick[0].toUpperCase()}" (${pick.length} chars · ${wordCount} ${wordCount === 1 ? 'word' : 'words'})!`;
      els.retryFeedback.classList.remove('hidden');
      els.answerInput.focus();
    });
  }

  els.btnRedeemCode.addEventListener('click', () => {
    const code = els.supporterCodeInput.value.trim().toUpperCase();
    if (VALID_SUPPORTER_CODES.includes(code)) {
      localStorage.setItem(SUPPORTER_KEY, 'true');
      updateHeaderLevelPill();
      applySavedTheme();
      els.supporterCodeMsg.style.color = '#34d399';
      els.supporterCodeMsg.textContent = '👑 Supporter Pass activated! All 6 perks & 150 pack games are unlocked!';
      els.supporterCodeMsg.classList.remove('hidden');
      sound.playTier('brillion');
    } else {
      els.supporterCodeMsg.style.color = '#fca5a5';
      els.supporterCodeMsg.textContent = 'Invalid code. Try BRILLION-DEEP after donating!';
      els.supporterCodeMsg.classList.remove('hidden');
    }
  });

  const updateClocks = () => {
    const str = getCountdownToReset();
    els.landingCountdown.textContent = str;
    els.summaryCountdown.textContent = str;
    const latestToday = getTodayPuzzleNumber();
    if (latestToday !== state.todayNum) {
      state.todayNum = latestToday;
      updateLandingButtonLabel();
    }
  };
  updateClocks();
  setInterval(updateClocks, 1000);

  els.btnHome.addEventListener('click', () => {
    stopTimer();
    updateOceanDepth(0);
    els.headerEdition.textContent = 'Daily Dive';
    switchView('landing');
  });

  els.btnStartDaily.addEventListener('click', () => startPuzzle(state.todayNum, false));
  els.btnOpenArchiveHero.addEventListener('click', renderArchiveModal);
  els.btnArchive.addEventListener('click', renderArchiveModal);
  els.btnSummaryArchive.addEventListener('click', renderArchiveModal);
  els.btnStats.addEventListener('click', renderStatsModal);
  els.btnHelp.addEventListener('click', () => openModal(els.modalHelp));

  els.btnMute.addEventListener('click', () => {
    const muted = sound.toggleMute();
    els.muteIcon.textContent = muted ? '🔇' : '🔊';
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.close)));
  });
  [els.modalArchive, els.modalStats, els.modalHelp, els.modalPacks, els.modalDonate].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  els.answerInput.addEventListener('keydown', (e) => {
    if (e.key.length === 1 || e.key === 'Backspace') {
      sound.playKeyClick();
    }
  });
  els.answerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitAnswer(els.answerInput.value, false, false);
  });
  els.btnSkip.addEventListener('click', () => submitAnswer(els.answerInput.value, false, true));
  els.btnNext.addEventListener('click', advanceQuestion);

  if (els.btnToggleAllTiers) {
    els.btnToggleAllTiers.addEventListener('click', () => {
      const drawers = els.summaryBreakdown.querySelectorAll('.breakdown-drawer');
      const anyHidden = Array.from(drawers).some(d => d.classList.contains('hidden'));
      drawers.forEach(d => d.classList.toggle('hidden', !anyHidden));
      els.btnToggleAllTiers.textContent = anyHidden ? '🙈 Hide All Answers' : '👁️ Show All Answers';
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(els.modalArchive);
      closeModal(els.modalStats);
      closeModal(els.modalHelp);
    } else if (e.key === 'Enter' && state.awaitingNext && els.viewGame.classList.contains('active')) {
      if (document.activeElement !== els.btnNext) {
        e.preventDefault();
        advanceQuestion();
      }
    }
  });

  const modalReplayConfirm = document.getElementById('modal-replay-confirm');
  const btnReplayYes = document.getElementById('btn-replay-yes');
  const btnReplayNo = document.getElementById('btn-replay-no');
  if (modalReplayConfirm) {
    modalReplayConfirm.addEventListener('click', (e) => {
      if (e.target === modalReplayConfirm) closeModal(modalReplayConfirm);
    });
  }
  if (btnReplayNo) {
    btnReplayNo.addEventListener('click', () => closeModal(modalReplayConfirm));
  }
  if (btnReplayYes) {
    btnReplayYes.addEventListener('click', () => {
      closeModal(modalReplayConfirm);
      if (!state.activePuzzle) return;
      if (state.activePuzzle.isPack) {
        const pack = packsData.find(p => p.name === state.activePuzzle.packName);
        const game = pack?.games.find(g => g.id === state.activePuzzle.id);
        if (pack && game) startPackGame(pack, game, true);
      } else {
        startPuzzle(state.activePuzzle.id, true);
      }
    });
  }

  els.btnShare.addEventListener('click', copyShareResults);
  els.btnReplay.addEventListener('click', () => {
    if (!state.activePuzzle) return;
    if (modalReplayConfirm) openModal(modalReplayConfirm);
  });
}

boot();
