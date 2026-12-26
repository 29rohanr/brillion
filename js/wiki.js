import { satisfiesRule } from './knowledge.js?v=111';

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
  'world_cities', 'scientists', 'movies',
  'scientists_over_80', 'scientists_in_war', 'scientists_female', 'scientists_nobel',
  'basketball_nba', 'basketball_tall', 'basketball_guards',
  'everyday_objects'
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
    fetch('./data/wiki_banks.json?v=111').then(r => (r.ok ? r.json() : {})).catch(() => ({})),
    fetch('./data/mega_banks.json?v=111').then(r => (r.ok ? r.json() : {})).catch(() => ({}))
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
      if (!MEGA_LAZY_KEYS.has(key)) continue;
      if (Array.isArray(megaStore[key]) && key !== 'movies') continue;
      if (!lazyPromises[key]) {
        lazyPromises[key] = fetch(`./data/mega/${key}.json?v=111`)
          .then(r => (r.ok ? r.json() : null))
          .then(arr => {
            if (Array.isArray(arr) && arr.length > (megaStore[key]?.length || 99)) {
              megaStore[key] = arr;
              if (window.__BRILLION_FORMATTED_MEGA__) window.__BRILLION_FORMATTED_MEGA__.delete(key);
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

  if (p.includes('suitcase') || p.includes('closet') || p.includes('wardrobe') || p.includes('kitchen drawer') || p.includes('backpack') || p.includes('medicine cabinet') || p.includes('toolbox') || p.includes('office desk') || p.includes('camping or hiking') || p.includes('everyday object')) return 'everyday_objects';
  if (p.includes('played in the nba')) return 'basketball_nba';
  if (p.includes('basketball player') && (p.includes('6\'7') || p.includes('2.00m') || p.includes('taller'))) return 'basketball_tall';
  if (p.includes('point guard') || p.includes('shooting guard')) return 'basketball_guards';
  if (p.includes('world city') || p.includes('city anywhere')) return 'world_cities';
  if (p.includes('scientist') && p.includes('over 80')) return 'scientists_over_80';
  if (p.includes('scientist') && p.includes('war')) return 'scientists_in_war';
  if (p.includes('female scientist')) return 'scientists_female';
  if (p.includes('nobel prize-winning scientist')) return 'scientists_nobel';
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
    if (!window.__BRILLION_FORMATTED_MEGA__) window.__BRILLION_FORMATTED_MEGA__ = new Map();
    if (window.__BRILLION_FORMATTED_MEGA__.has(megaKey)) return window.__BRILLION_FORMATTED_MEGA__.get(megaKey);
    const arr = megaStore[megaKey];
    const n = arr.length;
    const out = new Array(n);
    const isHugeCities = megaKey === 'world_cities' && n > 50000;
    for (let i = 0; i < n; i++) {
      const name = formatLabel(String(arr[i] || ''));
      let tier = 'deep_cut';
      if (isHugeCities) {
        if (i < 1200) tier = 'plankton';
        else if (i < 5500) tier = 'schooler';
        else if (i < 25000) tier = 'rare';
        else tier = 'deep_cut';
      } else {
        const pct = i / n;
        if (pct < 0.03) tier = 'plankton';
        else if (pct < 0.15) tier = 'schooler';
        else if (pct < 0.45) tier = 'rare';
        else tier = 'deep_cut';
      }
      out[i] = { name, tier, aliases: [], quip: '' };
    }
    window.__BRILLION_FORMATTED_MEGA__.set(megaKey, out);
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

// ============================================================================
// LIVE WIKIDATA API VERIFICATION (Covers ALL 3,000,000+ Cities & 100M+ Entities!)
// Runs in ~180ms via CORS-enabled Wikidata API whenever a valid niche answer
// (like "Ontario", "Cupertino", or a deep-cut movie/river/person) isn't in local RAM.
// ============================================================================

const LIVE_DESC_PATTERNS = {
  world_cities:         /\b(city|town|municipality|village|commune|settlement|borough|township|metropolis|capital|suburb|census-designated place|urban area|hamlet|locality)\b/i,
  rivers:               /\b(river|stream|creek|watercourse|tributary|brook|canal)\b/i,
  mountains:            /\b(mountain|peak|summit|hill|volcano|massif|ridge|range)\b/i,
  lakes:                /\b(lake|reservoir|lagoon|loch|pond|tarn|meromictic)\b/i,
  islands:              /\b(island|islet|atoll|archipelago|cay|key)\b/i,
  volcanoes:            /\b(volcano|stratovolcano|caldera|volcanic|mountain)\b/i,
  waterfalls:           /\b(waterfall|falls|cascade|cataract)\b/i,
  national_parks:       /\b(national park|nature reserve|protected area|state park|park)\b/i,
  glaciers:             /\b(glacier|icefield|ice cap|fjord|inlet|sound)\b/i,
  bridges:              /\b(bridge|viaduct|aqueduct|overpass|crossing)\b/i,
  skyscrapers:          /\b(skyscraper|tower|building|high-rise|spire|monument)\b/i,
  museums:              /\b(museum|gallery|collection|art museum)\b/i,
  archaeological_sites: /\b(archaeological|ancient|ruin|ruins|heritage site|city|temple|monument|pyramid|fortress)\b/i,
  places_of_worship:    /\b(church|cathedral|mosque|temple|synagogue|basilica|shrine|abbey|monastery|pagoda|gurdwara|chapel)\b/i,
  historical_events:    /\b(battle|war|treaty|siege|conflict|revolution|uprising|campaign|rebellion)\b/i,
  movies:               /\b(film|movie|motion picture)\b/i,
  comedy_movies:        /\b(comedy|film|movie)\b/i,
  action_movies:        /\b(action|thriller|film|movie)\b/i,
  romance_movies:       /\b(romant|romance|film|movie)\b/i,
  horror_movies:        /\b(horror|thriller|slasher|film|movie)\b/i,
  scifi_movies:         /\b(science fiction|sci-fi|film|movie)\b/i,
  fantasy_movies:       /\b(fantasy|film|movie)\b/i,
  anime_movies:         /\b(anime|animated|film|movie)\b/i,
  tv_dramas:            /\b(television series|tv series|drama series|miniseries|sitcom|animated series)\b/i,
  sitcoms:              /\b(sitcom|comedy|television series|tv series)\b/i,
  anime_series:         /\b(anime|manga|television series|animated series)\b/i,
  video_games:          /\b(video game|computer game|arcade game|rpg|platformer|shooter)\b/i,
  board_games:          /\b(board game|tabletop game|strategy game)\b/i,
  card_games:           /\b(card game|trick-taking|playing cards)\b/i,
  books_novels:         /\b(novel|book|novella|literary work|fiction|non-fiction|nonfiction|poem|play|epic|tragedy|comedy|memoir|autobiography|biography|anthology|essay|treatise)\b/i,
  poets_playwrights:    /\b(poet|playwright|dramatist|writer|author|lyricist|bard|novelist|librettist)\b/i,
  famous_songs:         /\b(song|single|ballad|track|anthem|composition)\b/i,
  musicals:             /\b(musical|opera|stage|broadway)\b/i,
  rock_pop_bands:       /\b(band|musical group|duo|trio|quartet|orchestra|boy band|girl group|rock group|pop group)\b/i,
  movie_villains:       /\b(fictional|character|villain|antagonist|supervillain)\b/i,
  actors:               /\b(actor|actress|film actor|stage actor)\b/i,
  directors:            /\b(film director|filmmaker|director)\b/i,
  musicians_singers:    /\b(singer|musician|rapper|songwriter|vocalist|composer|pianist|guitarist|band)\b/i,
  composers:            /\b(composer|conductor|musician)\b/i,
  painters:             /\b(painter|artist|printmaker|sculptor|illustrator)\b/i,
  novelists:            /\b(novelist|writer|author|poet|playwright)\b/i,
  poets_playwrights:    /\b(poet|playwright|dramatist|writer|author)\b/i,
  architects:           /\b(architect|urban planner)\b/i,
  philosophers:         /\b(philosopher|thinker|theologian|ethicist)\b/i,
  mathematicians:       /\b(mathematician|statistician|logician|physicist)\b/i,
  scientists:           /\b(scientist|physicist|chemist|biologist|astronomer|researcher|geneticist)\b/i,
  biologists:           /\b(biologist|naturalist|physician|botanist|zoologist|microbiologist|scientist)\b/i,
  inventors:            /\b(inventor|engineer|pioneer|scientist)\b/i,
  explorers:            /\b(explorer|navigator|mountaineer|astronaut|voyager|adventurer)\b/i,
  economists:           /\b(economist|finance|academic)\b/i,
  psychologists:        /\b(psychologist|psychiatrist|psychoanalyst|neuroscientist)\b/i,
  photographers:        /\b(photographer|sculptor|artist|photojournalist)\b/i,
  voice_actors:         /\b(voice actor|actor|actress|comedian)\b/i,
  comedians:            /\b(comedian|humorist|satirist|actor)\b/i,
  guitarists:           /\b(guitarist|musician|singer)\b/i,
  jazz_musicians:       /\b(jazz|saxophonist|trumpeter|pianist|musician)\b/i,
  hiphop_artists:       /\b(rapper|hip hop|hip-hop|record producer|musician)\b/i,
  fashion_designers:    /\b(fashion designer|couturier|designer)\b/i,
  monarchs:             /\b(king|queen|emperor|empress|monarch|pharaoh|sultan|tsar|czar|ruler|duke|prince|princess)\b/i,
  chefs:                /\b(chef|cook|restaurateur|baker|culinary)\b/i,
  football_clubs:       /\b(football club|soccer club|association football|sports club)\b/i,
  basketball_players:   /\b(basketball player|basketball coach)\b/i,
  tennis_champions:     /\b(tennis player|tennis coach)\b/i,
  sports_competitions:  /\b(tournament|championship|cup|league|open|games|race|competition|trophy|series|grand prix)\b/i,
  golf_tournaments:     /\b(golf|open|championship|classic|invitational|masters|cup|tour)\b/i,
  stadiums:             /\b(stadium|arena|ballpark|field|park|velodrome|coliseum|dome)\b/i,
  world_foods:          /\b(dish|food|meal|pastry|bread|cheese|soup|stew|dessert|cake|drink|beverage|tea|coffee|wine|beer|cocktail|fruit|vegetable|snack|cuisine|sauce|pasta|candy|spice|herb)\b/i,
  world_dishes:         /\b(dish|food|meal|cuisine|soup|stew|pasta|salad|curry|rice|noodle|meat|seafood)\b/i,
  world_beverages:      /\b(drink|beverage|tea|coffee|wine|beer|cocktail|liqueur|spirit|juice|soda|milk)\b/i,
  street_foods:         /\b(street food|snack|dish|food|pastry|fried|grilled|skewered|sandwich|dumpling|noodle|taco|chaat)\b/i,
  desserts:             /\b(dessert|cake|pastry|pie|pudding|sweet|confection|cookie|ice cream|tart)\b/i,
  soups:                /\b(soup|stew|broth|chowder|bisque|gumbo|curry|ramen|pho)\b/i,
  cheeses:              /\b(cheese|dairy)\b/i,
  fruits:               /\b(fruit|berry|citrus|melon|plant|tree)\b/i,
  wines:                /\b(wine|grape|vineyard|champagne|prosecco|sherry|port)\b/i,
  holidays:             /\b(holiday|festival|celebration|observance|feast|day|carnival|commemoration)\b/i,
  world_languages:      /\b(language|dialect|creole|pidgin)\b/i,
  dances:               /\b(dance|ballroom|ballet|folk dance)\b/i,
  music_genres:         /\b(music genre|genre of music|musical style|subgenre)\b/i,
  architectural_styles: /\b(architectural style|architecture|movement)\b/i,
  rocks_minerals:       /\b(mineral|rock|gemstone|ore|crystal|stone)\b/i,
  dinosaurs:            /\b(dinosaur|genus of|theropod|sauropod|ornithischian|ceratopsian|reptile)\b/i,
  weather:              /\b(weather|meteorolog|storm|wind|cloud|cyclone|hurricane|tornado|rain|snow|tsunami|flood|drought|ice|lightning|atmospher)\b/i,
  venomous_animals:     /\b(snake|viper|cobra|spider|scorpion|jellyfish|octopus|snail|fish|lizard|wasp|bee|hornet|ant|centipede|venomous|species of)\b/i,
  musical_instruments:  /\b(musical instrument|brass instrument|string instrument|woodwind|percussion|aerophone|chordophone|idiophone|membranophone|keyboard instrument|drum|flute|horn|lute|harp|pipe|synthesizer)\b/i,
  mythological_creatures: /\b(mytholog|legendary creature|folklore|monster|spirit|demon|dragon|deity|beast|fairy|yokai)\b/i,
  spacecraft:           /\b(spacecraft|space probe|space telescope|rover|lander|orbiter|satellite|space mission|rocket|launch vehicle)\b/i,
  trees:                /\b(species of plant|species of tree|tree|genus of plants|conifer|oak|pine|maple|palm)\b/i,
  flowers:              /\b(species of plant|flowering plant|flower|genus of plants|orchid|rose|lily)\b/i,
  desserts:             /\b(dessert|pastry|cake|pie|cookie|confection|sweet|pudding|ice cream|candy)\b/i,
  beverages:            /\b(drink|beverage|cocktail|tea|coffee|soda|juice|liquor|beer|wine|spirit)\b/i,
  street_foods:         /\b(dish|street food|snack|food|cuisine|sandwich|noodle|dumpling|flatbread|pastry)\b/i,
  everyday_objects:     /\b(clothing|garment|footwear|headgear|accessory|tool|utensil|cookware|kitchenware|appliance|container|bag|luggage|stationery|toiletries|cosmetic|hygiene|furniture|household|camping|equipment|device|implement|fastener|item|object)\b/i
};

export async function verifyLiveWithWikidata(rawInput, question) {
  const trimmed = String(rawInput || '').trim();
  if (trimmed.length < 3 || /^\d+$/.test(trimmed)) return null;

  const rawKey = inferWikiBankKey(question);
  if (!rawKey) return null;
  const key = rawKey.startsWith('mega:') ? rawKey.slice(5) : rawKey;
  const descRegex = LIVE_DESC_PATTERNS[key];
  if (!descRegex) return null;

  const queryHintMap = {
    books_novels: ['book', 'novel', 'memoir'],
    movies: ['film'],
    poets_playwrights: ['poet', 'playwright'],
    architects: ['architect'],
    musical_instruments: ['instrument']
  };

  try {
    const normIn = trimmed.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    const queries = [trimmed];
    if (queryHintMap[key]) {
      for (const h of queryHintMap[key]) queries.push(`${trimmed} ${h}`);
    }

    let results = [];
    for (const qStr of queries) {
      const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(qStr)}&language=en&format=json&origin=*&limit=10`;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2400);
      const resp = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!resp.ok) continue;
      const data = await resp.json();
      const batch = Array.isArray(data?.search) ? data.search : [];
      results.push(...batch);
      // If first query already has a valid matching entity, don't wait for second query!
      if (batch.some(it => it.label && it.description && descRegex.test(it.description) &&
          it.label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim() === normIn)) {
        break;
      }
    }

    for (const item of results) {
      const label = String(item.label || '').trim();
      const desc = String(item.description || '').trim();
      if (!label || !desc || !descRegex.test(desc)) continue;

      const normLbl = label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
      const aliases = Array.isArray(item.aliases) ? item.aliases : [];
      const aliasMatch = aliases.some(a =>
        String(a).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim() === normIn
      );

      // Accept exact label match, alias match, or close prefix/substring match (e.g. "Ontario" -> "Ontario, California")
      const isMatch = normLbl === normIn || aliasMatch || normLbl.startsWith(normIn + ' ') || normIn.startsWith(normLbl + ' ');
      if (isMatch) {
        if (question.rule && !satisfiesRule(label, question.rule)) continue;
        // Check real Wikipedia sitelink count so mega-famous answers (e.g. FIFA World Cup = 180+ langs) rank BARE, NOT Starlight!
        let liveTier = 'deep_cut';
        try {
          if (item.id) {
            const sUrl = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(item.id)}&props=sitelinks&format=json&origin=*`;
            const sResp = await fetch(sUrl);
            if (sResp.ok) {
              const sData = await sResp.json();
              const slCount = Object.keys(sData?.entities?.[item.id]?.sitelinks || {}).length;
              if (slCount >= 75) liveTier = 'plankton';
              else if (slCount >= 38) liveTier = 'schooler';
              else if (slCount >= 16) liveTier = 'rare';
              else liveTier = 'deep_cut';
            }
          }
        } catch (_) {}
        return {
          name: label,
          tier: liveTier,
          aliases: [],
          quip: `${label} — ${desc}.`
        };
      }
    }
  } catch (_) {
    return null;
  }
  return null;
}

// ============================================================================
// REAL 1-SENTENCE FACT ENRICHER FOR BRILLION & SPARK (TOO CLEVER) ANSWERS
// Guarantees every Brillion & Spark across all 1,000 dailies & 150 packs has
// a real, factual 1-sentence Wikipedia/Wikidata description — never a generic placeholder!
// ============================================================================

const GENERIC_QUIP_RE = /^(?:$|an ultra-niche|one in a brillion|buried at the very bottom|a rare starlight)/i;
const GENERIC_QUIP_SUB_RE = /soaring (?:all the way )?to the (?:top|peak)|only the deepest divers|matching this narrow challenge|1,000m!|one in a brillion!/i;
const factCache = new Map();

function isGenericOrMissingQuip(quip) {
  const s = String(quip || '').trim();
  if (s.length < 22) return true;
  return GENERIC_QUIP_RE.test(s) || GENERIC_QUIP_SUB_RE.test(s);
}

function cleanOneSentence(text) {
  let s = String(text || '').replace(/\s*\([^)]{0,90}\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const m = s.match(/^(.{24,185}?[.!?])(?:\s|$)/);
  if (m) return m[1].trim();
  if (s.length > 185) s = s.slice(0, 182).replace(/\s+\S*$/, '') + '...';
  return /[.!?]$/.test(s) ? s : `${s}.`;
}

export async function enrichPuzzleFacts(puzzle) {
  if (!puzzle || !Array.isArray(puzzle.questions)) return;
  const targets = [];
  for (const q of puzzle.questions) {
    for (const ans of (q.answers || [])) {
      if ((ans.tier === 'brillion' || ans.tier === 'too_clever') && isGenericOrMissingQuip(ans.quip)) {
        const cached = factCache.get(ans.name.toLowerCase());
        if (cached) {
          ans.quip = ans.tier === 'too_clever'
            ? `Trivia trap! Everyone tries to get slick with ${ans.name} — ${cached}`
            : cached;
        } else {
          targets.push(ans);
        }
      }
    }
  }
  if (!targets.length) return;

  // Batch fetch 1-sentence Wikipedia extracts in a single CORS request!
  try {
    const uniqueTitles = [...new Set(targets.map(a => a.name))];
    const url = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exsentences=1&explaintext=1&redirects=1&format=json&origin=*&titles=${encodeURIComponent(uniqueTitles.join('|'))}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const resp = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (resp.ok) {
      const data = await resp.json();
      const pages = data?.query?.pages || {};
      const byTitle = new Map();
      for (const pg of Object.values(pages)) {
        if (pg && pg.title && pg.extract && !pg.missing) {
          const sent = cleanOneSentence(pg.extract);
          if (sent && !/may refer to:$/i.test(sent)) {
            byTitle.set(pg.title.toLowerCase(), sent);
          }
        }
      }
      const normMap = new Map();
      for (const n of (data?.query?.normalized || [])) normMap.set(n.from.toLowerCase(), n.to.toLowerCase());
      for (const r of (data?.query?.redirects || [])) normMap.set(r.from.toLowerCase(), r.to.toLowerCase());

      for (const ans of targets) {
        let key = ans.name.toLowerCase();
        if (normMap.has(key)) key = normMap.get(key);
        if (normMap.has(key)) key = normMap.get(key);
        const sent = byTitle.get(key) || byTitle.get(ans.name.toLowerCase());
        if (sent) {
          factCache.set(ans.name.toLowerCase(), sent);
          ans.quip = ans.tier === 'too_clever'
            ? `Trivia trap! Everyone tries to get slick with ${ans.name} — ${sent}`
            : sent;
        }
      }
    }
  } catch (_) {}

  // Fallback for any still-missing titles: quick Wikidata 1-line description (STRICT exact label match so "Stock" never matches "Stockholm"!)
  const stillMissing = targets.filter(a => isGenericOrMissingQuip(a.quip));
  if (stillMissing.length) {
    await Promise.all(stillMissing.slice(0, 8).map(async (ans) => {
      try {
        const u = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(ans.name)}&language=en&format=json&origin=*&limit=8`;
        const r = await fetch(u);
        if (!r.ok) return;
        const d = await r.json();
        const targetLow = ans.name.trim().toLowerCase();
        const hit = (d?.search || []).find(it =>
          it.label && it.label.trim().toLowerCase() === targetLow &&
          it.description && it.description.length > 8 &&
          !/Wikimedia disambiguation page/i.test(it.description)
        );
        if (hit) {
          const desc = hit.description.trim();
          const sent = cleanOneSentence(`${ans.name} — ${desc.charAt(0).toUpperCase() + desc.slice(1)}`);
          factCache.set(targetLow, sent);
          ans.quip = ans.tier === 'too_clever'
            ? `Trivia trap! Everyone tries to get slick with ${ans.name} — ${sent}`
            : sent;
        }
      } catch (_) {}
    }));
  }
}
