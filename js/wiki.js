// Wikidata Massive Answer Bank Loader & Sitelink-Based Rarity Ranker
// Loads ./data/wiki_banks.json (thousands of verified Wikipedia/Wikidata entities)
// and assigns rarity tiers dynamically from each entity's Wikipedia sitelink percentile.

let banksCache = null;
let loadPromise = null;

export function loadWikiBanks() {
  if (window.__BRILLION_WIKI_BANKS__) {
    banksCache = window.__BRILLION_WIKI_BANKS__;
    return Promise.resolve(banksCache);
  }
  if (banksCache) return Promise.resolve(banksCache);
  if (loadPromise) return loadPromise;

  loadPromise = fetch('./data/wiki_banks.json?v=28')
    .then(res => (res.ok ? res.json() : {}))
    .then(data => {
      banksCache = data || {};
      window.__BRILLION_WIKI_BANKS__ = banksCache;
      return banksCache;
    })
    .catch(() => {
      banksCache = {};
      return banksCache;
    });

  return loadPromise;
}

export function getWikiBanksSync() {
  return banksCache || window.__BRILLION_WIKI_BANKS__ || {};
}

// Map a question prompt to its corresponding Wikidata bank key
export function inferWikiBankKey(question) {
  if (question.wikiBank) return question.wikiBank;
  const p = (question.prompt || '').toLowerCase();

  if (p.includes('ice cream')) return 'ice_cream';
  if (p.includes('indian dish')) return 'indian_dishes';
  if (p.includes('japanese dish')) return 'japanese_dishes';
  if (p.includes('mexican dish')) return 'mexican_dishes';
  if (p.includes('french pastry')) return 'french_pastries';
  if (p.includes('sandwich')) return 'sandwiches';
  if (p.includes('currency')) return 'currencies';
  if (p.includes('style of dance')) return 'dances';
  if (p.includes('museum')) return 'museums';
  if (p.includes('dinosaur')) return 'dinosaurs';
  if (p.includes('famous river')) return 'rivers';
  if (p.includes('mountain')) return 'mountains';
  if (p.includes('desert')) return 'deserts';
  if (p.includes('famous lake')) return 'lakes';
  if (p.includes('famous island')) return 'islands';
  if (p.includes('astronaut')) return 'astronauts';
  if (p.includes('comedian')) return 'comedians';
  if (p.includes('jazz')) return 'jazz_musicians';
  if (p.includes('hip-hop') || p.includes('rap artist')) return 'hiphop_artists';

  if (p.includes('soup') || p.includes('stew')) return 'soups';
  if (p.includes('cheese')) return 'cheeses';
  if (p.includes('pasta')) return 'pastas';
  if (p.includes('bread')) return 'breads';
  if (p.includes('dessert')) return 'desserts';
  if (p.includes('cocktail') || p.includes('mocktail')) return 'cocktails';
  if (p.includes('spice') || p.includes('herb')) return 'spices';
  if (p.includes('beverage') || p.includes('drink')) return 'beverages';
  if (p.includes('fruit')) return 'fruits';
  if (p.includes('vegetable')) return 'vegetables';

  if (p.includes('painter') || p.includes('visual artist') || p.includes('renaissance artist')) return 'painters';
  if (p.includes('composer')) return 'composers';
  if (p.includes('film director')) return 'directors';
  if (p.includes('novelist') || p.includes('author')) return 'novelists';
  if (p.includes('philosopher')) return 'philosophers';
  if (p.includes('inventor')) return 'inventors';
  if (p.includes('explorer') || p.includes('navigator')) return 'explorers';
  if (p.includes('nobel peace')) return 'nobel_peace';
  if (p.includes('monarch') || p.includes('emperor') || p.includes('queen')) return 'monarchs';
  if (p.includes('actor') || p.includes('actress')) return 'actors';
  if (p.includes('tennis')) return 'tennis_champions';

  if (p.includes('water sport')) return 'water_sports';
  if (p.includes('combat sport') || p.includes('martial art')) return 'martial_arts';

  if (p.includes('disney') || p.includes('pixar')) return 'disney_pixar';
  if (p.includes('best picture')) return 'best_picture';
  if (p.includes('movie franchise') || p.includes('film series')) return 'film_franchises';
  if (p.includes('science-fiction movie') || p.includes('sci-fi')) return 'scifi_movies';
  if (p.includes('horror') || p.includes('thriller movie')) return 'horror_movies';
  if (p.includes('sitcom')) return 'sitcoms';
  if (p.includes('animated tv')) return 'animated_tv';
  if (p.includes('video game')) return 'video_game_series';
  if (p.includes('musical')) return 'musicals';
  if (p.includes('superhero')) return 'superheroes';

  if (p.includes('sacred text') || p.includes('scripture')) return 'sacred_texts';
  if (p.includes('world religion') || p.includes('philosophical tradition')) return 'religions';
  if (p.includes('calendar system')) return 'calendars';
  if (p.includes('festival') || p.includes('holiday') || p.includes('observance') || p.includes('celebration')) return 'holidays';

  return null;
}

function formatLabel(str) {
  if (!str) return '';
  // If entire label is lowercase (common on Wikidata for foods/sports), capitalize words cleanly
  if (str === str.toLowerCase()) {
    return str.replace(/\b([a-z])/g, m => m.toUpperCase());
  }
  return str;
}

// Return array of { name, tier } for a Wikidata bank, ranked by sitelink percentile
// Format in wiki_banks.json is compact flat pairs: [name, sitelinks, name, sitelinks, ...]
export function getWikiEntriesForQuestion(question) {
  const key = inferWikiBankKey(question);
  const store = banksCache || window.__BRILLION_WIKI_BANKS__;
  if (!key || !store || !Array.isArray(store[key])) return [];

  const raw = store[key];
  const pairCount = Math.floor(raw.length / 2);
  if (!pairCount) return [];

  const out = new Array(pairCount);
  for (let i = 0; i < pairCount; i++) {
    const rawName = String(raw[i * 2] || '');
    const name = formatLabel(rawName);
    const pct = i / pairCount;
    let tier = 'deep_cut';
    if (pct < 0.05) tier = 'plankton';
    else if (pct < 0.20) tier = 'schooler';
    else if (pct < 0.50) tier = 'rare';
    else tier = 'deep_cut';

    out[i] = { name, tier, aliases: [], quip: '' };
  }
  return out;
}
