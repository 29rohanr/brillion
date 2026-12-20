// BLUFFING BLIGHT — Brillion's Original Twist on Puffer Party!
// Hot-potato hidden fuse + 3 Hearts + BLUFFING + CALL BLIGHT accusations + Deep Cut Heat!

import { COUNTRIES, US_STATES, CAPITALS, ELEMENTS } from './knowledge.js';
import { getWikiBanksSync } from './wiki.js';
import { normalize } from './matcher.js';
import { sound } from './sound.js';

const BLIGHT_CATEGORIES = [
  { id: 'countries',  label: 'Name a Sovereign Country',    fakes: ['Valdoria', 'Khorasan', 'Solvania', 'Mirelia', 'Zendar', 'Caledon'] },
  { id: 'states',     label: 'Name a US State',             fakes: ['Jefferson', 'Cascadia', 'Franklin', 'Superior', 'Lincoln', 'Deseret'] },
  { id: 'capitals',   label: 'Name a World Capital City',   fakes: ['Port Valen', 'Korsova', 'Marenza', 'Alveria', 'Brampton', 'Nordern'] },
  { id: 'elements',   label: 'Name a Chemical Element',     fakes: ['Zelkovium', 'Aetherium', 'Vibranium', 'Caldorium', 'Solarium', 'Kryptonite'] },
  { id: 'cheeses',    label: 'Name a Type of Cheese',       fakes: ['Brie de Sol', 'Toscano Azul', 'Valmont', 'Cremella', 'Bergkase Noir'] },
  { id: 'desserts',   label: 'Name a Dessert',              fakes: ['Torta Bellini', 'Creme Solara', 'Mille-Lune', 'Pavlina', 'Zabaione Noir'] },
  { id: 'scifi',      label: 'Name a Sci-Fi Movie',         fakes: ['Orbital Nine', 'Solar Drift', 'Neon Horizon', 'Starfall Protocol', 'Helios Gate'] },
  { id: 'horror',     label: 'Name a Horror Movie',         fakes: ['The Hollow Bell', 'Night of Ash', 'Whisper Creek', 'Cold Lantern', 'The Seventh Door'] },
  { id: 'painters',   label: 'Name a Famous Painter',       fakes: ['Lorenzo Marchetti', 'Henri Delacroix-Vane', 'Klara Lindqvist', 'Tomasz Vermeer'] },
  { id: 'sports',     label: 'Name a Sport',                fakes: ['Veloball', 'Skiff Polo', 'Trenchball', 'Kite Lacrosse', 'Cairn Toss'] }
];

function getPoolForCategory(catId) {
  const wiki = getWikiBanksSync();
  const makeFromPairs = (arr) => {
    const out = [];
    if (!Array.isArray(arr)) return out;
    const n = Math.floor(arr.length / 2);
    for (let i = 0; i < n; i++) {
      const name = String(arr[i * 2] || '');
      const isDeep = i / Math.max(1, n) >= 0.45;
      out.push({ name, aliases: [], isDeep });
    }
    return out;
  };

  switch (catId) {
    case 'countries': return COUNTRIES.map(x => ({ name: x.name, aliases: x.aliases, isDeep: x.obscurity >= 65 }));
    case 'states':    return US_STATES.map(x => ({ name: x.name, aliases: x.aliases, isDeep: x.obscurity >= 55 }));
    case 'capitals':  return CAPITALS.map(x => ({ name: x.name, aliases: x.aliases, isDeep: x.obscurity >= 65 }));
    case 'elements':  return ELEMENTS.map(x => ({ name: x.name, aliases: x.aliases, isDeep: x.obscurity >= 65 }));
    case 'cheeses':   return makeFromPairs(wiki.cheeses);
    case 'desserts':  return makeFromPairs(wiki.desserts);
    case 'scifi':     return makeFromPairs(wiki.scifi_movies);
    case 'horror':    return makeFromPairs(wiki.horror_movies);
    case 'painters':  return makeFromPairs(wiki.painters);
    case 'sports':    return makeFromPairs(wiki.sports);
    default:          return COUNTRIES.map(x => ({ name: x.name, aliases: x.aliases, isDeep: x.obscurity >= 65 }));
  }
}

export class BluffingBlightGame {
  constructor(dom) {
    this.dom = dom;
    this.players = [];
    this.turnIdx = 0;
    this.category = null;
    this.pool = [];
    this.usedNorms = new Set();
    this.lastMove = null; // { playerIdx, text, isBluff, isDeep }
    this.fuseMs = 0;
    this.tickTimer = null;
    this.botTimeout = null;
    this.running = false;
    this.log = [];
  }

  stop() {
    this.running = false;
    if (this.tickTimer) { clearInterval(this.tickTimer); this.tickTimer = null; }
    if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
  }

  startMatch(mode = 'bots', customNames = []) {
    this.stop();
    if (mode === 'bots') {
      this.players = [
        { name: 'You',      isBot: false, hearts: 3, avatar: '🤿' },
        { name: 'Nautilus', isBot: true,  hearts: 3, avatar: '🐚' },
        { name: 'Manta',    isBot: true,  hearts: 3, avatar: '🦈' },
        { name: 'Viper',    isBot: true,  hearts: 3, avatar: '🐡' }
      ];
    } else {
      const names = customNames.filter(Boolean);
      const avatars = ['🤿', '🦑', '🐙', '🦞'];
      this.players = (names.length >= 2 ? names : ['Diver 1', 'Diver 2', 'Diver 3']).slice(0, 4).map((n, i) => ({
        name: n, isBot: false, hearts: 3, avatar: avatars[i % avatars.length]
      }));
    }

    this.turnIdx = 0;
    this.log = [];
    this.running = true;
    this.dom.winnerBox.classList.add('hidden');
    this.dom.playArea.classList.remove('hidden');
    this.startNewRound('A toxic Blight Spore enters the water! Pass it before the hidden fuse blows!');
  }

  getAliveIndices() {
    const alive = [];
    this.players.forEach((p, i) => { if (p.hearts > 0) alive.push(i); });
    return alive;
  }

  nextAliveIndex(fromIdx) {
    const n = this.players.length;
    for (let step = 1; step <= n; step++) {
      const idx = (fromIdx + step) % n;
      if (this.players[idx].hearts > 0) return idx;
    }
    return fromIdx;
  }

  startNewRound(bannerText) {
    const alive = this.getAliveIndices();
    if (alive.length <= 1) {
      this.endMatch(alive[0]);
      return;
    }

    // Pick a category with plenty of entries
    const validCats = BLIGHT_CATEGORIES.filter(c => getPoolForCategory(c.id).length >= 20);
    this.category = validCats[Math.floor(Math.random() * validCats.length)] || BLIGHT_CATEGORIES[0];
    this.pool = getPoolForCategory(this.category.id);
    this.usedNorms = new Set();
    this.lastMove = null;

    // Hidden randomized fuse between 14s and 26s!
    this.fuseMs = (14 + Math.random() * 12) * 1000;

    if (this.players[this.turnIdx].hearts <= 0) {
      this.turnIdx = this.nextAliveIndex(this.turnIdx);
    }

    this.addLog(bannerText, 'system');
    this.renderAll();
    this.startFuseLoop();
    this.scheduleTurn();
  }

  startFuseLoop() {
    if (this.tickTimer) clearInterval(this.tickTimer);
    let lastBeepSec = 99;
    this.tickTimer = setInterval(() => {
      if (!this.running) return;
      this.fuseMs -= 100;

      // Tension pulse when fuse gets low (hidden exact seconds, just visual danger pulse + ticks under 5s!)
      const secLeft = Math.ceil(this.fuseMs / 1000);
      this.dom.sporeOrb.classList.toggle('critical', secLeft <= 5);
      if (secLeft <= 5 && secLeft > 0 && secLeft !== lastBeepSec) {
        lastBeepSec = secLeft;
        sound.playTick(secLeft <= 2);
      }

      if (this.fuseMs <= 0) {
        clearInterval(this.tickTimer);
        this.tickTimer = null;
        if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
        this.detonateOn(this.turnIdx, `💥 BOOM! The Blight Spore exploded in ${this.players[this.turnIdx].name}'s hands!`);
      }
    }, 100);
  }

  detonateOn(victimIdx, message) {
    sound.playTier('miss');
    this.players[victimIdx].hearts = Math.max(0, this.players[victimIdx].hearts - 1);
    this.addLog(message, 'boom');
    this.renderAll();

    const alive = this.getAliveIndices();
    if (alive.length <= 1) {
      setTimeout(() => this.endMatch(alive[0]), 900);
      return;
    }

    this.turnIdx = this.nextAliveIndex(victimIdx);
    setTimeout(() => {
      if (this.running) this.startNewRound(`Fresh Blight Spore! New category dropped.`);
    }, 1200);
  }

  endMatch(winnerIdx) {
    this.stop();
    const winner = this.players[winnerIdx];
    sound.playTier('brillion');
    this.dom.playArea.classList.add('hidden');
    this.dom.winnerBox.classList.remove('hidden');
    this.dom.winnerTitle.textContent = winner ? `${winner.avatar} ${winner.name} SURVIVES THE BLIGHT!` : 'MATCH OVER';
    this.renderPlayers();
  }

  scheduleTurn() {
    if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
    const current = this.players[this.turnIdx];
    this.renderAll();

    if (current.isBot) {
      this.dom.inputWrap.classList.add('hidden');
      this.dom.botThinking.classList.remove('hidden');
      this.dom.botThinking.textContent = `${current.avatar} ${current.name} is holding the Blight Spore...`;

      const thinkMs = 1500 + Math.random() * 1900;
      this.botTimeout = setTimeout(() => this.runBotTurn(), thinkMs);
    } else {
      this.dom.botThinking.classList.add('hidden');
      this.dom.inputWrap.classList.remove('hidden');
      this.dom.input.value = '';
      this.dom.feedback.classList.add('hidden');
      this.dom.callBtn.classList.toggle('hidden', !this.lastMove);
      if (this.lastMove) {
        const prevName = this.players[this.lastMove.playerIdx].name;
        this.dom.callBtn.textContent = `🚨 CALL BLIGHT on "${this.lastMove.text}" (${prevName})`;
      }
      setTimeout(() => this.dom.input.focus(), 40);
    }
  }

  runBotTurn() {
    if (!this.running) return;
    const bot = this.players[this.turnIdx];

    // 1. Should the bot CALL BLIGHT on the previous move?
    if (this.lastMove) {
      const suspectChance = this.lastMove.isBluff ? 0.42 : (this.lastMove.isDeep ? 0.22 : 0.04);
      if (Math.random() < suspectChance) {
        this.callBlight();
        return;
      }
    }

    // 2. Otherwise bot plays a legit answer (78%) or sneaks a BLUFF (22%)!
    const doBluff = Math.random() < 0.22;
    if (doBluff) {
      const fake = this.category.fakes[Math.floor(Math.random() * this.category.fakes.length)] +
        (this.usedNorms.has(normalize(this.category.fakes[0])) ? ' II' : '');
      this.commitMove(fake, true, false);
    } else {
      const unused = this.pool.filter(x => !this.usedNorms.has(normalize(x.name)));
      if (!unused.length) {
        this.commitMove('Abyssalia', true, false);
        return;
      }
      // Prefer common/mid answers, occasionally a Deep Cut
      const sliceMax = Math.min(unused.length, 65);
      const pick = unused[Math.floor(Math.random() * sliceMax)];
      this.commitMove(pick.name, false, pick.isDeep);
    }
  }

  submitHuman(rawText, asBluff = false) {
    if (!this.running || this.players[this.turnIdx].isBot) return;
    const text = rawText.trim();
    if (!text) return;

    const norm = normalize(text);
    if (this.usedNorms.has(norm)) {
      sound.playTier('miss');
      this.dom.feedback.textContent = `"${text}" was already played! Pick another or BLUFF!`;
      this.dom.feedback.classList.remove('hidden');
      this.dom.input.select();
      return;
    }

    if (asBluff) {
      // Smuggle ANY plausible fake word past the database!
      if (text.length < 3) {
        this.dom.feedback.textContent = 'Bluff must be at least 3 letters!';
        this.dom.feedback.classList.remove('hidden');
        return;
      }
      this.commitMove(text, true, false);
      return;
    }

    // Validate against real pool
    const match = this.pool.find(x =>
      normalize(x.name) === norm || (x.aliases || []).some(al => normalize(al) === norm)
    );

    if (!match) {
      sound.playTier('miss');
      this.dom.feedback.textContent = `"${text}" isn't in the database — try again OR click 🎭 BLUFF to smuggle it!`;
      this.dom.feedback.classList.remove('hidden');
      this.dom.input.select();
      return;
    }

    this.commitMove(match.name, false, match.isDeep);
  }

  commitMove(displayText, isBluff, isDeep) {
    const actor = this.players[this.turnIdx];
    this.usedNorms.add(normalize(displayText));
    this.lastMove = { playerIdx: this.turnIdx, text: displayText, isBluff, isDeep };

    sound.playDescentTick(isDeep ? 4 : 1);

    // 8-second safety floor on pass — EXCEPT a Deep Cut shaves 2 seconds off the fuse!
    if (this.fuseMs < 8000) this.fuseMs = 8000;
    if (!isBluff && isDeep) {
      this.fuseMs = Math.max(5500, this.fuseMs - 2000);
      this.addLog(`${actor.avatar} ${actor.name} played "${displayText}" (🔥 DEEP CUT HEAT: -2s fuse!)`, 'move');
    } else {
      this.addLog(`${actor.avatar} ${actor.name} played "${displayText}" → passed the Spore!`, 'move');
    }

    this.turnIdx = this.nextAliveIndex(this.turnIdx);
    this.scheduleTurn();
  }

  callBlight() {
    if (!this.running || !this.lastMove) return;
    if (this.tickTimer) { clearInterval(this.tickTimer); this.tickTimer = null; }
    if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }

    const accuser = this.players[this.turnIdx];
    const suspect = this.players[this.lastMove.playerIdx];

    if (this.lastMove.isBluff) {
      this.detonateOn(
        this.lastMove.playerIdx,
        `🚨 CAUGHT! ${accuser.name} called BLIGHT on "${this.lastMove.text}" — ${suspect.name} WAS BLUFFING! (-1 ❤️)`
      );
    } else {
      this.detonateOn(
        this.turnIdx,
        `😬 FALSE ALARM! "${this.lastMove.text}" by ${suspect.name} was 100% LEGIT! ${accuser.name} loses a heart! (-1 ❤️)`
      );
    }
  }

  addLog(text, kind = 'move') {
    this.log.unshift({ text, kind });
    if (this.log.length > 8) this.log.pop();
  }

  renderPlayers() {
    this.dom.playersRow.innerHTML = this.players.map((p, i) => {
      const active = this.running && i === this.turnIdx;
      const dead = p.hearts <= 0;
      const hearts = '❤️'.repeat(p.hearts) + '🖤'.repeat(3 - p.hearts);
      return `
        <div class="blight-player${active ? ' holding' : ''}${dead ? ' dead' : ''}">
          <span class="bp-avatar">${p.avatar}</span>
          <span class="bp-name">${p.name}</span>
          <span class="bp-hearts">${hearts}</span>
        </div>
      `;
    }).join('');
  }

  renderAll() {
    this.renderPlayers();
    this.dom.categoryLabel.textContent = this.category ? this.category.label.toUpperCase() : '';
    this.dom.holderLabel.textContent = this.running
      ? `${this.players[this.turnIdx].avatar} ${this.players[this.turnIdx].name}'s Turn`
      : '';
    this.dom.logList.innerHTML = this.log.map(entry =>
      `<div class="blight-log-row ${entry.kind}">${entry.text}</div>`
    ).join('');
  }
}
