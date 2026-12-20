// Brillion — Main Application Engine
import { PUZZLES, TIERS, getRankBand } from './puzzles.js';
import { matchAnswer, getAllTieredAnswers } from './matcher.js';
import { sound } from './sound.js';

const QUESTION_TIME_SECONDS = 25;
const STORAGE_KEY = 'brillion_save_v1';

// Anchor date: Brillion #1 launched 2026-12-11 (US Eastern calendar date, which flips at 9:00 PM PT / 12:00 AM ET)
const LAUNCH_DATE_ET = '2026-12-11';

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
  for (const p of fmt.formatToParts(now)) {
    parts[p.type] = p.value;
  }
  const hour = Number(parts.hour) === 24 ? 0 : Number(parts.hour);
  return {
    dateStr: `${parts.year}-${parts.month}-${parts.day}`,
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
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
  const utcA = Date.UTC(y1, m1 - 1, d1);
  const utcB = Date.UTC(y2, m2 - 1, d2);
  return Math.floor((utcB - utcA) / 86400000);
}

function getTodayPuzzleNumber() {
  const et = getEasternDateParts(new Date());
  const diff = daysBetween(LAUNCH_DATE_ET, et.dateStr);
  // If system clock is before launch, default to latest puzzle (#10)
  if (diff < 0) return PUZZLES.length;
  return diff + 1;
}

function getPuzzleByNumber(num) {
  // Exact match if in bank, otherwise cycle deterministically so future days always work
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
    // Only list up to todayNum (and at least all 10 curated puzzles)
    if (n <= todayNum || n <= PUZZLES.length) {
      nums.push(n);
    }
  }
  return nums;
}

// ============================================================================
// PERSISTENCE (localStorage)
// ============================================================================

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    completed: {}, // { [puzzleId]: { score, depth, results: [...], datePlayed } }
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
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch (_) {}
}

// ============================================================================
// APPLICATION STATE
// ============================================================================

const state = {
  save: loadSave(),
  todayNum: getTodayPuzzleNumber(),
  activePuzzle: null,
  qIndex: 0,
  results: [], // { questionIndex, userInput, matchedName, tierId, points, depth, quip, timedOut }
  score: 0,
  depth: 0,
  timerId: null,
  timeLeft: QUESTION_TIME_SECONDS,
  awaitingNext: false
};

// ============================================================================
// DOM REFERENCES
// ============================================================================

const els = {
  backdrop: document.getElementById('ocean-backdrop'),
  depthGauge: document.getElementById('depth-gauge'),
  gaugeFill: document.getElementById('gauge-fill'),
  gaugeMarker: document.getElementById('gauge-marker'),

  headerEdition: document.getElementById('header-edition'),
  btnHome: document.getElementById('btn-home'),
  btnArchive: document.getElementById('btn-archive'),
  btnStats: document.getElementById('btn-stats'),
  btnHelp: document.getElementById('btn-help'),
  btnMute: document.getElementById('btn-mute'),
  muteIcon: document.getElementById('mute-icon'),

  viewLanding: document.getElementById('view-landing'),
  viewGame: document.getElementById('view-game'),
  viewSummary: document.getElementById('view-summary'),

  landingEditionLabel: document.getElementById('landing-edition-label'),
  btnStartDaily: document.getElementById('btn-start-daily'),
  btnOpenArchiveHero: document.getElementById('btn-open-archive-hero'),
  landingCountdown: document.getElementById('landing-countdown'),

  hudProgress: document.getElementById('hud-progress'),
  hudCategory: document.getElementById('hud-category'),
  hudDepth: document.getElementById('hud-depth'),
  hudScore: document.getElementById('hud-score'),
  diveDots: document.getElementById('dive-dots'),

  timerBarFill: document.getElementById('timer-bar-fill'),
  timerText: document.getElementById('timer-text'),
  questionPrompt: document.getElementById('question-prompt'),
  questionHint: document.getElementById('question-hint'),

  answerForm: document.getElementById('answer-form'),
  answerInput: document.getElementById('answer-input'),
  retryFeedback: document.getElementById('retry-feedback'),
  btnSkip: document.getElementById('btn-skip'),

  revealPanel: document.getElementById('reveal-panel'),
  descentLadder: document.getElementById('descent-ladder'),
  revealResultBox: document.getElementById('reveal-result-box'),
  revealTierBadge: document.getElementById('reveal-tier-badge'),
  revealPoints: document.getElementById('reveal-points'),
  revealUserAnswer: document.getElementById('reveal-user-answer'),
  revealQuip: document.getElementById('reveal-quip'),
  btnNext: document.getElementById('btn-next'),

  summaryEdition: document.getElementById('summary-edition'),
  summaryRankEmoji: document.getElementById('summary-rank-emoji'),
  summaryRankTitle: document.getElementById('summary-rank-title'),
  summaryZone: document.getElementById('summary-zone'),
  summaryDepth: document.getElementById('summary-depth'),
  summaryScore: document.getElementById('summary-score'),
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
  statsTierBars: document.getElementById('stats-tier-bars'),
  modalHelp: document.getElementById('modal-help')
};

// ============================================================================
// VIEW & OCEAN DEPTH HELPERS
// ============================================================================

function switchView(name) {
  els.viewLanding.classList.toggle('active', name === 'landing');
  els.viewGame.classList.toggle('active', name === 'game');
  els.viewSummary.classList.toggle('active', name === 'summary');
  els.depthGauge.classList.toggle('hidden', name !== 'game');
}

function updateOceanDepth(score) {
  const depth = score * 10;
  let zone = 'surface';
  if (score >= 450) zone = 'hadal';
  else if (score >= 351) zone = 'abyssal';
  else if (score >= 251) zone = 'midnight';
  else if (score >= 151) zone = 'twilight';

  els.backdrop.setAttribute('data-zone', zone);
  sound.setDepth(depth);

  const pct = Math.min(100, (depth / 7000) * 100);
  els.gaugeFill.style.height = `${pct}%`;
  els.gaugeMarker.style.top = `${pct}%`;
}

function openModal(el) {
  el.classList.remove('hidden');
}

function closeModal(el) {
  el.classList.add('hidden');
}

// ============================================================================
// GAMEPLAY FLOW
// ============================================================================

function startPuzzle(puzzleNum, forceReplay = false) {
  stopTimer();
  const puzzle = getPuzzleByNumber(puzzleNum);
  state.activePuzzle = puzzle;

  const isToday = puzzle.id === state.todayNum;
  els.headerEdition.textContent = isToday ? `Brillion #${puzzle.id} · Today` : `Brillion #${puzzle.id} · Archive`;

  // If already completed and not forcing replay, jump straight to summary
  const existing = state.save.completed[puzzle.id];
  if (existing && !forceReplay) {
    state.results = existing.results;
    state.score = existing.score;
    state.depth = existing.depth;
    renderSummary();
    return;
  }

  state.qIndex = 0;
  state.results = [];
  state.score = 0;
  state.depth = 0;
  state.awaitingNext = false;

  updateOceanDepth(0);
  switchView('game');
  renderDiveDots();
  loadQuestion(0);
}

function renderDiveDots() {
  els.diveDots.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const dot = document.createElement('div');
    dot.className = 'dive-dot';
    if (i < state.results.length) {
      const tier = TIERS[state.results[i].tierId];
      dot.style.background = tier.color;
      dot.style.boxShadow = `0 0 10px ${tier.color}88`;
    } else if (i === state.qIndex) {
      dot.classList.add('current');
    }
    els.diveDots.appendChild(dot);
  }
}

function loadQuestion(idx) {
  const q = state.activePuzzle.questions[idx];
  state.awaitingNext = false;

  els.hudProgress.textContent = `Question ${idx + 1} / 7`;
  els.hudCategory.textContent = q.category;
  els.hudDepth.textContent = `${state.depth.toLocaleString()}m`;
  els.hudScore.textContent = String(state.score);

  els.questionPrompt.textContent = q.prompt;
  els.questionHint.textContent = q.hint || '';

  els.answerForm.classList.remove('hidden');
  els.revealPanel.classList.add('hidden');
  els.retryFeedback.classList.add('hidden');
  els.answerInput.classList.remove('shake');
  els.answerInput.value = '';
  els.answerInput.disabled = false;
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
  els.timerText.className = 'timer-text mono';
  els.timerText.textContent = `${QUESTION_TIME_SECONDS}s`;

  state.timerId = setInterval(() => {
    const elapsed = performance.now() - startMs;
    const remainingMs = Math.max(0, totalMs - elapsed);
    const pct = (remainingMs / totalMs) * 100;
    const wholeSec = Math.ceil(remainingMs / 1000);

    els.timerBarFill.style.width = `${pct}%`;
    els.timerText.textContent = `${wholeSec}s`;

    if (wholeSec <= 5) {
      els.timerBarFill.className = 'timer-bar-fill danger';
      els.timerText.className = 'timer-text mono danger';
    } else if (wholeSec <= 10) {
      els.timerBarFill.className = 'timer-bar-fill warn';
    }

    if (wholeSec !== lastWholeSec && wholeSec > 0 && wholeSec <= 5) {
      sound.playTick(wholeSec <= 3);
    }
    lastWholeSec = wholeSec;

    if (remainingMs <= 0) {
      stopTimer();
      submitAnswer('', true, false);
    }
  }, 60);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function submitAnswer(rawInput, timedOut = false, skipped = false) {
  if (state.awaitingNext) return;

  const q = state.activePuzzle.questions[state.qIndex];
  const trimmed = rawInput.trim();

  // If user pressed Enter with an empty box, just ignore and keep ticking
  if (!timedOut && !skipped && !trimmed) {
    els.answerInput.focus();
    return;
  }

  const matched = (!timedOut && !skipped && trimmed) ? matchAnswer(trimmed, q) : null;

  // KRILLION BEHAVIOR: If it's a wrong/unrecognized answer and time is still left,
  // DO NOT end the round — shake, show feedback, and keep the timer ticking so they can retry!
  if (!timedOut && !skipped && !matched) {
    sound.playTier('miss');
    els.retryFeedback.textContent = `"${trimmed}" doesn't match — keep trying before time runs out!`;
    els.retryFeedback.classList.remove('hidden');
    els.answerInput.classList.remove('shake');
    void els.answerInput.offsetWidth; // trigger reflow for repeat shake
    els.answerInput.classList.add('shake');
    els.answerInput.select();
    els.answerInput.focus();
    return;
  }

  stopTimer();
  state.awaitingNext = true;

  const tierId = matched ? matched.tier : 'miss';
  const tier = TIERS[tierId];

  const prevScore = state.score;
  const prevDepth = state.depth;
  state.score += tier.points;
  state.depth += tier.depth;

  const record = {
    questionIndex: state.qIndex,
    userInput: timedOut ? '(Time Up)' : (skipped ? '(Skipped)' : trimmed),
    matchedName: matched ? matched.name : null,
    tierId,
    points: tier.points,
    depth: tier.depth,
    quip: matched?.quip || '',
    timedOut
  };
  state.results.push(record);

  // Render Reveal Panel & run animated Krillion-style Tier Descent!
  els.answerForm.classList.add('hidden');
  els.revealPanel.classList.remove('hidden');
  els.revealResultBox.classList.add('hidden');

  els.revealUserAnswer.textContent = matched
    ? (matched.name.toLowerCase() === trimmed.toLowerCase() ? matched.name : `${matched.name} (autocorrected from "${trimmed}")`)
    : record.userInput;

  const finalizeReveal = () => {
    els.hudScore.textContent = String(state.score);
    els.hudDepth.textContent = `${state.depth.toLocaleString()}m`;
    updateOceanDepth(state.score);
    renderDiveDots();
    sound.playTier(tierId);

    els.revealTierBadge.textContent = `${tier.emoji} ${tier.label}`;
    els.revealTierBadge.style.color = tier.color;
    els.revealTierBadge.style.background = tier.bg;
    els.revealTierBadge.style.borderColor = tier.border;
    els.revealTierBadge.classList.toggle('brillion-glow', tierId === 'brillion');

    els.revealPoints.textContent = `+${tier.points} pts · +${tier.depth.toLocaleString()}m`;

    if (record.quip) {
      els.revealQuip.textContent = record.quip;
      els.revealQuip.classList.remove('hidden');
      els.revealQuip.classList.toggle('clever-quip', tierId === 'too_clever');
    } else if (tierId === 'miss') {
      els.revealQuip.textContent = timedOut
        ? 'Time ran out! You floated back to the surface for 0 points.'
        : 'Skipped — 0 points for this round.';
      els.revealQuip.classList.remove('hidden');
      els.revealQuip.classList.add('clever-quip');
    } else {
      els.revealQuip.classList.add('hidden');
    }

    els.btnNext.textContent = state.qIndex === 6 ? 'View Dive Summary →' : 'Next Question →';
    els.revealResultBox.classList.remove('hidden');
    setTimeout(() => els.btnNext.focus(), 60);
  };

  // Reset ladder classes
  const ladderOrder = ['plankton', 'too_clever', 'schooler', 'rare', 'deep_cut', 'brillion'];
  const stepEls = Array.from(els.descentLadder.querySelectorAll('.ladder-step'));
  stepEls.forEach(el => el.classList.remove('passed', 'active-tick', 'landed'));

  if (tierId === 'miss') {
    els.descentLadder.classList.add('hidden');
    finalizeReveal();
    return;
  }

  els.descentLadder.classList.remove('hidden');
  const targetIdx = ladderOrder.indexOf(tierId);
  let currentStep = 0;

  const tickNext = () => {
    // Mark previous step as passed
    if (currentStep > 0) {
      stepEls[currentStep - 1].classList.remove('active-tick');
      stepEls[currentStep - 1].classList.add('passed');
    }

    const stepTierId = ladderOrder[currentStep];
    const stepPts = TIERS[stepTierId].points;
    const stepEl = stepEls[currentStep];

    // Live-animate HUD depth/score descending with each tick!
    els.hudScore.textContent = String(prevScore + stepPts);
    els.hudDepth.textContent = `${(prevDepth + stepPts * 10).toLocaleString()}m`;
    updateOceanDepth(prevScore + stepPts);

    if (currentStep === targetIdx) {
      stepEl.classList.add('landed');
      sound.playDescentTick(currentStep);
      setTimeout(finalizeReveal, 220);
      return;
    }

    stepEl.classList.add('active-tick');
    sound.playDescentTick(currentStep);
    currentStep += 1;
    // Slight suspense slowdown as you dive deeper!
    const delay = 210 + currentStep * 45;
    setTimeout(tickNext, delay);
  };

  setTimeout(tickNext, 120);
}

function advanceQuestion() {
  if (!state.awaitingNext) return;
  if (state.qIndex < 6) {
    state.qIndex += 1;
    loadQuestion(state.qIndex);
  } else {
    finishPuzzle();
  }
}

function finishPuzzle() {
  const pid = state.activePuzzle.id;
  const firstTime = !state.save.completed[pid];

  state.save.completed[pid] = {
    score: state.score,
    depth: state.depth,
    results: state.results,
    datePlayed: new Date().toISOString()
  };

  if (firstTime) {
    const st = state.save.stats;
    st.gamesPlayed += 1;
    st.totalDepth += state.depth;
    if (state.score > st.bestScore) st.bestScore = state.score;

    for (const r of state.results) {
      st.tierCounts[r.tierId] = (st.tierCounts[r.tierId] || 0) + 1;
    }

    if (pid === state.todayNum) {
      if (st.lastDailyId === pid - 1) {
        st.streak += 1;
      } else if (st.lastDailyId !== pid) {
        st.streak = 1;
      }
      st.lastDailyId = pid;
      if (st.streak > st.bestStreak) st.bestStreak = st.streak;
    }
  }

  persistSave(state.save);
  updateLandingButtonLabel();
  renderSummary();
}

// ============================================================================
// SUMMARY SCREEN & SHARE
// ============================================================================

function renderSummary() {
  switchView('summary');
  updateOceanDepth(state.score);

  const band = getRankBand(state.score);
  const puzzle = state.activePuzzle;

  els.summaryEdition.textContent = `Brillion #${puzzle.id}`;
  els.summaryRankEmoji.textContent = band.emoji;
  els.summaryRankTitle.textContent = band.title;
  els.summaryRankTitle.style.color = band.color;
  els.summaryZone.textContent = band.zone;
  els.summaryDepth.textContent = `${state.depth.toLocaleString()}m`;
  els.summaryScore.textContent = `${state.score} / 700`;
  els.shareToast.classList.add('hidden');

  // Render expandable 7-row breakdown
  els.summaryBreakdown.innerHTML = '';
  state.results.forEach((r, idx) => {
    const q = puzzle.questions[idx];
    const tier = TIERS[r.tierId];

    const item = document.createElement('div');
    item.className = 'breakdown-item';

    const header = document.createElement('div');
    header.className = 'breakdown-summary';
    header.innerHTML = `
      <div class="breakdown-left">
        <span class="breakdown-q">${idx + 1}. [${q.category}] ${q.prompt}</span>
        <span class="breakdown-ans">You answered: <strong>${escapeHtml(r.matchedName || r.userInput)}</strong></span>
      </div>
      <div class="breakdown-right">
        <span class="mini-tier" style="color:${tier.color};background:${tier.bg};border:1px solid ${tier.border}">
          ${tier.emoji} ${tier.shortLabel} · +${r.points}
        </span>
      </div>
    `;

    const drawer = document.createElement('div');
    drawer.className = 'breakdown-drawer hidden';
    const allGrouped = getAllTieredAnswers(q);
    const tierOrder = ['brillion', 'deep_cut', 'rare', 'schooler', 'too_clever', 'plankton'];
    drawer.innerHTML = tierOrder.map(tid => {
      const list = allGrouped[tid] || [];
      if (!list.length) return '';
      const t = TIERS[tid];
      return `<div class="drawer-tier-line"><span class="drawer-tier-tag" style="color:${t.color}">${t.emoji} ${t.label} (${t.points}):</span> ${escapeHtml(list.join(', '))}</div>`;
    }).join('');

    header.addEventListener('click', () => {
      drawer.classList.toggle('hidden');
    });

    item.appendChild(header);
    item.appendChild(drawer);
    els.summaryBreakdown.appendChild(item);
  });

  if (els.btnToggleAllTiers) {
    els.btnToggleAllTiers.textContent = '👁️ Show All Answers';
  }
}

function copyShareResults() {
  const puzzle = state.activePuzzle;
  const band = getRankBand(state.score);
  const grid = state.results.map(r => TIERS[r.tierId].emoji).join('');
  const text = [
    `🫧 Brillion #${puzzle.id} — ${band.emoji} ${band.title}`,
    `Depth: ${state.depth.toLocaleString()}m (${state.score}/700)`,
    grid,
    window.location.href.split('#')[0]
  ].join('\n');

  navigator.clipboard.writeText(text).then(() => {
    els.shareToast.classList.remove('hidden');
    setTimeout(() => els.shareToast.classList.add('hidden'), 3000);
  }).catch(() => {
    prompt('Copy your Brillion results:', text);
  });
}

// ============================================================================
// ARCHIVE & STATS MODALS
// ============================================================================

function renderArchiveModal() {
  els.archiveGrid.innerHTML = '';
  const nums = getAvailableArchiveNumbers();

  for (const num of nums) {
    const puzzle = getPuzzleByNumber(num);
    const saved = state.save.completed[num];
    const isToday = num === state.todayNum;

    const tile = document.createElement('button');
    tile.className = `archive-tile${isToday ? ' today' : ''}`;

    let scoreLine = '<span class="archive-score" style="color:#94a3b8">Not played yet →</span>';
    if (saved) {
      const band = getRankBand(saved.score);
      scoreLine = `<span class="archive-score" style="color:${band.color}">${band.emoji} ${saved.depth.toLocaleString()}m (${saved.score}/700)</span>`;
    }

    tile.innerHTML = `
      <div class="archive-top">
        <span class="archive-num">#${num}</span>
        <span class="archive-badge${saved ? ' done' : ''}">${isToday ? 'TODAY' : (saved ? 'DONE' : 'PLAY')}</span>
      </div>
      <span class="archive-date">${puzzle.date || 'Daily Dive'}</span>
      ${scoreLine}
    `;

    tile.addEventListener('click', () => {
      closeModal(els.modalArchive);
      startPuzzle(num, false);
    });

    els.archiveGrid.appendChild(tile);
  }
  openModal(els.modalArchive);
}

function renderStatsModal() {
  const st = state.save.stats;
  const avgDepth = st.gamesPlayed ? Math.round(st.totalDepth / st.gamesPlayed) : 0;

  els.statsKpiGrid.innerHTML = `
    <div class="kpi-box"><span class="kpi-val mono">${st.gamesPlayed}</span><span class="kpi-label">Dives Completed</span></div>
    <div class="kpi-box"><span class="kpi-val mono gold-text">${st.bestScore}</span><span class="kpi-label">Best Score / 700</span></div>
    <div class="kpi-box"><span class="kpi-val mono blue-text">${avgDepth.toLocaleString()}m</span><span class="kpi-label">Average Depth</span></div>
    <div class="kpi-box"><span class="kpi-val mono green-text">${st.streak} 🔥</span><span class="kpi-label">Daily Streak (Best: ${st.bestStreak})</span></div>
  `;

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
  els.landingEditionLabel.textContent = `Brillion #${state.todayNum} · Today's Dive`;
  els.btnStartDaily.innerHTML = todayDone
    ? '<span>View Today\'s Results</span><span class="arrow">→</span>'
    : '<span>Start Today\'s Dive</span><span class="arrow">↓</span>';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// AMBIENT UNDERWATER CANVAS (Bubbles & Bioluminescent Krill Particles)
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

  const particles = Array.from({ length: 58 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.2 + Math.random() * 2.8,
    vy: -(0.18 + Math.random() * 0.45),
    vx: (Math.random() - 0.5) * 0.25,
    alpha: 0.14 + Math.random() * 0.35,
    gold: Math.random() < 0.14
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(251, 191, 36, ${p.alpha})`
        : `rgba(186, 230, 253, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ============================================================================
// EVENT WIRING & BOOT
// ============================================================================

function boot() {
  initOceanCanvas();
  updateLandingButtonLabel();
  els.muteIcon.textContent = sound.muted ? '🔇' : '🔊';

  // Start Krillion-style ambient underwater music on first user interaction
  const unlockAudio = () => {
    sound.startAmbientMusic();
    document.removeEventListener('pointerdown', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
  };
  document.addEventListener('pointerdown', unlockAudio);
  document.addEventListener('keydown', unlockAudio);

  // Live 9:00 PM PT countdown clock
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

  // Navigation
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

  // Modals close buttons & backdrop clicks
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.close)));
  });
  [els.modalArchive, els.modalStats, els.modalHelp].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // Gameplay form
  els.answerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitAnswer(els.answerInput.value, false, false);
  });
  els.btnSkip.addEventListener('click', () => submitAnswer('', false, true));
  els.btnNext.addEventListener('click', advanceQuestion);

  if (els.btnToggleAllTiers) {
    els.btnToggleAllTiers.addEventListener('click', () => {
      const drawers = els.summaryBreakdown.querySelectorAll('.breakdown-drawer');
      const anyHidden = Array.from(drawers).some(d => d.classList.contains('hidden'));
      drawers.forEach(d => d.classList.toggle('hidden', !anyHidden));
      els.btnToggleAllTiers.textContent = anyHidden ? '🙈 Hide All Answers' : '👁️ Show All Answers';
    });
  }

  // Enter key advances during reveal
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

  // Summary actions
  els.btnShare.addEventListener('click', copyShareResults);
  els.btnReplay.addEventListener('click', () => {
    if (state.activePuzzle) startPuzzle(state.activePuzzle.id, true);
  });
}

boot();
