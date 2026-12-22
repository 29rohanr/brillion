// Wikidata Massive Answer Bank Loader & Sitelink-Based Rarity Ranker
// Loads ./data/wiki_banks.json (thousands of verified Wikipedia/Wikidata entities)
// and assigns rarity tiers dynamically from each entity's Wikipedia sitelink percentile.

let banksCache = null;
let megaCache = null;
let loadPromise = null;

const MEGA_LAZY_KEYS = new Set([
  'street_foods', 'actors', 'musicians_singers', 'rock_pop_bands',
  'architects', 'poets_playwrights', 'mathematicians', 'philosophers',
  'rivers', 'mountains', 'lakes', 'islands', 'museums', 'tv_dramas',
  'golf_tournaments', 'bridges', 'comedians', 'jazz_musicians',
  'hiphop_artists', 'guitarists', 'biologists', 'inventors',
  'explorers', 'monarchs', 'chefs', 'fashion_designers',
  'tennis_champions', 'comedy_movies', 'action_movies', 'romance_movies',
  'fantasy_movies', 'scifi_movies', 'horror_movies', 'sitcoms',
  'anime_movies', 'holidays', 'world_languages', 'rocks_minerals',
  'spacecraft', 'desserts', 'beverages', 'movie_villains',
  'football_clubs', 'stadiums', 'basketball_players', 'sports_competitions',
  'world_foods', 'world_dishes', 'world_beverages',
  'places_of_worship', 'historical_events', 'books_novels', 'famous_songs',
  'skyscrapers', 'weather', 'waterfalls', 'volcanoes', 'national_parks',
  'glaciers', 'archaeological_sites', 'board_games', 'card_games',
  'music_genres', 'musical_instruments', 'architectural_styles',
  'mythological_creatures', 'economists', 'psychologists', 'photographers',
  'voice_actors', 'anime_series', 'wines',
  'venomous_animals', 'sharks_rays', 'trees', 'flowers', 'primates', 'big_cats',
  'world_cities', 'scientists'
]);

const lazyPromises = {};

export function loadWikiBanks() {
  if (window.__BRILLION_WIKI_BANKS__ && window.__BRILLION_MEGA_BANKS__) {
    banksCache = window.__BRILLION_WIKI_BANKS__;
    megaCache = window.__BRILLION_MEGA_BANKS__;
    return Promise.resolve(banksCache);
  }
  if (banksCache && megaCache) return Promise.resolve(banksCache);
  if (loadPromise) return loadPromise;

  loadPromise = Promise.all([
    fetch('./data/wiki_banks.json?v=67').then(r => (r.ok ? r.json() : {})).catch(() => ({})),
    fetch('./data/mega_banks.json?v=67').then(r => (r.ok ? r.json() : {})).catch(() => ({}))
  ]).then(([wikiData, megaData]) => {
    banksCache = wikiData || {};
    megaCache = megaData || {};
    window.__BRILLION_WIKI_BANKS__ = banksCache;
    window.__BRILLION_MEGA_BANKS__ = megaCache;
    return banksCache;
  });

  return loadPromise;
}

// Lazily fetch any 2,000-12,000+ per-topic mega-banks needed by the active puzzle (fast, ~150KB each!)
export function preloadPuzzleMegaBanks(puzzle) {
  if (!puzzle || !Array.isArray(puzzle.questions)) return Promise.resolve();
  return loadWikiBanks().then(() => {
    const megaStore = megaCache || window.__BRILLION_MEGA_BANKS__ || {};
    const jobs = [];
    for (const q of puzzle.questions) {
      const rawKey = inferWikiBankKey(q);
      if (!rawKey) continue;
      const key = rawKey.startsWith('mega:') ? rawKey.slice(5) : rawKey;
      if (!MEGA_LAZY_KEYS.has(key) || Array.isArray(megaStore[key])) continue;
      if (!lazyPromises[key]) {
        lazyPromises[key] = fetch(`./data/mega/${key}.json?v=67`)
          .then(r => (r.ok ? r.json() : null))
          .then(arr => {
            if (Array.isArray(arr) && arr.length >= 100) {
              megaStore[key] = arr;
            }
          })
          .catch(() => {});
      }
      jobs.push(lazyPromises[key]);
    }
    return Promise.all(jobs);
  });
}

export function getWikiBanksSync() {
  return banksCache || window.__BRILLION_WIKI_BANKS__ || {};
}

// Map a question prompt to its corresponding Wikidata bank key
export function inferWikiBankKey(question) {
  if (question.wikiBank) return question.wikiBank;
  const p = (question.prompt || '').toLowerCase();

  if (p.includes('world city') || p.includes('city anywhere')) return 'world_cities';
  if (p.includes('scientist or researcher')) return 'scientists';
  if (p.includes('venomous animal')) return 'venomous_animals';
  if (p.includes('shark or ray')) return 'sharks_rays';
  if (p.includes('tree species')) return 'trees';
  if (p.includes('flower species')) return 'flowers';
  if (p.includes('primate species')) return 'primates';
  if (p.includes('big cat') || p.includes('wild feline')) return 'big_cats';
  if (p.includes('weather') || p.includes('meteorological')) return 'weather';
  if (p.includes('waterfall')) return 'waterfalls';
  if (p.includes('volcano')) return 'volcanoes';
  if (p.includes('national park')) return 'national_parks';
  if (p.includes('glacier') || p.includes('fjord')) return 'glaciers';
  if (p.includes('archaeological site') || p.includes('ancient ruin')) return 'archaeological_sites';
  if (p.includes('board game')) return 'board_games';
  if (p.includes('card game')) return 'card_games';
  if (p.includes('music genre')) return 'music_genres';
  if (p.includes('musical instrument')) return 'musical_instruments';
  if (p.includes('architectural style')) return 'architectural_styles';
  if (p.includes('mythological creature')) return 'mythological_creatures';
  if (p.includes('economist')) return 'economists';
  if (p.includes('psychologist') || p.includes('psychiatrist')) return 'psychologists';
  if (p.includes('sculptor') || p.includes('photographer')) return 'photographers';
  if (p.includes('voice actor')) return 'voice_actors';
  if (p.includes('anime tv') || p.includes('anime series')) return 'anime_series';
  if (p.includes('wine') || p.includes('grape varietal')) return 'wines';
  if (p.includes('skyscraper') || p.includes('tall tower')) return 'skyscrapers';
  if (p.includes('pizza topping')) return 'pizza_toppings';
  if (p.includes('berry or citrus')) return 'berries_citrus';
  if (p.includes('tropical fruit')) return 'tropical_fruits';
  if (p.includes('leafy green')) return 'leafy_greens';
  if (p.includes('tea or coffee')) return 'tea_coffee';
  if (p.includes('ancient general') || p.includes('military strategist')) return 'ancient_generals';
  if (p.includes('tech founder') || p.includes('ceo')) return 'tech_founders';
  if (p.includes('streaming original')) return 'streaming_shows';
  if (p.includes('pixar character')) return 'pixar_characters';
  if (p.includes('video game character')) return 'video_game_characters';
  if (p.includes('harry potter')) return 'harry_potter_characters';
  if (p.includes('star wars')) return 'star_wars_characters';
  if (p.includes('fictional detective') || p.includes('spy')) return 'fictional_detectives';
  if (p.includes('movie villain')) return 'movie_villains';
  if (p.includes('fictional universe') || p.includes('fantasy world')) return 'fictional_worlds';
  if (p.includes('grammy album')) return 'grammy_aoty';
  if (p.includes('unit of measurement')) return 'units_measurement';
  if (p.includes('nolan') || p.includes('spielberg')) return 'nolan_spielberg';
  if (p.includes('us president')) return 'us_presidents';
  if (p.includes('world language')) return 'world_languages';
  if (p.includes('rock or pop band')) return 'rock_pop_bands';
  if (p.includes('musician, singer')) return 'musicians_singers';
  if (p.includes('played with a net')) return 'net_sports';
  if (p.includes('raced on wheels')) return 'wheel_sports';
  if (p.includes('team sport played with a ball')) return 'team_ball_sports';
  if (p.includes('individual (1-on-1') || p.includes('solo) sport')) return 'individual_sports';
  if (p.includes('nfl team')) return 'nfl_teams';
  if (p.includes('nhl hockey')) return 'nhl_teams';
  if (p.includes('place of worship') || p.includes('sacred architectural')) return 'places_of_worship';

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

  if (p.includes('comedy movie')) return 'comedy_movies';
  if (p.includes('action movie')) return 'action_movies';
  if (p.includes('romantic comedy') || p.includes('romance movie')) return 'romance_movies';
  if (p.includes('fantasy movie')) return 'fantasy_movies';
  if (p.includes('tv drama')) return 'tv_dramas';
  if (p.includes('studio ghibli') || p.includes('anime movie')) return 'anime_movies';
  if (p.includes('dreamworks')) return 'dreamworks_movies';
  if (p.includes('1990s')) return 'movies_90s';
  if (p.includes('2000s')) return 'movies_2000s';
  if (p.includes('architect')) return 'architects';
  if (p.includes('poet') || p.includes('playwright')) return 'poets_playwrights';
  if (p.includes('mathematician')) return 'mathematicians';
  if (p.includes('fashion designer')) return 'fashion_designers';
  if (p.includes('guitarist')) return 'guitarists';
  if (p.includes('chef')) return 'chefs';
  if (p.includes('biologist') || p.includes('medical pioneer')) return 'biologists';
  if (p.includes('civil rights') || p.includes('human rights')) return 'civil_rights';
  if (p.includes('sauce') || p.includes('condiment')) return 'sauces';
  if (p.includes('seafood')) return 'seafood';
  if (p.includes('breakfast')) return 'breakfast_foods';
  if (p.includes('street food')) return 'street_foods';
  if (p.includes('nut or edible seed')) return 'nuts_seeds';
  if (p.includes('candy bar')) return 'candy_bars';
  if (p.includes('rock or mineral')) return 'rocks_minerals';
  if (p.includes('space mission') || p.includes('spacecraft')) return 'spacecraft';
  if (p.includes('branch of science')) return 'sciences';
  if (p.includes('chemical compound')) return 'compounds';
  if (p.includes('moon in our solar')) return 'moons';
  if (p.includes('marsupial')) return 'marsupials';
  if (p.includes('flightless bird')) return 'flightless_birds';
  if (p.includes('human bone')) return 'human_bones';
  if (p.includes('internal organ')) return 'organs';
  if (p.includes('string instrument')) return 'string_instruments';
  if (p.includes('famous bridge')) return 'bridges';
  if (p.includes('deity')) return 'deities';
  if (p.includes('premier league')) return 'premier_league';
  if (p.includes('golf tournament')) return 'golf_tournaments';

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

  if (p.includes('feature film') || p.includes('movie (horror') || p.includes('any genre')) return 'mega:movies';
  if (p.includes('video game')) return 'mega:video_games';
  if (p.includes('disney') || p.includes('pixar')) return 'disney_pixar';
  if (p.includes('best picture')) return 'best_picture';
  if (p.includes('movie franchise') || p.includes('film series')) return 'film_franchises';
  if (p.includes('science-fiction movie') || p.includes('sci-fi')) return 'scifi_movies';
  if (p.includes('horror') || p.includes('thriller movie')) return 'horror_movies';
  if (p.includes('sitcom')) return 'sitcoms';
  if (p.includes('animated tv')) return 'animated_tv';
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

// Return array of { name, tier } for a Wikidata bank (auto-upgrades to 2,000-12,000+ mega_banks when available!)
export function getWikiEntriesForQuestion(question) {
  const promptLower = (question.prompt || '').toLowerCase();

  // Programmatic 5,000+ valid Leap Years & Years so date/year prompts always have 5,000+ valid answers!
  if (question.wikiBank === 'leap_years' || promptLower.includes('leap year')) {
    const out = [];
    for (let y = 4; y <= 20624; y += 4) {
      if (y % 100 === 0 && y % 400 !== 0) continue;
      const tier = (y >= 1980 && y <= 2024) ? 'schooler' : ((y >= 1900 && y < 1980) ? 'rare' : 'deep_cut');
      out.push({ name: String(y), tier, aliases: [], quip: '' });
    }
    return out;
  }
  if (question.wikiBank === 'historical_years' || (promptLower.includes('4-digit') && promptLower.includes('year')) || promptLower.includes('historical year')) {
    const out = [];
    for (let y = 1; y <= 5000; y++) {
      const tier = (y >= 1990 && y <= 2026) ? 'schooler' : ((y >= 1900 && y < 1990) ? 'rare' : 'deep_cut');
      out.push({ name: String(y), tier, aliases: [], quip: '' });
    }
    return out;
  }

  const key = inferWikiBankKey(question);
  if (!key) return [];

  const megaStore = megaCache || window.__BRILLION_MEGA_BANKS__ || {};
  const wikiStore = banksCache || window.__BRILLION_WIKI_BANKS__ || {};

  // Check if a mega-bank exists for this key (either explicit "mega:movies" or matching key like "golf_tournaments")
  const megaKey = key.startsWith('mega:') ? key.slice(5) : key;
  if (Array.isArray(megaStore[megaKey]) && megaStore[megaKey].length >= 40) {
    const arr = megaStore[megaKey];
    const n = arr.length;
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const name = formatLabel(String(arr[i] || ''));
      const pct = i / n;
      let tier = 'deep_cut';
      if (pct < 0.03) tier = 'plankton';
      else if (pct < 0.15) tier = 'schooler';
      else if (pct < 0.45) tier = 'rare';
      else tier = 'deep_cut';
      out[i] = { name, tier, aliases: [], quip: '' };
    }
    return out;
  }

  if (!Array.isArray(wikiStore[key])) return [];
  const raw = wikiStore[key];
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
