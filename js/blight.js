// BLUFFING BLIGHT — Brillion's Original Twist on Puffer Party!
// Supports:
//   1. Real Online Multiplayer (4-letter Room Codes via PeerJS WebRTC P2P — no backend needed!)
//   2. Solo vs. 3 Deep-Sea Bots
//   3. Pass & Play (2-4 Local Friends)
// Bluff UX: Never gives away valid answers — if your guess isn't in the database,
// asks "Not in our database — do you want to BLUFF with '<word>'?"

import { COUNTRIES, US_STATES, CAPITALS, ELEMENTS } from './knowledge.js?v=110';
import { getWikiBanksSync } from './wiki.js?v=110';
import { normalize } from './matcher.js?v=110';
import { sound } from './sound.js?v=110';

const PUBLIC_LOBBY_PEER_ID = 'brillion-public-lobby-v1';

const BLIGHT_CATEGORIES = [
  { id: 'countries',  label: 'Name a Sovereign Country',    fakes: ['Catalonia', 'Bavaria', 'Transylvania', 'Corsica', 'Zanzibar', 'Newfoundland'] },
  { id: 'states',     label: 'Name a US State',             fakes: ['Jefferson', 'Franklin', 'Superior', 'Lincoln', 'Delmarva', 'Cascadia'] },
  { id: 'capitals',   label: 'Name a World Capital City',   fakes: ['Zurich', 'Sydney', 'Toronto', 'Rio de Janeiro', 'Istanbul', 'Mumbai'] },
  { id: 'elements',   label: 'Name a Chemical Element',     fakes: ['Bronze', 'Steel', 'Quartz', 'Brass', 'Pewter', 'Obsidian'] },
  { id: 'cheeses',    label: 'Name a Type of Cheese',       fakes: ['Aged Alsatian', 'Tuscan Cream', 'Montclair', 'Alpine Gold', 'Cremona'] },
  { id: 'desserts',   label: 'Name a Dessert',              fakes: ['Torta Bellini', 'Creme Valencia', 'Pavlova Noir', 'Almond Tartine', 'Lemon Mille'] },
  { id: 'scifi',      label: 'Name a Sci-Fi Movie',         fakes: ['Orbital Nine', 'Solar Drift', 'The Last Signal', 'Red Horizon', 'Deep Transit'] },
  { id: 'horror',     label: 'Name a Horror Movie',         fakes: ['The Hollow Bell', 'Whisper Creek', 'Cold Lantern', 'The Seventh Door', 'Black Cedar'] },
  { id: 'painters',   label: 'Name a Famous Painter',       fakes: ['Lorenzo Marchetti', 'Henri Delacroix', 'Klara Lindqvist', 'Tomasz Vermeer'] },
  { id: 'sports',     label: 'Name a Sport',                fakes: ['Court Ball', 'Skiff Polo', 'Kite Lacrosse', 'Cairn Toss', 'Track Polo'] }
];

const HUMAN_STYLE_NAMES = ['Maya', 'Leo', 'Sam', 'Priya', 'Devon', 'Chloe', 'Omar', 'Kai', 'Tessa', 'Noah', 'Zara', 'Eli'];
const AVATARS = ['🤿', '🧢', '🕶️', '🎧', '⚓', '🌊'];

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

function randomRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export class BluffingBlightGame {
  constructor(dom) {
    this.dom = dom;
    this.players = [];
    this.turnIdx = 0;
    this.category = null;
    this.pool = [];
    this.usedNorms = new Set();
    this.lastMove = null;
    this.fuseMs = 0;
    this.tickTimer = null;
    this.botTimeout = null;
    this.running = false;
    this.log = [];
    this.pendingBluffWord = null;

    // Online Multiplayer (PeerJS WebRTC) state
    this.netRole = 'offline'; // 'offline' | 'host' | 'guest'
    this.peer = null;
    this.roomCode = null;
    this.hostConn = null;
    this.guestConns = new Map(); // peerId -> { conn, playerIdx }
    this.myPlayerIdx = 0;
    this.isCritical = false;

    // Live Public Rooms P2P Directory state
    this.directoryPeer = null;
    this.directoryRooms = new Map(); // code -> { code, hostName, playersCount, maxPlayers, updatedAt }
    this.directoryClientConn = null;
    this.isPublicRoom = true;
  }

  stop(keepNetwork = false) {
    this.running = false;
    this.pendingBluffWord = null;
    if (this.tickTimer) { clearInterval(this.tickTimer); this.tickTimer = null; }
    if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
    if (!keepNetwork) {
      this.disconnectOnline();
    }
  }

  disconnectOnline() {
    this.unregisterPublicRoom();
    try { this.hostConn?.close(); } catch (_) {}
    for (const g of this.guestConns.values()) {
      try { g.conn?.close(); } catch (_) {}
    }
    this.guestConns.clear();
    try { this.peer?.destroy(); } catch (_) {}
    try { this.directoryClientConn?.close(); } catch (_) {}
    try { this.directoryPeer?.destroy(); } catch (_) {}
    this.peer = null;
    this.hostConn = null;
    this.directoryPeer = null;
    this.directoryClientConn = null;
    this.roomCode = null;
    this.netRole = 'offline';
  }

  // ==========================================================================
  // LIVE PUBLIC ROOMS DIRECTORY (P2P VIA PEERJS — REAL PLAYER-HOSTED ROOMS!)
  // ==========================================================================

  getOpenPublicRoomsArray() {
    const now = Date.now();
    const out = [];
    for (const [code, room] of this.directoryRooms.entries()) {
      if (now - room.updatedAt > 15 * 60 * 1000) {
        this.directoryRooms.delete(code);
        continue;
      }
      out.push(room);
    }
    return out;
  }

  renderPublicRooms(rooms) {
    if (!this.dom.publicRoomsList) return;
    if (!rooms || !rooms.length) {
      this.dom.publicRoomsList.innerHTML = `<div class="public-rooms-empty">No open public rooms right now — host one above and it will appear here live!</div>`;
      return;
    }
    this.dom.publicRoomsList.innerHTML = '';
    for (const r of rooms) {
      const row = document.createElement('div');
      row.className = 'public-room-row';
      row.innerHTML = `
        <div class="public-room-meta">
          <strong>Room <span class="gold-text mono">${r.code}</span> · ${r.hostName}</strong>
          <span class="public-room-sub">${r.playersCount} / ${r.maxPlayers || 6} players · Waiting in lobby</span>
        </div>
        <button type="button" class="btn-primary" style="padding:6px 12px;font-size:12px">Join →</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        const nm = (this.dom.onlineNameInput?.value || '').trim() || 'Player';
        this.joinOnlineRoom(r.code, nm);
      });
      this.dom.publicRoomsList.appendChild(row);
    }
  }

  refreshPublicRooms() {
    if (!this.dom.publicRoomsList) return;
    if (typeof window.Peer === 'undefined') {
      this.dom.publicRoomsList.innerHTML = `<div class="public-rooms-empty">Could not reach lobby network.</div>`;
      return;
    }
    if (this.directoryPeer && !this.directoryPeer.destroyed) {
      this.renderPublicRooms(this.getOpenPublicRoomsArray());
      return;
    }
    this.dom.publicRoomsList.innerHTML = `<div class="public-rooms-empty">Checking for open public rooms...</div>`;
    const probe = new window.Peer();
    let settled = false;
    const finishEmpty = () => {
      if (settled) return;
      settled = true;
      this.renderPublicRooms([]);
      try { probe.destroy(); } catch (_) {}
    };
    const timer = setTimeout(finishEmpty, 3200);

    probe.on('open', () => {
      const conn = probe.connect(PUBLIC_LOBBY_PEER_ID, { reliable: true });
      conn.on('open', () => conn.send({ type: 'list_rooms' }));
      conn.on('data', (msg) => {
        if (msg?.type === 'rooms_list' && !settled) {
          settled = true;
          clearTimeout(timer);
          this.renderPublicRooms(msg.rooms || []);
          try { conn.close(); probe.destroy(); } catch (_) {}
        }
      });
      conn.on('error', finishEmpty);
    });
    probe.on('error', finishEmpty);
  }

  registerPublicRoom() {
    if (!this.isPublicRoom || !this.roomCode || typeof window.Peer === 'undefined') return;
    const roomInfo = {
      code: this.roomCode,
      hostName: this.players[0]?.name || 'Host',
      playersCount: this.players.length,
      maxPlayers: 6,
      updatedAt: Date.now()
    };

    // If we are already the directory node, update locally
    if (this.directoryPeer && !this.directoryPeer.destroyed) {
      this.directoryRooms.set(this.roomCode, roomInfo);
      this.renderPublicRooms(this.getOpenPublicRoomsArray());
      return;
    }

    // If we already have a connection to the directory node, push update
    if (this.directoryClientConn && this.directoryClientConn.open) {
      this.directoryClientConn.send({ type: 'register_room', room: roomInfo });
      return;
    }

    // Try to become the public directory peer; if ID is already taken, connect to it as a host client!
    const dir = new window.Peer(PUBLIC_LOBBY_PEER_ID);
    dir.on('open', () => {
      this.directoryPeer = dir;
      this.directoryRooms.set(this.roomCode, roomInfo);
      this.renderPublicRooms(this.getOpenPublicRoomsArray());
    });
    dir.on('connection', (conn) => {
      conn.on('data', (msg) => {
        if (!msg) return;
        if (msg.type === 'list_rooms') {
          conn.send({ type: 'rooms_list', rooms: this.getOpenPublicRoomsArray() });
        } else if (msg.type === 'register_room' && msg.room?.code) {
          this.directoryRooms.set(msg.room.code, { ...msg.room, updatedAt: Date.now() });
          this.renderPublicRooms(this.getOpenPublicRoomsArray());
        } else if (msg.type === 'unregister_room' && msg.code) {
          this.directoryRooms.delete(msg.code);
          this.renderPublicRooms(this.getOpenPublicRoomsArray());
        }
      });
    });
    dir.on('error', (err) => {
      if (err?.type === 'unavailable-id' && this.peer) {
        const c = this.peer.connect(PUBLIC_LOBBY_PEER_ID, { reliable: true });
        this.directoryClientConn = c;
        c.on('open', () => {
          c.send({ type: 'register_room', room: roomInfo });
          c.send({ type: 'list_rooms' });
        });
        c.on('data', (msg) => {
          if (msg?.type === 'rooms_list') this.renderPublicRooms(msg.rooms || []);
        });
      }
    });
  }

  unregisterPublicRoom() {
    if (!this.roomCode) return;
    if (this.directoryPeer && !this.directoryPeer.destroyed) {
      this.directoryRooms.delete(this.roomCode);
      this.renderPublicRooms(this.getOpenPublicRoomsArray());
    } else if (this.directoryClientConn && this.directoryClientConn.open) {
      try { this.directoryClientConn.send({ type: 'unregister_room', code: this.roomCode }); } catch (_) {}
    }
  }

  // ==========================================================================
  // ONLINE MULTIPLAYER (HOST / JOIN ROOM VIA PEERJS WEBRTC)
  // ==========================================================================

  hostOnlineRoom(hostName, isPublic = true) {
    this.stop(false);
    this.isPublicRoom = isPublic;
    if (typeof window.Peer === 'undefined') {
      this.dom.onlineStatus.textContent = 'PeerJS failed to load — check your internet connection.';
      return;
    }

    const code = randomRoomCode();
    this.roomCode = code;
    this.netRole = 'host';
    this.myPlayerIdx = 0;
    this.players = [{ name: hostName || 'Host', isBot: false, hearts: 3, avatar: AVATARS[0], peerId: 'HOST' }];

    this.dom.onlineStatus.textContent = 'Creating online room...';
    this.peer = new window.Peer(`brillion-blight-${code}`);

    this.peer.on('open', () => {
      this.dom.onlineRoomCode.textContent = code;
      this.dom.onlineStatus.textContent = isPublic
        ? `Public Room ${code} is live in the lobby! Anyone can join or use code ${code}.`
        : `Private Room ${code} is live! Share the code or invite link with friends.`;
      this.dom.onlineStartBtn.classList.remove('hidden');
      this.renderOnlineLobbyPlayers();
      if (isPublic) this.registerPublicRoom();
    });

    this.peer.on('connection', (conn) => {
      conn.on('data', (msg) => this.handleHostMessage(conn, msg));
      conn.on('close', () => {
        const entry = this.guestConns.get(conn.peer);
        if (entry) {
          this.guestConns.delete(conn.peer);
          if (!this.running) {
            this.players = this.players.filter(p => p.peerId !== conn.peer);
            this.renderOnlineLobbyPlayers();
            this.broadcastLobby();
          }
        }
      });
    });

    this.peer.on('error', (err) => {
      this.dom.onlineStatus.textContent = `Connection issue: ${err.type || err.message}`;
    });
  }

  joinOnlineRoom(codeInput, playerName) {
    this.stop(false);
    if (typeof window.Peer === 'undefined') {
      this.dom.onlineStatus.textContent = 'PeerJS failed to load — check your internet connection.';
      return;
    }

    const code = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 4) {
      this.dom.onlineStatus.textContent = 'Enter a valid 4-character room code.';
      return;
    }

    this.roomCode = code;
    this.netRole = 'guest';
    this.dom.onlineStatus.textContent = `Connecting to room ${code}...`;
    this.dom.onlineRoomCode.textContent = code;
    this.dom.onlineStartBtn.classList.add('hidden');

    this.peer = new window.Peer();
    this.peer.on('open', () => {
      const conn = this.peer.connect(`brillion-blight-${code}`, { reliable: true });
      this.hostConn = conn;
      conn.on('open', () => {
        conn.send({ type: 'join', name: playerName || 'Diver' });
        this.dom.onlineStatus.textContent = `Joined room ${code}! Waiting for host to start...`;
      });
      conn.on('data', (msg) => this.handleGuestMessage(msg));
      conn.on('close', () => {
        this.dom.onlineStatus.textContent = 'Disconnected from host.';
      });
    });

    this.peer.on('error', (err) => {
      this.dom.onlineStatus.textContent = `Could not join room ${code}: ${err.type || err.message}`;
    });
  }

  handleHostMessage(conn, msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'join') {
      if (this.running || this.players.length >= 6) {
        conn.send({ type: 'error', text: 'Room is full or already in progress.' });
        return;
      }
      const idx = this.players.length;
      const p = {
        name: String(msg.name || `Diver ${idx + 1}`).slice(0, 16),
        isBot: false,
        hearts: 3,
        avatar: AVATARS[idx % AVATARS.length],
        peerId: conn.peer
      };
      this.players.push(p);
      this.guestConns.set(conn.peer, { conn, playerIdx: idx });
      conn.send({ type: 'welcome', playerIdx: idx, roomCode: this.roomCode });
      this.renderOnlineLobbyPlayers();
      this.broadcastLobby();
    } else if (msg.type === 'submit') {
      const entry = this.guestConns.get(conn.peer);
      if (!entry || entry.playerIdx !== this.turnIdx || !this.running) return;
      this.processMoveSubmission(msg.text, Boolean(msg.asBluff), conn);
    } else if (msg.type === 'call_blight') {
      const entry = this.guestConns.get(conn.peer);
      if (!entry || entry.playerIdx !== this.turnIdx || !this.running) return;
      this.callBlight();
    }
  }

  handleGuestMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'welcome') {
      this.myPlayerIdx = msg.playerIdx;
    } else if (msg.type === 'lobby') {
      this.players = msg.players;
      this.renderOnlineLobbyPlayers();
    } else if (msg.type === 'state') {
      this.players = msg.players;
      this.turnIdx = msg.turnIdx;
      this.category = msg.category;
      this.lastMove = msg.lastMove;
      this.log = msg.log;
      this.running = msg.running;
      this.isCritical = msg.critical;

      this.dom.onlineBox.classList.add('hidden');
      this.dom.lobby.classList.add('hidden');
      this.dom.winnerBox.classList.add('hidden');
      this.dom.playArea.classList.remove('hidden');
      this.dom.sporeOrb.classList.toggle('critical', this.isCritical);

      if (msg.sound === 'tick') sound.playTick(true);
      else if (msg.sound === 'pass') sound.playDescentTick(2);
      else if (msg.sound === 'boom') sound.playTier('miss');

      this.renderAll();
      this.updateControlsForOnlineGuest();
    } else if (msg.type === 'prompt_bluff') {
      this.showBluffAsk(msg.word);
    } else if (msg.type === 'reject') {
      sound.playNoEcho();
      this.dom.feedback.textContent = msg.text;
      this.dom.feedback.classList.remove('hidden');
    } else if (msg.type === 'winner') {
      this.players = msg.players;
      this.endMatch(msg.winnerIdx, true);
    } else if (msg.type === 'error') {
      this.dom.onlineStatus.textContent = msg.text;
    }
  }

  renderOnlineLobbyPlayers() {
    this.dom.onlinePlayersList.innerHTML = this.players.map((p, i) =>
      `<span class="online-player-chip">${p.avatar} ${p.name}${i === 0 ? ' (Host)' : ''}</span>`
    ).join('');
  }

  broadcastLobby() {
    const payload = { type: 'lobby', players: this.players };
    for (const g of this.guestConns.values()) g.conn.send(payload);
  }

  broadcastState(soundCue = null) {
    if (this.netRole !== 'host') return;
    // Never leak isBluff to guests!
    const safeLastMove = this.lastMove
      ? { playerIdx: this.lastMove.playerIdx, text: this.lastMove.text }
      : null;
    const payload = {
      type: 'state',
      players: this.players,
      turnIdx: this.turnIdx,
      category: this.category ? { id: this.category.id, label: this.category.label } : null,
      lastMove: safeLastMove,
      log: this.log,
      running: this.running,
      critical: this.isCritical,
      sound: soundCue
    };
    for (const g of this.guestConns.values()) g.conn.send(payload);
  }

  startOnlineMatchAsHost() {
    if (this.netRole !== 'host') return;
    if (this.players.length < 2) {
      this.dom.onlineStatus.textContent = 'Need at least 2 players in the room to start!';
      return;
    }
    this.players.forEach(p => { p.hearts = 3; });
    this.unregisterPublicRoom();
    this.turnIdx = 0;
    this.log = [];
    this.running = true;
    this.dom.onlineBox.classList.add('hidden');
    this.dom.lobby.classList.add('hidden');
    this.dom.winnerBox.classList.add('hidden');
    this.dom.playArea.classList.remove('hidden');
    this.startNewRound('Match started — pass the turn before the hidden fuse runs out!');
  }

  updateControlsForOnlineGuest() {
    const isMyTurn = this.running && this.turnIdx === this.myPlayerIdx;
    this.clearBluffAsk();
    if (isMyTurn) {
      this.dom.botThinking.classList.add('hidden');
      this.dom.inputWrap.classList.remove('hidden');
      this.dom.feedback.classList.add('hidden');
      this.dom.callBtn.classList.toggle('hidden', !this.lastMove);
      if (this.lastMove) {
        const prevName = this.players[this.lastMove.playerIdx]?.name || 'Opponent';
        this.dom.callBtn.textContent = `🚨 CALL BLIGHT on "${this.lastMove.text}" (${prevName})`;
      }
      setTimeout(() => this.dom.input.focus(), 40);
    } else {
      this.dom.inputWrap.classList.add('hidden');
      this.dom.botThinking.classList.remove('hidden');
      const cur = this.players[this.turnIdx];
      this.dom.botThinking.textContent = cur ? `${cur.avatar} Waiting for ${cur.name}...` : '';
    }
  }

  // ==========================================================================
  // OFFLINE MODES (SOLO VS BOTS / PASS & PLAY)
  // ==========================================================================

  startMatch(mode = 'bots', customNames = []) {
    this.stop(false);
    this.netRole = 'offline';
    if (mode === 'bots') {
      const isSup = localStorage.getItem('brillion_supporter_unlocked') === 'true';
      const shuffled = [...HUMAN_STYLE_NAMES].sort(() => Math.random() - 0.5);
      this.players = [
        { name: 'You',         isBot: false, hearts: isSup ? 4 : 3, avatar: isSup ? '👑' : '🤿' },
        { name: shuffled[0],   isBot: true,  hearts: 3, avatar: '🧢' },
        { name: shuffled[1],   isBot: true,  hearts: 3, avatar: '🕶️' },
        { name: shuffled[2],   isBot: true,  hearts: 3, avatar: '🎧' }
      ];
    } else {
      const names = customNames.filter(Boolean);
      this.players = (names.length >= 2 ? names : ['Player 1', 'Player 2', 'Player 3']).slice(0, 4).map((n, i) => ({
        name: n, isBot: false, hearts: 3, avatar: AVATARS[i % AVATARS.length]
      }));
    }

    this.turnIdx = 0;
    this.log = [];
    this.running = true;
    this.dom.winnerBox.classList.add('hidden');
    this.dom.playArea.classList.remove('hidden');
    this.startNewRound('Round 1 — type a real answer (or try a bluff) before the fuse runs out!');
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

    const validCats = BLIGHT_CATEGORIES.filter(c => getPoolForCategory(c.id).length >= 20);
    this.category = validCats[Math.floor(Math.random() * validCats.length)] || BLIGHT_CATEGORIES[0];
    this.pool = getPoolForCategory(this.category.id);
    this.usedNorms = new Set();
    this.lastMove = null;
    this.isCritical = false;
    this.clearBluffAsk();

    this.fuseMs = (14 + Math.random() * 12) * 1000;

    if (this.players[this.turnIdx].hearts <= 0) {
      this.turnIdx = this.nextAliveIndex(this.turnIdx);
    }

    this.addLog(bannerText, 'system');
    this.renderAll();
    this.broadcastState(null);
    this.startFuseLoop();
    this.scheduleTurn();
  }

  startFuseLoop() {
    if (this.tickTimer) clearInterval(this.tickTimer);
    let lastBeepSec = 99;
    this.tickTimer = setInterval(() => {
      if (!this.running) return;
      this.fuseMs -= 100;

      const secLeft = Math.ceil(this.fuseMs / 1000);
      const crit = secLeft <= 5;
      if (crit !== this.isCritical) {
        this.isCritical = crit;
        this.dom.sporeOrb.classList.toggle('critical', crit);
        this.broadcastState(null);
      }

      if (secLeft <= 5 && secLeft > 0 && secLeft !== lastBeepSec) {
        lastBeepSec = secLeft;
        sound.playTick(secLeft <= 2);
        this.broadcastState('tick');
      }

      if (this.fuseMs <= 0) {
        clearInterval(this.tickTimer);
        this.tickTimer = null;
        if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
        this.detonateOn(this.turnIdx, `💥 Time's up! ${this.players[this.turnIdx].name} loses a heart.`);
      }
    }, 100);
  }

  detonateOn(victimIdx, message) {
    sound.playTier('miss');
    this.players[victimIdx].hearts = Math.max(0, this.players[victimIdx].hearts - 1);
    this.addLog(message, 'boom');
    this.renderAll();
    this.broadcastState('boom');

    const alive = this.getAliveIndices();
    if (alive.length <= 1) {
      setTimeout(() => this.endMatch(alive[0]), 900);
      return;
    }

    this.turnIdx = this.nextAliveIndex(victimIdx);
    setTimeout(() => {
      if (this.running) this.startNewRound('New round — fresh category!');
    }, 1300);
  }

  endMatch(winnerIdx, fromNetwork = false) {
    if (!fromNetwork && this.netRole === 'host') {
      const payload = { type: 'winner', winnerIdx, players: this.players };
      for (const g of this.guestConns.values()) g.conn.send(payload);
    }
    this.stop(this.netRole !== 'offline');
    const winner = this.players[winnerIdx];
    sound.playTier('brillion');
    this.dom.playArea.classList.add('hidden');
    this.dom.winnerBox.classList.remove('hidden');
    this.dom.winnerTitle.textContent = winner ? `🏆 ${winner.avatar} ${winner.name} wins the match!` : 'MATCH OVER';
    this.renderPlayers();
  }

  scheduleTurn() {
    if (this.botTimeout) { clearTimeout(this.botTimeout); this.botTimeout = null; }
    this.clearBluffAsk();
    const current = this.players[this.turnIdx];
    this.renderAll();

    if (this.netRole === 'host') {
      this.broadcastState(null);
      if (this.turnIdx !== 0) {
        this.dom.inputWrap.classList.add('hidden');
        this.dom.botThinking.classList.remove('hidden');
        this.dom.botThinking.textContent = `${current.avatar} Waiting for ${current.name}...`;
        return;
      }
    }

    if (current.isBot) {
      this.dom.inputWrap.classList.add('hidden');
      this.dom.botThinking.classList.remove('hidden');
      this.dom.botThinking.textContent = `${current.avatar} ${current.name} is typing...`;
      // Natural human-like pacing: faster when the fuse is hot, varied otherwise
      const baseMs = this.isCritical ? (950 + Math.random() * 1200) : (1600 + Math.random() * 2400);
      this.botTimeout = setTimeout(() => this.runBotTurn(), baseMs);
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
    // Human-like bluff calling: mainly suspicious of unfamiliar/obscure answers, never omniscient
    if (this.lastMove) {
      const suspectChance = this.lastMove.isBluff ? 0.34 : (this.lastMove.isDeep ? 0.20 : 0.05);
      if (Math.random() < suspectChance) {
        this.callBlight();
        return;
      }
    }

    // Panic bluff slightly more often when the fuse is hot or many words are used
    const doBluff = Math.random() < (this.isCritical ? 0.24 : 0.14);
    if (doBluff) {
      const unusedFakes = this.category.fakes.filter(f => !this.usedNorms.has(normalize(f)));
      const fake = unusedFakes.length
        ? unusedFakes[Math.floor(Math.random() * unusedFakes.length)]
        : `${this.category.fakes[0]} North`;
      this.commitMove(fake, true, false);
    } else {
      const unused = this.pool.filter(x => !this.usedNorms.has(normalize(x.name)));
      if (!unused.length) {
        this.commitMove('New Calabria', true, false);
        return;
      }
      const pick = unused[Math.floor(Math.random() * Math.min(unused.length, 55))];
      this.commitMove(pick.name, false, pick.isDeep);
    }
  }

  // ==========================================================================
  // BLUFF CONFIRMATION UX (Never gives away answers — asks if they want to bluff!)
  // ==========================================================================

  showBluffAsk(word) {
    this.pendingBluffWord = word;
    sound.playNoEcho();
    this.dom.bluffPromptText.textContent = `"${word}" is not in our database — do you want to bluff with it?`;
    this.dom.bluffConfirmBtn.textContent = `🎭 YES, BLUFF "${word}"`;
    this.dom.bluffPromptBox.classList.remove('hidden');
  }

  clearBluffAsk() {
    this.pendingBluffWord = null;
    if (this.dom.bluffPromptBox) this.dom.bluffPromptBox.classList.add('hidden');
  }

  confirmPendingBluff() {
    if (!this.pendingBluffWord) return;
    const word = this.pendingBluffWord;
    this.clearBluffAsk();
    this.submitHuman(word, true);
  }

  submitHuman(rawText, asBluff = false) {
    if (!this.running) return;
    const text = rawText.trim();
    if (!text) return;

    if (this.netRole === 'guest') {
      if (this.turnIdx !== this.myPlayerIdx) return;
      this.hostConn?.send({ type: 'submit', text, asBluff });
      if (asBluff) this.dom.input.value = '';
      return;
    }

    if (this.players[this.turnIdx].isBot) return;
    if (this.netRole === 'host' && this.turnIdx !== 0) return;

    this.processMoveSubmission(text, asBluff, null);
  }

  processMoveSubmission(rawText, asBluff, guestConn) {
    const text = rawText.trim();
    const norm = normalize(text);

    if (this.usedNorms.has(norm)) {
      const msg = `"${text}" was already played this round! Try another word.`;
      if (guestConn) guestConn.send({ type: 'reject', text: msg });
      else {
        sound.playNoEcho();
        this.dom.feedback.textContent = msg;
        this.dom.feedback.classList.remove('hidden');
        this.dom.input.select();
      }
      return;
    }

    if (asBluff) {
      if (text.length < 3) {
        const msg = 'Bluff must be at least 3 letters!';
        if (guestConn) guestConn.send({ type: 'reject', text: msg });
        else {
          this.dom.feedback.textContent = msg;
          this.dom.feedback.classList.remove('hidden');
        }
        return;
      }
      this.commitMove(text, true, false);
      return;
    }

    const match = this.pool.find(x =>
      normalize(x.name) === norm || (x.aliases || []).some(al => normalize(al) === norm)
    );

    if (!match) {
      // Do NOT give away any answer — tell them it's not there & ask if they want to bluff!
      if (guestConn) guestConn.send({ type: 'prompt_bluff', word: text });
      else this.showBluffAsk(text);
      return;
    }

    this.commitMove(match.name, false, match.isDeep);
  }

  commitMove(displayText, isBluff, isDeep) {
    this.clearBluffAsk();
    const actor = this.players[this.turnIdx];
    this.usedNorms.add(normalize(displayText));
    this.lastMove = { playerIdx: this.turnIdx, text: displayText, isBluff, isDeep };

    sound.playDescentTick(isDeep ? 4 : 1);

    if (this.fuseMs < 8000) this.fuseMs = 8000;
    if (!isBluff && isDeep) {
      this.fuseMs = Math.max(5500, this.fuseMs - 2000);
      this.addLog(`${actor.avatar} ${actor.name} played "${displayText}" (🌠 STARLIGHT HEAT: -2s fuse!)`, 'move');
    } else {
      this.addLog(`${actor.avatar} ${actor.name} played "${displayText}" → passed the Spore!`, 'move');
    }

    this.turnIdx = this.nextAliveIndex(this.turnIdx);
    this.broadcastState('pass');
    this.scheduleTurn();
  }

  callBlight() {
    if (!this.running || !this.lastMove) return;
    if (this.netRole === 'guest') {
      if (this.turnIdx === this.myPlayerIdx) this.hostConn?.send({ type: 'call_blight' });
      return;
    }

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
    const cur = this.players[this.turnIdx];
    this.dom.holderLabel.textContent = (this.running && cur) ? `${cur.avatar} ${cur.name}'s Turn` : '';
    this.dom.logList.innerHTML = this.log.map(entry =>
      `<div class="blight-log-row ${entry.kind}">${entry.text}</div>`
    ).join('');
  }
}
