// Brillion Daily Puzzle Bank — 10 Complete Hand-Crafted Daily Brillions (70 Questions)
// Every Brillion follows the 7-category blueprint:
//   1. Geography (Country, State, or City) — >= 25 valid options, strict letter/length/vowel/consonant rules
//   2. Chemical Element — creative periodic table constraint
//   3. Sports
//   4. Foods & Drinks
//   5. Days / Holidays / Years / Months / Festivals / Religions
//   6. Famous People (non-sports, non-periodic-table)
//   7. Miscellaneous
//
// Rarity Tiers:
//   brillion   -> 100 pts (1,000m) — 1 crown-jewel answer per question
//   deep_cut   ->  85 pts (  850m) — a few per question
//   rare       ->  60 pts (  600m) — several per question
//   schooler   ->  30 pts (  300m) — several per question
//   too_clever ->  15 pts (  150m) — 1 trivia-trap answer per question
//   plankton   ->  10 pts (  100m) — several obvious answers per question

export const TIERS = {
  brillion: {
    id: 'brillion',
    label: 'BRILLION',
    shortLabel: 'Brillion',
    points: 100,
    depth: 1000,
    emoji: '🌟',
    color: '#fde047',
    bg: 'rgba(253, 224, 71, 0.2)',
    border: 'rgba(253, 224, 71, 0.72)',
    description: 'Blinding brilliance at the very peak of the sky.'
  },
  deep_cut: {
    id: 'deep_cut',
    label: 'STARLIGHT',
    shortLabel: 'Starlight',
    points: 85,
    depth: 850,
    emoji: '🌠',
    color: '#d896ff',
    bg: 'rgba(216, 150, 255, 0.18)',
    border: 'rgba(216, 150, 255, 0.6)',
    description: 'Blazing high in deep space. Way above the clouds.'
  },
  rare: {
    id: 'rare',
    label: 'AURORA',
    shortLabel: 'Aurora',
    points: 60,
    depth: 600,
    emoji: '🌈',
    color: '#ff5c93',
    bg: 'rgba(255, 92, 147, 0.17)',
    border: 'rgba(255, 92, 147, 0.55)',
    description: 'Shining bright in the high sky above the clouds.'
  },
  schooler: {
    id: 'schooler',
    label: 'CLOUD',
    shortLabel: 'Cloud',
    points: 30,
    depth: 300,
    emoji: '☁️',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.16)',
    border: 'rgba(56, 189, 248, 0.45)',
    description: 'Lifting off the ground into the low clouds.'
  },
  too_clever: {
    id: 'too_clever',
    label: 'SPARK',
    shortLabel: 'Spark',
    points: 15,
    depth: 150,
    emoji: '⚡',
    color: '#ff7a00',
    bg: 'rgba(255, 122, 0, 0.18)',
    border: 'rgba(255, 145, 0, 0.65)',
    description: 'Trivia trap! A flashy spark that fizzled low.'
  },
  plankton: {
    id: 'plankton',
    label: 'BARE',
    shortLabel: 'Bare',
    points: 10,
    depth: 100,
    emoji: '🪨',
    color: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.14)',
    border: 'rgba(148, 163, 184, 0.36)',
    description: 'Barren ground. The obvious answer everyone stays stuck on.'
  },
  miss: {
    id: 'miss',
    label: 'GROUNDED',
    shortLabel: 'Miss',
    points: 0,
    depth: 0,
    emoji: '〰️',
    color: '#64748b',
    bg: 'rgba(100, 116, 139, 0.15)',
    border: 'rgba(100, 116, 139, 0.4)',
    description: 'Never left the ground this round.'
  }
};

export const RANK_BANDS = [
  { min: 450, id: 'brillion', title: 'BRILLION', zone: 'Pure Brilliance · Zenith', emoji: '🌟', color: '#fde047' },
  { min: 351, id: 'deep_cut', title: 'STARLIGHT', zone: 'Starfield · Deep Space', emoji: '🌠', color: '#d896ff' },
  { min: 251, id: 'rare', title: 'AURORA', zone: 'Aurora Sky · Stratosphere', emoji: '🌈', color: '#ff5c93' },
  { min: 151, id: 'schooler', title: 'CLOUD', zone: 'Cloud Layer · Low Sky', emoji: '☁️', color: '#38bdf8' },
  { min: 0, id: 'plankton', title: 'BARE', zone: 'Barren Ground', emoji: '🪨', color: '#94a3b8' }
];

export function getRankBand(score) {
  return RANK_BANDS.find(b => score >= b.min) || RANK_BANDS[RANK_BANDS.length - 1];
}

function a(name, tier, aliases = [], quip = '') {
  return { name, tier, aliases, quip };
}

export const PUZZLES = [
  // =========================================================================
  // BRILLION #1 — 2026-12-11
  // =========================================================================
  {
    id: 1,
    date: '2026-12-11',
    title: 'Brillion #1',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name has exactly 6 letters.',
        hint: 'Single-word sovereign country names with 6 letters.',
        rule: { type: 'exact_len', value: 6 },
        answers: [
          a('Tuvalu', 'brillion', [], 'Tiny Polynesian atoll nation of 11,000 people — pure trench gold!'),
          a('Brunei', 'deep_cut', ['Brunei Darussalam']),
          a('Gambia', 'deep_cut', ['The Gambia']),
          a('Malawi', 'deep_cut'),
          a('Guyana', 'deep_cut'),
          a('Belize', 'deep_cut'),
          a('Bhutan', 'rare'),
          a('Cyprus', 'rare'),
          a('Guinea', 'rare'),
          a('Kosovo', 'rare'),
          a('Latvia', 'rare'),
          a('Monaco', 'rare'),
          a('Rwanda', 'rare'),
          a('Serbia', 'rare'),
          a('Taiwan', 'rare'),
          a('Uganda', 'rare'),
          a('Zambia', 'rare'),
          a('Angola', 'rare'),
          a('Kuwait', 'rare'),
          a('Jordan', 'schooler'),
          a('Panama', 'schooler'),
          a('Poland', 'schooler'),
          a('Sweden', 'schooler'),
          a('Norway', 'schooler'),
          a('Greece', 'schooler'),
          a('Israel', 'schooler'),
          a('Turkey', 'schooler', ['Turkiye']),
          a('Russia', 'schooler'),
          a('Canada', 'plankton'),
          a('France', 'plankton'),
          a('Brazil', 'plankton'),
          a('Mexico', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose symbol is only ONE letter.',
        hint: 'There are 14 single-letter elements on the periodic table.',
        answers: [
          a('Yttrium', 'brillion', ['Y'], 'Named after the Swedish village of Ytterby — symbol Y, 1,000m down!'),
          a('Vanadium', 'deep_cut', ['V']),
          a('Boron', 'deep_cut', ['B']),
          a('Tungsten', 'rare', ['W', 'Wolfram']),
          a('Iodine', 'rare', ['I']),
          a('Phosphorus', 'rare', ['P', 'Phosphorous']),
          a('Uranium', 'rare', ['U']),
          a('Fluorine', 'schooler', ['F', 'Flourine']),
          a('Potassium', 'schooler', ['K']),
          a('Sulfur', 'schooler', ['S', 'Sulphur']),
          a('Nitrogen', 'schooler', ['N']),
          a('Hydrogen', 'plankton', ['H']),
          a('Carbon', 'plankton', ['C']),
          a('Oxygen', 'plankton', ['O'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name an Olympic sport that does NOT use a ball.',
        hint: 'Summer or Winter Olympic sports & disciplines with zero balls involved.',
        answers: [
          a('Modern Pentathlon', 'brillion', ['Pentathlon'], 'Fencing, swimming, show jumping, shooting, and running — One in a Brillion!'),
          a('Nordic Combined', 'deep_cut'),
          a('Ski Mountaineering', 'deep_cut', ['Skimo']),
          a('Biathlon', 'deep_cut'),
          a('Skeleton', 'deep_cut'),
          a('Luge', 'deep_cut'),
          a('Canoe Slalom', 'deep_cut', ['Canoeing', 'Kayaking']),
          a('Canoe Sprint', 'deep_cut'),
          a('Artistic Swimming', 'deep_cut', ['Synchronized Swimming']),
          a('Marathon Swimming', 'deep_cut'),
          a('Short Track Speed Skating', 'deep_cut', ['Short Track']),
          a('Curling', 'too_clever', [], 'Stones, not balls — and every trivia player swept straight into this trap!'),
          a('Bobsleigh', 'rare', ['Bobsled']),
          a('Weightlifting', 'rare'),
          a('Equestrian', 'rare', ['Dressage', 'Show Jumping', 'Eventing']),
          a('Sailing', 'rare'),
          a('Taekwondo', 'rare'),
          a('Judo', 'rare'),
          a('Karate', 'rare'),
          a('Wrestling', 'rare', ['Freestyle Wrestling', 'Greco-Roman Wrestling']),
          a('Shooting', 'rare'),
          a('Sport Climbing', 'rare', ['Climbing']),
          a('Triathlon', 'rare'),
          a('Breaking', 'rare', ['Breakdancing']),
          a('Ski Jumping', 'rare'),
          a('Freestyle Skiing', 'rare'),
          a('Cross-Country Skiing', 'rare', ['Cross Country Skiing']),
          a('Trampoline', 'rare'),
          a('Rowing', 'schooler'),
          a('Fencing', 'schooler'),
          a('Archery', 'schooler'),
          a('Boxing', 'schooler'),
          a('Cycling', 'schooler', ['Road Cycling', 'Track Cycling', 'Mountain Biking', 'BMX']),
          a('Skateboarding', 'schooler'),
          a('Surfing', 'schooler'),
          a('Skiing', 'schooler', ['Alpine Skiing']),
          a('Snowboarding', 'schooler'),
          a('Speed Skating', 'schooler'),
          a('Figure Skating', 'schooler'),
          a('Ice Hockey', 'schooler', ['Hockey']),
          a('Diving', 'schooler'),
          a('Swimming', 'plankton'),
          a('Gymnastics', 'plankton', ['Artistic Gymnastics']),
          a('Track and Field', 'plankton', ['Athletics', 'Running'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a traditional pasta shape.',
        hint: 'Italian pasta shapes, from everyday staples to regional cuts.',
        answers: [
          a('Su Filindeu', 'brillion', [], 'Sardinia’s "Threads of God" — the world’s rarest pasta, hand-pulled into 256 gossamer strands by only a handful of women in Nuoro for 300 years.'),
          a('Trofie', 'deep_cut'),
          a('Mafaldine', 'deep_cut', ['Mafalde']),
          a('Radiatori', 'deep_cut'),
          a('Bucatini', 'deep_cut'),
          a('Cavatappi', 'deep_cut'),
          a('Orecchiette', 'rare', ['Orechiette']),
          a('Gemelli', 'rare'),
          a('Pappardelle', 'rare'),
          a('Tagliatelle', 'rare'),
          a('Conchiglie', 'rare', ['Shells']),
          a('Orzo', 'rare'),
          a('Ziti', 'rare'),
          a('Campanelle', 'rare'),
          a('Farfalle', 'schooler', ['Bowtie', 'Bow-tie']),
          a('Fusilli', 'schooler'),
          a('Rigatoni', 'schooler'),
          a('Tortellini', 'schooler'),
          a('Ravioli', 'schooler'),
          a('Linguine', 'schooler'),
          a('Fettuccine', 'schooler'),
          a('Spaghetti', 'plankton'),
          a('Penne', 'plankton'),
          a('Macaroni', 'plankton'),
          a('Lasagna', 'plankton', ['Lasagne'])
        ]
      },
      {
        category: 'Holidays & Festivals',
        prompt: 'Name a festival or holiday celebrated with lights, lanterns, or fire.',
        hint: 'Religious, cultural, or national celebrations centered on light or fire.',
        answers: [
          a('Inti Raymi', 'brillion', [], 'The Incan Festival of the Sun in Cusco — blazing at 1,000 meters!'),
          a('Up Helly Aa', 'deep_cut'),
          a('Loy Krathong', 'deep_cut', ['Loi Krathong', 'Yi Peng']),
          a('St. Lucia Day', 'deep_cut', ['Saint Lucia Day', 'Sankta Lucia']),
          a('Beltane', 'deep_cut'),
          a('Guy Fawkes Night', 'rare', ['Bonfire Night', 'Guy Fawkes Day']),
          a('Las Fallas', 'rare', ['Fallas']),
          a('Lag BaOmer', 'rare', ['Lag Bomer']),
          a('Chaharshanbe Suri', 'rare'),
          a('Tazaungdaing', 'rare'),
          a('Winter Solstice', 'rare', ['Yule']),
          a('Lantern Festival', 'schooler', ['Yuanxiao']),
          a('Kwanzaa', 'schooler'),
          a('Midsummer', 'schooler', ['Midsommar']),
          a("New Year's Eve", 'schooler', ['New Years Eve', 'New Year']),
          a('Fourth of July', 'schooler', ['Independence Day']),
          a('Diwali', 'plankton', ['Deepavali']),
          a('Hanukkah', 'plankton', ['Chanukah', 'Hannukah']),
          a('Christmas', 'plankton')
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name an individual Nobel Peace Prize laureate.',
        hint: 'Individual winners only (no organizations, no athletes or periodic-table figures).',
        answers: [
          a('Klas Pontus Arnoldson', 'brillion', ['Arnoldson'], 'Swedish journalist who won the 1908 Nobel Peace Prize for peacefully helping prevent war between Sweden and Norway in 1905.'),
          a('Wangari Maathai', 'deep_cut', ['Maathai']),
          a('Rigoberta Menchu', 'deep_cut', ['Menchu']),
          a('Fridtjof Nansen', 'deep_cut', ['Nansen']),
          a('Bertha von Suttner', 'deep_cut', ['Suttner']),
          a('Nadia Murad', 'deep_cut', ['Murad']),
          a('Henry Kissinger', 'rare', ['Kissinger']),
          a('Denis Mukwege', 'rare', ['Mukwege']),
          a('Maria Ressa', 'rare', ['Ressa']),
          a('Liu Xiaobo', 'rare'),
          a('Aung San Suu Kyi', 'rare'),
          a('Shirin Ebadi', 'rare'),
          a('Muhammad Yunus', 'rare', ['Yunus']),
          a('Elie Wiesel', 'rare', ['Wiesel']),
          a('Kofi Annan', 'schooler', ['Annan']),
          a('Jimmy Carter', 'schooler', ['Carter']),
          a('Desmond Tutu', 'schooler', ['Tutu']),
          a('Dalai Lama', 'schooler', ['14th Dalai Lama', 'Tenzin Gyatso']),
          a('Al Gore', 'schooler', ['Gore']),
          a('Mother Teresa', 'schooler', ['Teresa']),
          a('Malala Yousafzai', 'plankton', ['Malala']),
          a('Martin Luther King Jr.', 'plankton', ['MLK', 'Martin Luther King']),
          a('Nelson Mandela', 'plankton', ['Mandela']),
          a('Barack Obama', 'plankton', ['Obama'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a feature film (animated or live-action) from any decade.',
        hint: 'Over 10,000 verified feature films qualify!',
        answers: [
          a('The Black Cauldron', 'brillion', ['Black Cauldron'], 'Disney’s dark 1985 fantasy — the studio’s very first PG-rated animated feature and first to use computer-generated imagery.'),
          a('Treasure Planet', 'deep_cut'),
          a('The Great Mouse Detective', 'deep_cut'),
          a('Atlantis: The Lost Empire', 'deep_cut', ['Atlantis']),
          a('The Rescuers', 'deep_cut'),
          a('Soul', 'deep_cut'),
          a('The Emperor’s New Groove', 'rare', ["The Emperor's New Groove", 'Emperors New Groove']),
          a('Ratatouille', 'rare'),
          a('Wall-E', 'rare', ['WALL·E', 'Walle']),
          a('Coco', 'rare'),
          a('Hercules', 'rare'),
          a('Mulan', 'rare'),
          a('Tarzan', 'rare'),
          a('Lilo & Stitch', 'rare', ['Lilo and Stitch']),
          a('Up', 'schooler'),
          a('Inside Out', 'schooler'),
          a('The Incredibles', 'schooler', ['Incredibles']),
          a('Monsters, Inc.', 'schooler', ['Monsters Inc']),
          a('Finding Nemo', 'schooler'),
          a('Aladdin', 'schooler'),
          a('Beauty and the Beast', 'schooler'),
          a('The Little Mermaid', 'schooler'),
          a('Moana', 'schooler'),
          a('Frozen', 'plankton'),
          a('Toy Story', 'plankton'),
          a('The Lion King', 'plankton', ['Lion King'])
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #2 — 2026-12-12
  // =========================================================================
  {
    id: 2,
    date: '2026-12-12',
    title: 'Brillion #2',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name contains the letter "U".',
        hint: 'Over 30 countries around the world contain the letter U.',
        rule: { type: 'contains_letter', value: 'u' },
        answers: [
          a('Nauru', 'brillion', [], 'World’s smallest island republic, packing TWO U’s — One in a Brillion!'),
          a('Burundi', 'deep_cut'),
          a('Palau', 'deep_cut'),
          a('Vanuatu', 'deep_cut'),
          a('Mauritania', 'deep_cut'),
          a('Suriname', 'deep_cut'),
          a('Bhutan', 'rare'),
          a('Burkina Faso', 'rare'),
          a('Mauritius', 'rare'),
          a('Djibouti', 'rare'),
          a('Brunei', 'rare'),
          a('Tuvalu', 'rare'),
          a('Uruguay', 'rare'),
          a('Paraguay', 'rare'),
          a('Ecuador', 'rare'),
          a('Honduras', 'rare'),
          a('Guatemala', 'rare'),
          a('Nicaragua', 'rare'),
          a('Tunisia', 'rare'),
          a('Sudan', 'rare'),
          a('South Sudan', 'rare'),
          a('Cyprus', 'rare'),
          a('Lithuania', 'rare'),
          a('Luxembourg', 'rare'),
          a('Bulgaria', 'schooler'),
          a('Hungary', 'schooler'),
          a('Belgium', 'schooler'),
          a('Austria', 'schooler'),
          a('Peru', 'schooler'),
          a('Cuba', 'schooler'),
          a('Turkey', 'schooler', ['Turkiye']),
          a('Ukraine', 'schooler'),
          a('Saudi Arabia', 'schooler'),
          a('Russia', 'plankton'),
          a('Australia', 'plankton'),
          a('United States', 'plankton', ['USA', 'United States of America']),
          a('United Kingdom', 'plankton', ['UK'])
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name has exactly 7 letters.',
        hint: 'Count carefully — 7 letters total.',
        rule: { type: 'exact_len', value: 7 },
        answers: [
          a('Holmium', 'brillion', ['Ho'], 'Named after Stockholm with the highest magnetic moment of any element — 1,000m!'),
          a('Thulium', 'deep_cut', ['Tm']),
          a('Terbium', 'deep_cut', ['Tb']),
          a('Niobium', 'deep_cut', ['Nb']),
          a('Hassium', 'deep_cut', ['Hs']),
          a('Bismuth', 'rare', ['Bi']),
          a('Rhodium', 'rare', ['Rh']),
          a('Cadmium', 'rare', ['Cd']),
          a('Iridium', 'rare', ['Ir']),
          a('Gallium', 'rare', ['Ga']),
          a('Yttrium', 'rare', ['Y']),
          a('Fermium', 'rare', ['Fm']),
          a('Bohrium', 'rare', ['Bh']),
          a('Bromine', 'schooler', ['Br']),
          a('Krypton', 'schooler', ['Kr']),
          a('Arsenic', 'schooler', ['As']),
          a('Silicon', 'schooler', ['Si']),
          a('Uranium', 'schooler', ['U']),
          a('Mercury', 'plankton', ['Hg']),
          a('Calcium', 'plankton', ['Ca']),
          a('Lithium', 'plankton', ['Li'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a sport played with a racket, paddle, or bat.',
        hint: 'Any recognized racket, paddle, or bat-and-ball sport.',
        answers: [
          a('Pelota', 'brillion', ['Basque Pelota', 'Jai Alai'], 'Fastest ball game on Earth from the Basque Country — balls regularly exceed 180 mph.'),
          a('Padel', 'deep_cut'),
          a('Rounders', 'deep_cut'),
          a('Pesapallo', 'deep_cut', ['Finnish Baseball']),
          a('Real Tennis', 'deep_cut', ['Court Tennis']),
          a('Stoolball', 'deep_cut'),
          a('Frontenis', 'deep_cut'),
          a('Crossminton', 'deep_cut', ['Speedminton']),
          a('Vigoro', 'deep_cut'),
          a('Lapta', 'deep_cut'),
          a('Oina', 'deep_cut'),
          a('Platform Tennis', 'rare'),
          a('Beach Tennis', 'rare'),
          a('Rackets', 'rare'),
          a('Stickball', 'rare'),
          a('Pickleball', 'rare'),
          a('Squash', 'rare'),
          a('Racquetball', 'rare', ['Racketball']),
          a('Hurling', 'rare'),
          a('Wiffle Ball', 'rare', ['Wiffleball']),
          a('T-Ball', 'schooler', ['Teeball']),
          a('Softball', 'schooler'),
          a('Cricket', 'schooler'),
          a('Badminton', 'schooler'),
          a('Table Tennis', 'schooler', ['Ping Pong', 'Ping-Pong']),
          a('Tennis', 'plankton'),
          a('Baseball', 'plankton')
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a type of cheese.',
        hint: 'Cheeses from anywhere in the world.',
        answers: [
          a('Pule', 'brillion', ['Pule Cheese'], 'World’s rarest cheese, made in Serbia’s Zasavica Nature Reserve from Balkan donkey milk — 25 liters of milk per kilogram.'),
          a('Comte', 'deep_cut', ['Comte Cheese']),
          a('Halloumi', 'deep_cut'),
          a('Manchego', 'deep_cut'),
          a('Taleggio', 'deep_cut'),
          a('Roquefort', 'deep_cut'),
          a('Gorgonzola', 'rare'),
          a('Gruyere', 'rare'),
          a('Fontina', 'rare'),
          a('Muenster', 'rare'),
          a('Havarti', 'rare'),
          a('Paneer', 'rare'),
          a('Mascarpone', 'rare'),
          a('Cotija', 'rare'),
          a('Brie', 'schooler'),
          a('Gouda', 'schooler'),
          a('Feta', 'schooler'),
          a('Camembert', 'schooler'),
          a('Ricotta', 'schooler'),
          a('Provolone', 'schooler'),
          a('Swiss', 'schooler', ['Emmental']),
          a('Blue Cheese', 'schooler', ['Stilton']),
          a('Cheddar', 'plankton'),
          a('Mozzarella', 'plankton'),
          a('Parmesan', 'plankton', ['Parmigiano', 'Parmigiano Reggiano']),
          a('American', 'plankton', ['American Cheese'])
        ]
      },
      {
        category: 'Religions & Traditions',
        prompt: 'Name a world religion or major spiritual/philosophical tradition.',
        hint: 'Historical or modern religions and spiritual traditions.',
        answers: [
          a('Zoroastrianism', 'brillion', ['Zoroastrian'], 'One of the world’s oldest monotheistic faiths — ancient fire at 1,000m!'),
          a('Tenrikyo', 'deep_cut'),
          a('Cao Dai', 'deep_cut', ['Caodaism']),
          a('Druze', 'deep_cut'),
          a('Yazidism', 'deep_cut', ['Yazidi']),
          a('Pastafarianism', 'rare', ['Flying Spaghetti Monster']),
          a('Bahai', 'rare', ["Baha'i", 'Bahai Faith']),
          a('Jainism', 'rare', ['Jain']),
          a('Shinto', 'rare', ['Shintoism']),
          a('Taoism', 'rare', ['Daoism']),
          a('Confucianism', 'rare'),
          a('Rastafarianism', 'rare', ['Rastafari']),
          a('Wicca', 'rare'),
          a('Sikhism', 'schooler', ['Sikh']),
          a('Judaism', 'schooler'),
          a('Buddhism', 'schooler'),
          a('Hinduism', 'schooler'),
          a('Islam', 'plankton'),
          a('Christianity', 'plankton')
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a classical music composer.',
        hint: 'Baroque, Classical, Romantic, or 20th-century composers.',
        answers: [
          a('Joseph Bologne', 'brillion', ['Chevalier de Saint-Georges', 'Saint-Georges'], '18th-century Guadeloupe-born violin virtuoso, champion fencer, and symphonist celebrated across pre-revolutionary Paris.'),
          a('Hildegard von Bingen', 'deep_cut', ['Hildegard']),
          a('Erik Satie', 'deep_cut', ['Satie']),
          a('Clara Schumann', 'deep_cut'),
          a('Gustav Holst', 'deep_cut', ['Holst']),
          a('Sergei Prokofiev', 'deep_cut', ['Prokofiev']),
          a('Antonio Salieri', 'rare', ['Salieri']),
          a('Dmitri Shostakovich', 'rare', ['Shostakovich']),
          a('Maurice Ravel', 'rare', ['Ravel']),
          a('Sergei Rachmaninoff', 'rare', ['Rachmaninoff', 'Rachmaninov']),
          a('Gustav Mahler', 'rare', ['Mahler']),
          a('Antonin Dvorak', 'rare', ['Dvorak']),
          a('Claude Debussy', 'rare', ['Debussy']),
          a('George Frideric Handel', 'rare', ['Handel']),
          a('Joseph Haydn', 'rare', ['Haydn']),
          a('Franz Liszt', 'rare', ['Liszt']),
          a('Johannes Brahms', 'schooler', ['Brahms']),
          a('Franz Schubert', 'schooler', ['Schubert']),
          a('Richard Wagner', 'schooler', ['Wagner']),
          a('Antonio Vivaldi', 'schooler', ['Vivaldi']),
          a('Frederic Chopin', 'schooler', ['Chopin']),
          a('Pyotr Ilyich Tchaikovsky', 'schooler', ['Tchaikovsky']),
          a('Wolfgang Amadeus Mozart', 'plankton', ['Mozart']),
          a('Ludwig van Beethoven', 'plankton', ['Beethoven']),
          a('Johann Sebastian Bach', 'plankton', ['Bach'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a movie that won the Academy Award for Best Picture.',
        hint: 'Any Oscar Best Picture winner from 1929 to today.',
        answers: [
          a('Wings', 'brillion', [], 'The very first Best Picture winner (1927) — silent-era gold at 1,000m!'),
          a('All About Eve', 'deep_cut'),
          a('The Apartment', 'deep_cut'),
          a('Spotlight', 'deep_cut'),
          a('Moonlight', 'deep_cut'),
          a('Parasite', 'rare'),
          a('CODA', 'rare'),
          a('Nomadland', 'rare'),
          a('Birdman', 'rare'),
          a('Argo', 'rare'),
          a('The Artist', 'rare'),
          a('Amadeus', 'rare'),
          a('Rocky', 'rare'),
          a('Casablanca', 'schooler'),
          a('The Silence of the Lambs', 'schooler', ['Silence of the Lambs']),
          a('Schindler’s List', 'schooler', ["Schindler's List", 'Schindlers List']),
          a('Gladiator', 'schooler'),
          a('No Country for Old Men', 'schooler'),
          a('Everything Everywhere All at Once', 'schooler'),
          a('Oppenheimer', 'schooler'),
          a('The Lord of the Rings: The Return of the King', 'schooler', ['Return of the King']),
          a('Forrest Gump', 'plankton'),
          a('The Godfather', 'plankton', ['Godfather']),
          a('Titanic', 'plankton')
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #3 — 2026-12-13
  // =========================================================================
  {
    id: 3,
    date: '2026-12-13',
    title: 'Brillion #3',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a US state whose name contains the letter "I".',
        hint: 'There are 30 US states containing the letter I.',
        rule: { type: 'contains_letter', value: 'i' },
        answers: [
          a('New Hampshire', 'brillion', [], 'Granite State hiding its I right near the end — One in a Brillion!'),
          a('West Virginia', 'deep_cut'),
          a('South Carolina', 'deep_cut'),
          a('North Carolina', 'deep_cut'),
          a('Louisiana', 'deep_cut'),
          a('Rhode Island', 'rare'),
          a('Missouri', 'rare'),
          a('Mississippi', 'rare'),
          a('Minnesota', 'rare'),
          a('Wisconsin', 'rare'),
          a('Wyoming', 'rare'),
          a('New Mexico', 'rare'),
          a('Indiana', 'rare'),
          a('Iowa', 'rare'),
          a('Idaho', 'rare'),
          a('Maine', 'rare'),
          a('Connecticut', 'rare'),
          a('Pennsylvania', 'schooler'),
          a('Virginia', 'schooler'),
          a('Michigan', 'schooler'),
          a('Illinois', 'schooler'),
          a('Arizona', 'schooler'),
          a('Georgia', 'schooler'),
          a('Washington', 'schooler'),
          a('Ohio', 'schooler'),
          a('Hawaii', 'schooler'),
          a('Florida', 'plankton'),
          a('California', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose symbol does NOT start with the first letter of its English name.',
        hint: 'There are 11 classic Latin/German-symbol elements on the table.',
        answers: [
          a('Antimony', 'brillion', ['Sb', 'Stibium'], 'Symbol Sb from Latin Stibium — pure alchemical trench treasure!'),
          a('Tin', 'deep_cut', ['Sn', 'Stannum']),
          a('Lead', 'deep_cut', ['Pb', 'Plumbum']),
          a('Tungsten', 'too_clever', ['W', 'Wolfram'], 'W for Wolfram is every chemistry fan’s favorite "clever" shortcut — super crowded!'),
          a('Mercury', 'rare', ['Hg', 'Hydrargyrum']),
          a('Copper', 'rare', ['Cu', 'Cuprum']),
          a('Silver', 'schooler', ['Ag', 'Argentum']),
          a('Potassium', 'schooler', ['K', 'Kalium']),
          a('Sodium', 'schooler', ['Na', 'Natrium']),
          a('Iron', 'plankton', ['Fe', 'Ferrum']),
          a('Gold', 'plankton', ['Au', 'Aurum'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name an NBA team (city or nickname).',
        hint: 'Any of the 30 current NBA franchises.',
        answers: [
          a('Charlotte Hornets', 'brillion', ['Hornets', 'Charlotte'], 'Buzz City flying way under everyone’s radar — One in a Brillion!'),
          a('Washington Wizards', 'deep_cut', ['Wizards']),
          a('Utah Jazz', 'deep_cut', ['Jazz']),
          a('New Orleans Pelicans', 'deep_cut', ['Pelicans']),
          a('Sacramento Kings', 'deep_cut', ['Kings']),
          a('Memphis Grizzlies', 'rare', ['Grizzlies']),
          a('Orlando Magic', 'rare', ['Magic']),
          a('Portland Trail Blazers', 'rare', ['Trail Blazers', 'Blazers']),
          a('Indiana Pacers', 'rare', ['Pacers']),
          a('Atlanta Hawks', 'rare', ['Hawks']),
          a('Detroit Pistons', 'rare', ['Pistons']),
          a('Toronto Raptors', 'rare', ['Raptors']),
          a('Minnesota Timberwolves', 'rare', ['Timberwolves', 'Wolves']),
          a('Oklahoma City Thunder', 'schooler', ['Thunder', 'OKC']),
          a('Cleveland Cavaliers', 'schooler', ['Cavaliers', 'Cavs']),
          a('San Antonio Spurs', 'schooler', ['Spurs']),
          a('Denver Nuggets', 'schooler', ['Nuggets']),
          a('Dallas Mavericks', 'schooler', ['Mavericks', 'Mavs']),
          a('Phoenix Suns', 'schooler', ['Suns']),
          a('Milwaukee Bucks', 'schooler', ['Bucks']),
          a('Houston Rockets', 'schooler', ['Rockets']),
          a('Philadelphia 76ers', 'schooler', ['76ers', 'Sixers']),
          a('Brooklyn Nets', 'schooler', ['Nets']),
          a('LA Clippers', 'schooler', ['Clippers', 'Los Angeles Clippers']),
          a('Miami Heat', 'plankton', ['Heat']),
          a('New York Knicks', 'plankton', ['Knicks']),
          a('Golden State Warriors', 'plankton', ['Warriors']),
          a('Chicago Bulls', 'plankton', ['Bulls']),
          a('Boston Celtics', 'plankton', ['Celtics']),
          a('Los Angeles Lakers', 'plankton', ['Lakers', 'LA Lakers'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a culinary spice or dried herb.',
        hint: 'Common or rare spices and dried herbs found in kitchens worldwide.',
        answers: [
          a('Grains of Paradise', 'brillion', ['Melegueta Pepper'], 'Peppery West African seed from the ginger family prized across medieval Europe as a luxury substitute for black pepper.'),
          a('Sumac', 'deep_cut'),
          a('Fenugreek', 'deep_cut'),
          a('Asafoetida', 'deep_cut', ['Hing']),
          a('Star Anise', 'deep_cut', ['Anise']),
          a('Cardamom', 'deep_cut'),
          a('Saffron', 'rare'),
          a('Caraway', 'rare'),
          a('Marjoram', 'rare'),
          a('Tarragon', 'rare'),
          a('Coriander', 'rare'),
          a('Allspice', 'rare'),
          a('Fennel', 'rare', ['Fennel Seed']),
          a('Cloves', 'rare', ['Clove']),
          a('Turmeric', 'schooler'),
          a('Nutmeg', 'schooler'),
          a('Cumin', 'schooler'),
          a('Paprika', 'schooler'),
          a('Ginger', 'schooler'),
          a('Rosemary', 'schooler'),
          a('Thyme', 'schooler'),
          a('Sage', 'schooler'),
          a('Oregano', 'schooler'),
          a('Cayenne', 'schooler'),
          a('Basil', 'plankton'),
          a('Cinnamon', 'plankton'),
          a('Black Pepper', 'plankton', ['Pepper']),
          a('Garlic Powder', 'plankton', ['Garlic'])
        ]
      },
      {
        category: 'Calendar & Years',
        prompt: 'Name a US federal holiday.',
        hint: 'All 11 official United States federal holidays.',
        answers: [
          a("Washington's Birthday", 'brillion', ['Washingtons Birthday', 'Presidents Day', "Presidents' Day"], 'Officially still titled Washington’s Birthday in federal law — 1,000m!'),
          a('Juneteenth', 'deep_cut', ['Juneteenth National Independence Day']),
          a('Columbus Day', 'deep_cut', ['Indigenous Peoples Day', "Indigenous Peoples' Day"]),
          a('Veterans Day', 'rare', ['Armistice Day']),
          a('Martin Luther King Jr. Day', 'rare', ['MLK Day', 'Martin Luther King Day']),
          a('Labor Day', 'schooler'),
          a('Memorial Day', 'schooler'),
          a("New Year's Day", 'schooler', ['New Years Day']),
          a('Independence Day', 'plankton', ['Fourth of July', 'July 4', '4th of July']),
          a('Thanksgiving', 'plankton', ['Thanksgiving Day']),
          a('Christmas Day', 'plankton', ['Christmas'])
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous film director.',
        hint: 'Iconic filmmakers from any era or country.',
        answers: [
          a('Alice Guy-Blache', 'brillion', ['Alice Guy', 'Guy-Blache'], 'Directed "The Cabbage Fairy" in 1896 — widely recognized as the world’s first female film director and a pioneer of narrative cinema.'),
          a('Agnes Varda', 'deep_cut', ['Varda']),
          a('Wong Kar-wai', 'deep_cut', ['Wong Kar Wai']),
          a('Ingmar Bergman', 'deep_cut', ['Bergman']),
          a('Andrei Tarkovsky', 'deep_cut', ['Tarkovsky']),
          a('Bong Joon-ho', 'deep_cut', ['Bong Joon Ho']),
          a('Akira Kurosawa', 'rare', ['Kurosawa']),
          a('Federico Fellini', 'rare', ['Fellini']),
          a('Denis Villeneuve', 'rare', ['Villeneuve']),
          a('Sofia Coppola', 'rare'),
          a('David Lynch', 'rare', ['Lynch']),
          a('Hayao Miyazaki', 'rare', ['Miyazaki']),
          a('Greta Gerwig', 'rare', ['Gerwig']),
          a('Jordan Peele', 'rare', ['Peele']),
          a('Wes Anderson', 'schooler'),
          a('Stanley Kubrick', 'schooler', ['Kubrick']),
          a('Alfred Hitchcock', 'schooler', ['Hitchcock']),
          a('Ridley Scott', 'schooler'),
          a('Francis Ford Coppola', 'schooler', ['Coppola']),
          a('Tim Burton', 'schooler', ['Burton']),
          a('James Cameron', 'schooler', ['Cameron']),
          a('Quentin Tarantino', 'plankton', ['Tarantino']),
          a('Martin Scorsese', 'plankton', ['Scorsese']),
          a('Christopher Nolan', 'plankton', ['Nolan']),
          a('Steven Spielberg', 'plankton', ['Spielberg'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a live-action TV sitcom.',
        hint: 'Classic or modern television situation comedies.',
        answers: [
          a('Fawlty Towers', 'brillion', [], 'Only 12 episodes of British comedic perfection — 1,000m!'),
          a('Peep Show', 'deep_cut'),
          a('30 Rock', 'deep_cut'),
          a('Frasier', 'deep_cut'),
          a('Derry Girls', 'deep_cut'),
          a('Arrested Development', 'rare'),
          a('Community', 'rare'),
          a('Abbott Elementary', 'rare'),
          a('Schitt’s Creek', 'rare', ["Schitt's Creek", 'Schitts Creek']),
          a('Ted Lasso', 'rare'),
          a('The Good Place', 'rare'),
          a('It’s Always Sunny in Philadelphia', 'rare', ['Always Sunny']),
          a('Cheers', 'rare'),
          a('Parks and Recreation', 'schooler', ['Parks and Rec']),
          a('Brooklyn Nine-Nine', 'schooler', ['Brooklyn 99']),
          a('Modern Family', 'schooler'),
          a('How I Met Your Mother', 'schooler', ['HIMYM']),
          a('New Girl', 'schooler'),
          a('The Fresh Prince of Bel-Air', 'schooler', ['Fresh Prince']),
          a('I Love Lucy', 'schooler'),
          a('The Big Bang Theory', 'schooler', ['Big Bang Theory']),
          a('Seinfeld', 'plankton'),
          a('The Office', 'plankton'),
          a('Friends', 'plankton')
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #4 — 2026-12-14
  // =========================================================================
  {
    id: 4,
    date: '2026-12-14',
    title: 'Brillion #4',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name starts with the letter "S".',
        hint: '26 sovereign nations start with S.',
        rule: { type: 'starts_with', value: 's' },
        answers: [
          a('Sao Tome and Principe', 'brillion', ['Sao Tome'], 'Twin volcanic islands off Central Africa — undisputed One in a Brillion!'),
          a('Suriname', 'deep_cut'),
          a('Solomon Islands', 'deep_cut'),
          a('Saint Vincent and the Grenadines', 'deep_cut', ['St Vincent', 'Saint Vincent']),
          a('Saint Kitts and Nevis', 'deep_cut', ['St Kitts', 'Saint Kitts']),
          a('San Marino', 'rare'),
          a('Saint Lucia', 'rare', ['St Lucia']),
          a('Seychelles', 'rare'),
          a('Sierra Leone', 'rare'),
          a('Samoa', 'rare'),
          a('Senegal', 'rare'),
          a('Slovakia', 'rare'),
          a('Slovenia', 'rare'),
          a('South Sudan', 'rare'),
          a('Somalia', 'rare'),
          a('Sudan', 'rare'),
          a('Sri Lanka', 'rare'),
          a('Serbia', 'rare'),
          a('Syria', 'schooler'),
          a('Singapore', 'schooler'),
          a('Saudi Arabia', 'schooler'),
          a('South Africa', 'schooler'),
          a('South Korea', 'schooler'),
          a('Switzerland', 'plankton'),
          a('Sweden', 'plankton'),
          a('Spain', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name does NOT end in "-ium".',
        hint: 'Think gases, metals like Iron/Gold, halogens, and nonmetals.',
        rule: { type: 'not_ends_with', value: 'ium' },
        answers: [
          a('Astatine', 'brillion', ['At'], 'Rarest naturally occurring element in Earth’s crust — 1,000m deep!'),
          a('Oganesson', 'deep_cut', ['Og']),
          a('Tennessine', 'deep_cut', ['Ts']),
          a('Antimony', 'deep_cut', ['Sb']),
          a('Manganese', 'deep_cut', ['Mn']),
          a('Tungsten', 'rare', ['W']),
          a('Bismuth', 'rare', ['Bi']),
          a('Radon', 'rare', ['Rn']),
          a('Xenon', 'rare', ['Xe']),
          a('Krypton', 'rare', ['Kr']),
          a('Arsenic', 'rare', ['As']),
          a('Bromine', 'rare', ['Br']),
          a('Cobalt', 'rare', ['Co']),
          a('Platinum', 'rare', ['Pt']),
          a('Phosphorus', 'schooler', ['P']),
          a('Sulfur', 'schooler', ['S', 'Sulphur']),
          a('Chlorine', 'schooler', ['Cl']),
          a('Fluorine', 'schooler', ['F']),
          a('Argon', 'schooler', ['Ar']),
          a('Boron', 'schooler', ['B']),
          a('Nickel', 'schooler', ['Ni']),
          a('Zinc', 'schooler', ['Zn']),
          a('Tin', 'schooler', ['Sn']),
          a('Lead', 'schooler', ['Pb']),
          a('Mercury', 'schooler', ['Hg']),
          a('Copper', 'schooler', ['Cu']),
          a('Silver', 'schooler', ['Ag']),
          a('Neon', 'schooler', ['Ne']),
          a('Iron', 'plankton', ['Fe']),
          a('Gold', 'plankton', ['Au']),
          a('Carbon', 'plankton', ['C']),
          a('Oxygen', 'plankton', ['O']),
          a('Hydrogen', 'plankton', ['H']),
          a('Nitrogen', 'plankton', ['N'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a Winter Olympics sport or discipline.',
        hint: 'Events held on snow or ice at the Winter Games.',
        answers: [
          a('Nordic Combined', 'brillion', [], 'Included in every Winter Games since 1924, pairing ski jumping with cross-country racing.'),
          a('Skeleton', 'deep_cut'),
          a('Ski Mountaineering', 'deep_cut', ['Skimo']),
          a('Short Track Speed Skating', 'deep_cut', ['Short Track']),
          a('Biathlon', 'deep_cut'),
          a('Aerials', 'deep_cut'),
          a('Ski Cross', 'deep_cut'),
          a('Snowboard Cross', 'deep_cut'),
          a('Curling', 'rare'),
          a('Luge', 'rare'),
          a('Bobsleigh', 'rare', ['Bobsled']),
          a('Freestyle Skiing', 'rare'),
          a('Moguls', 'rare'),
          a('Ski Jumping', 'rare'),
          a('Cross-Country Skiing', 'rare', ['Cross Country Skiing']),
          a('Super-G', 'rare'),
          a('Giant Slalom', 'rare'),
          a('Slopestyle', 'rare'),
          a('Big Air', 'rare'),
          a('Ice Dance', 'rare'),
          a('Pairs Skating', 'rare'),
          a('Halfpipe', 'schooler'),
          a('Downhill Skiing', 'schooler', ['Downhill', 'Slalom']),
          a('Speed Skating', 'schooler'),
          a('Alpine Skiing', 'schooler', ['Skiing']),
          a('Snowboarding', 'schooler', ['Snowboard']),
          a('Ice Hockey', 'plankton', ['Hockey']),
          a('Figure Skating', 'plankton', ['Ice Skating'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a type of bread from anywhere in the world.',
        hint: 'Flatbreads, loaves, rolls, and traditional regional breads.',
        answers: [
          a('Piki', 'brillion', ['Piki Bread'], 'Paper-thin Hopi blue-corn bread hand-spread onto a seasoned stone slab heated over an open fire in the American Southwest for centuries.'),
          a('Injera', 'deep_cut'),
          a('Lavash', 'deep_cut'),
          a('Arepa', 'deep_cut', ['Arepas']),
          a('Challah', 'deep_cut'),
          a('Panettone', 'deep_cut'),
          a('Focaccia', 'rare'),
          a('Ciabatta', 'rare'),
          a('Paratha', 'rare'),
          a('Roti', 'rare', ['Chapati']),
          a('Pumpernickel', 'rare'),
          a('Brioche', 'rare'),
          a('Matzo', 'rare', ['Matzah']),
          a('Cornbread', 'schooler'),
          a('Pita', 'schooler', ['Pita Bread']),
          a('Naan', 'schooler'),
          a('Rye', 'schooler', ['Rye Bread']),
          a('Tortilla', 'schooler'),
          a('Bagel', 'schooler'),
          a('Baguette', 'plankton'),
          a('Sourdough', 'plankton'),
          a('White Bread', 'plankton', ['Whole Wheat', 'Wheat Bread'])
        ]
      },
      {
        category: 'Holidays & Festivals',
        prompt: 'Name a national holiday, cultural festival, or annual observance celebrated anywhere in the world.',
        hint: 'Hundreds of global holidays, festivals, and national days qualify.',
        answers: [
          a('Walpurgis Night', 'brillion', ['Valborg'], 'Celebrated across Central and Northern Europe on April 30 with bonfires to ward off witches since the 9th century.'),
          a('Up Helly Aa', 'deep_cut'),
          a('Inti Raymi', 'deep_cut'),
          a('Songkran', 'deep_cut'),
          a('Nowruz', 'deep_cut'),
          a('Leap Day', 'too_clever', ['February 29'], 'Only arrives once every four years — and every calendar nerd jumped straight into this loophole!'),
          a('Bastille Day', 'rare'),
          a('Anzac Day', 'rare'),
          a('Boxing Day', 'rare'),
          a('Chuseok', 'rare'),
          a('Obon', 'rare'),
          a('Holi', 'schooler'),
          a('Diwali', 'schooler'),
          a('Hanukkah', 'schooler'),
          a('Passover', 'schooler'),
          a('Cinco de Mayo', 'schooler'),
          a('Easter', 'schooler'),
          a('Halloween', 'plankton'),
          a('Thanksgiving', 'plankton'),
          a('Christmas', 'plankton')
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a Renaissance artist, architect, or polymath.',
        hint: 'Masters of the Italian or Northern Renaissance.',
        answers: [
          a('Artemisia Gentileschi', 'brillion', ['Gentileschi'], 'Trailblazing Baroque/late-Renaissance master of chiaroscuro — 1,000m!'),
          a('Filippo Brunelleschi', 'deep_cut', ['Brunelleschi']),
          a('Jan van Eyck', 'deep_cut', ['Van Eyck']),
          a('Albrecht Durer', 'deep_cut', ['Durer']),
          a('Hieronymus Bosch', 'deep_cut', ['Bosch']),
          a('Donatello', 'rare'),
          a('Titian', 'rare'),
          a('Sandro Botticelli', 'rare', ['Botticelli']),
          a('Pieter Bruegel', 'rare', ['Bruegel']),
          a('Caravaggio', 'rare'),
          a('Tintoretto', 'rare'),
          a('Giotto', 'rare'),
          a('Raphael', 'schooler', ['Raffaello']),
          a('Michelangelo', 'plankton'),
          a('Leonardo da Vinci', 'plankton', ['Da Vinci', 'Leonardo'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a famous science-fiction movie.',
        hint: 'Iconic sci-fi films from any decade.',
        answers: [
          a('Gattaca', 'brillion', [], 'Sleek 1997 genetic-destiny masterpiece — pure 1,000m sci-fi!'),
          a('Solaris', 'deep_cut'),
          a('Metropolis', 'deep_cut'),
          a('Children of Men', 'deep_cut'),
          a('Ex Machina', 'deep_cut'),
          a('Blade Runner', 'rare', ['Blade Runner 2049']),
          a('Arrival', 'rare'),
          a('District 9', 'rare'),
          a('Akira', 'rare'),
          a('2001: A Space Odyssey', 'rare', ['2001']),
          a('The Fifth Element', 'rare', ['Fifth Element']),
          a('Eternal Sunshine of the Spotless Mind', 'rare'),
          a('Minority Report', 'rare'),
          a('Dune', 'schooler'),
          a('Alien', 'schooler', ['Aliens']),
          a('The Terminator', 'schooler', ['Terminator', 'Terminator 2']),
          a('Back to the Future', 'schooler'),
          a('E.T.', 'schooler', ['ET', 'E.T. the Extra-Terrestrial']),
          a('Jurassic Park', 'schooler'),
          a('Inception', 'schooler'),
          a('Avatar', 'schooler'),
          a('The Matrix', 'plankton', ['Matrix']),
          a('Interstellar', 'plankton'),
          a('Star Wars', 'plankton')
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #5 — 2026-12-15
  // =========================================================================
  {
    id: 5,
    date: '2026-12-15',
    title: 'Brillion #5',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name has exactly 7 letters.',
        hint: 'Single-word sovereign country names with 7 letters.',
        rule: { type: 'exact_len', value: 7 },
        answers: [
          a('Comoros', 'brillion', [], 'Volcanic archipelago in the Mozambique Channel — 7 letters, 1,000 meters!'),
          a('Lesotho', 'deep_cut'),
          a('Eritrea', 'deep_cut'),
          a('Vanuatu', 'deep_cut'),
          a('Grenada', 'deep_cut'),
          a('Andorra', 'rare'),
          a('Moldova', 'rare'),
          a('Namibia', 'rare'),
          a('Belarus', 'rare'),
          a('Bahrain', 'rare'),
          a('Armenia', 'rare'),
          a('Estonia', 'rare'),
          a('Liberia', 'rare'),
          a('Myanmar', 'rare'),
          a('Senegal', 'rare'),
          a('Somalia', 'rare'),
          a('Tunisia', 'rare'),
          a('Uruguay', 'rare'),
          a('Albania', 'rare'),
          a('Algeria', 'rare'),
          a('Bolivia', 'rare'),
          a('Bahamas', 'schooler'),
          a('Croatia', 'schooler'),
          a('Ecuador', 'schooler'),
          a('Georgia', 'schooler'),
          a('Hungary', 'schooler'),
          a('Iceland', 'schooler'),
          a('Lebanon', 'schooler'),
          a('Morocco', 'schooler'),
          a('Nigeria', 'schooler'),
          a('Romania', 'schooler'),
          a('Ukraine', 'schooler'),
          a('Austria', 'schooler'),
          a('Belgium', 'schooler'),
          a('Denmark', 'schooler'),
          a('Finland', 'schooler'),
          a('Jamaica', 'schooler'),
          a('Ireland', 'plankton'),
          a('Vietnam', 'plankton'),
          a('Germany', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name starts with the letter "C".',
        hint: '12 elements on the periodic table start with C.',
        rule: { type: 'starts_with', value: 'c' },
        answers: [
          a('Cerium', 'brillion', ['Ce'], 'Most abundant rare-earth metal, named after dwarf planet Ceres — 1,000m!'),
          a('Copernicium', 'deep_cut', ['Cn']),
          a('Curium', 'deep_cut', ['Cm']),
          a('Californium', 'rare', ['Cf']),
          a('Cesium', 'rare', ['Cs', 'Caesium']),
          a('Cadmium', 'rare', ['Cd']),
          a('Chromium', 'rare', ['Cr']),
          a('Cobalt', 'schooler', ['Co']),
          a('Chlorine', 'schooler', ['Cl']),
          a('Calcium', 'schooler', ['Ca']),
          a('Copper', 'plankton', ['Cu']),
          a('Carbon', 'plankton', ['C'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a country that has won the FIFA Men’s World Cup OR hosted it.',
        hint: 'Past FIFA Men’s World Cup champions or host nations.',
        answers: [
          a('Switzerland', 'brillion', [], 'Hosted the record-scoring 1954 tournament — alpine gold at 1,000m!'),
          a('Chile', 'deep_cut'),
          a('Sweden', 'deep_cut'),
          a('South Africa', 'deep_cut'),
          a('South Korea', 'deep_cut', ['Korea']),
          a('Uruguay', 'rare'),
          a('Qatar', 'rare'),
          a('Japan', 'rare'),
          a('Russia', 'rare'),
          a('Mexico', 'rare'),
          a('United States', 'schooler', ['USA']),
          a('Spain', 'schooler'),
          a('England', 'schooler'),
          a('Italy', 'schooler'),
          a('France', 'schooler'),
          a('Germany', 'schooler', ['West Germany']),
          a('Argentina', 'plankton'),
          a('Brazil', 'plankton')
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a fruit that has a single hard pit (stone fruit / drupe).',
        hint: 'Fruits with one central stone or pit inside.',
        answers: [
          a('Loquat', 'brillion', [], 'Sweet golden-orange Asian stone fruit — pure One in a Brillion!'),
          a('Damson', 'deep_cut', ['Damson Plum']),
          a('Mirabelle', 'deep_cut'),
          a('Jujube', 'deep_cut'),
          a('Longan', 'deep_cut'),
          a('Avocado', 'too_clever', [], 'Botanically a single-seeded berry/pit fruit — every smart-aleck typed Avocado!'),
          a('Olive', 'rare'),
          a('Date', 'rare', ['Dates']),
          a('Lychee', 'rare'),
          a('Rambutan', 'rare'),
          a('Coconut', 'rare'),
          a('Pluot', 'rare'),
          a('Apricot', 'schooler'),
          a('Nectarine', 'schooler'),
          a('Mango', 'schooler'),
          a('Plum', 'schooler'),
          a('Cherry', 'plankton'),
          a('Peach', 'plankton')
        ]
      },
      {
        category: 'Holidays & Festivals',
        prompt: 'Name a spring, harvest, or New Year celebration from any culture.',
        hint: 'Lunar New Year, harvest festivals, spring equinoxes, and more.',
        answers: [
          a('Pongal', 'brillion', [], 'Four-day Tamil harvest thanksgiving in South India — 1,000m!'),
          a('Chuseok', 'deep_cut'),
          a('Nowruz', 'deep_cut', ['Norooz']),
          a('Songkran', 'deep_cut'),
          a('Sukkot', 'deep_cut'),
          a('Oktoberfest', 'rare'),
          a('Mid-Autumn Festival', 'rare', ['Moon Festival', 'Mooncake Festival']),
          a('Vesak', 'rare'),
          a('Tet', 'rare', ['Tet Nguyen Dan']),
          a('Rosh Hashanah', 'rare'),
          a('Holi', 'schooler'),
          a('Passover', 'schooler', ['Pesach']),
          a('Easter', 'schooler'),
          a('Chinese New Year', 'schooler', ['Lunar New Year']),
          a('Thanksgiving', 'plankton'),
          a("New Year's Day", 'plankton', ['New Year', 'New Years'])
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous novelist or author of classic literature.',
        hint: 'Writers from any country or century.',
        answers: [
          a('Aphra Behn', 'brillion', ['Behn'], '17th-century English playwright, novelist, and former royal spy — one of the very first women to earn a living purely by writing.'),
          a('Murasaki Shikibu', 'deep_cut', ['Lady Murasaki']),
          a('Jorge Luis Borges', 'deep_cut', ['Borges']),
          a('Toni Morrison', 'deep_cut', ['Morrison']),
          a('Gabriel Garcia Marquez', 'deep_cut', ['Marquez']),
          a('Virginia Woolf', 'deep_cut', ['Woolf']),
          a('Franz Kafka', 'rare', ['Kafka']),
          a('Fyodor Dostoevsky', 'rare', ['Dostoevsky']),
          a('Leo Tolstoy', 'rare', ['Tolstoy']),
          a('Mary Shelley', 'rare', ['Shelley']),
          a('Victor Hugo', 'rare', ['Hugo']),
          a('Herman Melville', 'rare', ['Melville']),
          a('Emily Bronte', 'rare', ['Charlotte Bronte', 'Bronte']),
          a('George Orwell', 'schooler', ['Orwell']),
          a('Ernest Hemingway', 'schooler', ['Hemingway']),
          a('F. Scott Fitzgerald', 'schooler', ['Fitzgerald']),
          a('Mark Twain', 'schooler', ['Twain']),
          a('Agatha Christie', 'schooler', ['Christie']),
          a('J.R.R. Tolkien', 'schooler', ['Tolkien']),
          a('Jane Austen', 'plankton', ['Austen']),
          a('Charles Dickens', 'plankton', ['Dickens']),
          a('William Shakespeare', 'plankton', ['Shakespeare'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a Marvel or DC superhero.',
        hint: 'Comic-book or movie superheroes from Marvel or DC.',
        answers: [
          a('Zatanna', 'brillion', [], 'Backward-speaking DC magician — casting a 1,000m spell!'),
          a('Moon Knight', 'deep_cut'),
          a('Booster Gold', 'deep_cut'),
          a('Squirrel Girl', 'deep_cut'),
          a('Silver Surfer', 'deep_cut'),
          a('Deadpool', 'rare'),
          a('Nightwing', 'rare'),
          a('Martian Manhunter', 'rare'),
          a('Daredevil', 'rare'),
          a('Shazam', 'rare'),
          a('Hawkeye', 'rare'),
          a('Scarlet Witch', 'rare', ['Wanda Maximoff']),
          a('Vision', 'rare'),
          a('Green Lantern', 'schooler'),
          a('Aquaman', 'schooler'),
          a('The Flash', 'schooler', ['Flash']),
          a('Doctor Strange', 'schooler', ['Dr Strange']),
          a('Black Panther', 'schooler'),
          a('Black Widow', 'schooler'),
          a('Wolverine', 'schooler'),
          a('Hulk', 'schooler', ['The Hulk']),
          a('Thor', 'schooler'),
          a('Captain America', 'schooler'),
          a('Wonder Woman', 'schooler'),
          a('Iron Man', 'plankton'),
          a('Superman', 'plankton'),
          a('Batman', 'plankton'),
          a('Spider-Man', 'plankton', ['Spiderman', 'Spider Man'])
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #6 — 2026-12-16
  // =========================================================================
  {
    id: 6,
    date: '2026-12-16',
    title: 'Brillion #6',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name ends with the letter "A".',
        hint: 'Over 60 countries around the world end with the letter A.',
        rule: { type: 'ends_with', value: 'a' },
        answers: [
          a('Dominica', 'brillion', [], 'The Nature Isle of the Caribbean — not the Dominican Republic! 1,000m!'),
          a('Eritrea', 'deep_cut'),
          a('Mauritania', 'deep_cut'),
          a('Micronesia', 'deep_cut'),
          a('Botswana', 'deep_cut'),
          a('Andorra', 'rare'),
          a('Moldova', 'rare'),
          a('Namibia', 'rare'),
          a('Gambia', 'rare', ['The Gambia']),
          a('Guyana', 'rare'),
          a('Grenada', 'rare'),
          a('Samoa', 'rare'),
          a('Tonga', 'rare'),
          a('Rwanda', 'rare'),
          a('Zambia', 'rare'),
          a('Angola', 'rare'),
          a('Armenia', 'rare'),
          a('Estonia', 'rare'),
          a('Latvia', 'rare'),
          a('Lithuania', 'rare'),
          a('Slovakia', 'rare'),
          a('Slovenia', 'rare'),
          a('Tanzania', 'rare'),
          a('Uganda', 'rare'),
          a('Tunisia', 'rare'),
          a('Bolivia', 'schooler'),
          a('Colombia', 'schooler'),
          a('Croatia', 'schooler'),
          a('Cuba', 'schooler'),
          a('Ethiopia', 'schooler'),
          a('Jamaica', 'schooler'),
          a('Kenya', 'schooler'),
          a('Nigeria', 'schooler'),
          a('Romania', 'schooler'),
          a('Venezuela', 'schooler'),
          a('Argentina', 'plankton'),
          a('Australia', 'plankton'),
          a('Russia', 'plankton'),
          a('India', 'plankton'),
          a('China', 'plankton'),
          a('Canada', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name contains the letter "B".',
        hint: 'Can start with B or hide a B in the middle!',
        rule: { type: 'contains_letter', value: 'b' },
        answers: [
          a('Ytterbium', 'brillion', ['Yb'], 'Hidden B inside one of Ytterby’s four namesake elements — 1,000m!'),
          a('Seaborgium', 'deep_cut', ['Sg']),
          a('Dubnium', 'deep_cut', ['Db']),
          a('Terbium', 'deep_cut', ['Tb']),
          a('Molybdenum', 'deep_cut', ['Mo']),
          a('Bismuth', 'rare', ['Bi']),
          a('Niobium', 'rare', ['Nb']),
          a('Rubidium', 'rare', ['Rb']),
          a('Bohrium', 'rare', ['Bh']),
          a('Berkelium', 'rare', ['Bk']),
          a('Nobelium', 'rare', ['No']),
          a('Barium', 'schooler', ['Ba']),
          a('Beryllium', 'schooler', ['Be']),
          a('Bromine', 'schooler', ['Br']),
          a('Cobalt', 'schooler', ['Co']),
          a('Boron', 'plankton', ['B']),
          a('Carbon', 'plankton', ['C'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a combat sport or martial art.',
        hint: 'Striking, grappling, or weapons-based combat disciplines.',
        answers: [
          a('Sambo', 'brillion', [], 'Soviet-born jacketed grappling & striking art — pure One in a Brillion!'),
          a('Savate', 'deep_cut'),
          a('Capoeira', 'deep_cut'),
          a('Pankration', 'deep_cut'),
          a('Kendo', 'deep_cut'),
          a('Krav Maga', 'rare'),
          a('Aikido', 'rare'),
          a('Sumo', 'rare', ['Sumo Wrestling']),
          a('Wing Chun', 'rare'),
          a('Hapkido', 'rare'),
          a('Greco-Roman Wrestling', 'rare'),
          a('Muay Thai', 'schooler'),
          a('Brazilian Jiu-Jitsu', 'schooler', ['BJJ', 'Jiu-Jitsu', 'Jiu Jitsu']),
          a('Judo', 'schooler'),
          a('Taekwondo', 'schooler'),
          a('Kickboxing', 'schooler'),
          a('Kung Fu', 'schooler', ['Wushu']),
          a('Fencing', 'schooler'),
          a('MMA', 'plankton', ['Mixed Martial Arts']),
          a('Wrestling', 'plankton'),
          a('Karate', 'plankton'),
          a('Boxing', 'plankton')
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a classic cocktail or mocktail.',
        hint: 'Well-known mixed drinks (alcoholic or non-alcoholic).',
        answers: [
          a('Corpse Reviver No. 2', 'brillion', ['Corpse Reviver'], 'Featured in the 1930 Savoy Cocktail Book — gin, Cointreau, Lillet Blanc, lemon, and an absinthe rinse created as a morning-after cure.'),
          a('Vesper', 'deep_cut', ['Vesper Martini']),
          a('Aviation', 'deep_cut'),
          a('Sazerac', 'deep_cut'),
          a('Last Word', 'deep_cut', ['The Last Word']),
          a('Sidecar', 'deep_cut'),
          a('Negroni', 'rare'),
          a('Paloma', 'rare'),
          a('Caipirinha', 'rare'),
          a('Mai Tai', 'rare'),
          a('Dark and Stormy', 'rare', ["Dark 'n' Stormy"]),
          a('Gimlet', 'rare'),
          a('French 75', 'rare'),
          a('Shirley Temple', 'schooler'),
          a('Arnold Palmer', 'schooler'),
          a('Aperol Spritz', 'schooler', ['Spritz']),
          a('Espresso Martini', 'schooler'),
          a('Moscow Mule', 'schooler'),
          a('Manhattan', 'schooler'),
          a('Cosmopolitan', 'schooler', ['Cosmo']),
          a('Daiquiri', 'schooler'),
          a('Whiskey Sour', 'schooler'),
          a('Bloody Mary', 'schooler'),
          a('Pina Colada', 'schooler'),
          a('Old Fashioned', 'plankton'),
          a('Mojito', 'plankton'),
          a('Martini', 'plankton'),
          a('Margarita', 'plankton')
        ]
      },
      {
        category: 'Culture & Landmarks',
        prompt: 'Name a famous museum anywhere in the world.',
        hint: 'Art, science, history, or natural history museums worldwide.',
        wikiBank: 'museums',
        answers: [
          a('Kroller-Muller Museum', 'brillion', ['Kröller-Müller Museum'], 'Hidden inside a Dutch national park, it holds the second-largest Van Gogh collection on Earth.'),
          a('Pergamon Museum', 'deep_cut'),
          a('Rijksmuseum', 'deep_cut'),
          a('Uffizi Gallery', 'deep_cut'),
          a('Museo del Prado', 'rare'),
          a('Hermitage Museum', 'rare'),
          a('Guggenheim Museum', 'rare'),
          a('Tate Modern', 'rare'),
          a('Smithsonian', 'schooler'),
          a('British Museum', 'schooler'),
          a('Metropolitan Museum of Art', 'schooler', ['The Met']),
          a('Louvre', 'plankton', ['The Louvre']),
          a('MoMA', 'plankton', ['Museum of Modern Art'])
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous ancient philosopher.',
        hint: 'Thinkers from Ancient Greece, Rome, China, India, or Persia.',
        answers: [
          a('Hypatia', 'brillion', ['Hypatia of Alexandria'], 'Brilliant Alexandrian philosopher and mathematician — 1,000m!'),
          a('Nagarjuna', 'deep_cut'),
          a('Zeno', 'deep_cut', ['Zeno of Citium', 'Zeno of Elea']),
          a('Epictetus', 'deep_cut'),
          a('Zhuangzi', 'deep_cut', ['Chuang Tzu']),
          a('Diogenes', 'rare', ['Diogenes of Sinope']),
          a('Epicurus', 'rare'),
          a('Heraclitus', 'rare'),
          a('Thales', 'rare'),
          a('Mencius', 'rare'),
          a('Seneca', 'rare'),
          a('Laozi', 'rare', ['Lao Tzu']),
          a('Marcus Aurelius', 'schooler'),
          a('Pythagoras', 'schooler'),
          a('Confucius', 'schooler'),
          a('Aristotle', 'plankton'),
          a('Plato', 'plankton'),
          a('Socrates', 'plankton')
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name an iconic video game franchise.',
        hint: 'Console, PC, or arcade video game series.',
        answers: [
          a('Chrono Trigger', 'brillion', [], 'Time-traveling 1995 JRPG masterpiece — pure 1,000m gold!'),
          a('Hollow Knight', 'deep_cut'),
          a('Persona', 'deep_cut'),
          a('Bioshock', 'deep_cut'),
          a('Metroid', 'deep_cut'),
          a('Portal', 'rare', ['Portal 2']),
          a('Mass Effect', 'rare'),
          a('Metal Gear Solid', 'rare', ['Metal Gear']),
          a('Dark Souls', 'rare', ['Elden Ring']),
          a('Resident Evil', 'rare'),
          a('Fallout', 'rare'),
          a('Sonic the Hedgehog', 'rare', ['Sonic']),
          a('Animal Crossing', 'rare'),
          a('The Sims', 'schooler', ['Sims']),
          a('Halo', 'schooler'),
          a('Final Fantasy', 'schooler'),
          a('The Legend of Zelda', 'schooler', ['Zelda']),
          a('Grand Theft Auto', 'schooler', ['GTA']),
          a('Call of Duty', 'schooler', ['COD']),
          a('Pokemon', 'schooler', ['Pokémon']),
          a('Tetris', 'schooler'),
          a('Fortnite', 'plankton'),
          a('Minecraft', 'plankton'),
          a('Super Mario', 'plankton', ['Mario', 'Super Mario Bros'])
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #7 — 2026-12-17
  // =========================================================================
  {
    id: 7,
    date: '2026-12-17',
    title: 'Brillion #7',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a world capital city whose English name has 6 or fewer letters.',
        hint: 'Over 35 national capitals have 6 or fewer letters.',
        rule: { type: 'max_len', value: 6 },
        answers: [
          a('Apia', 'brillion', [], 'Capital of Samoa — four letters, South Pacific jewel, One in a Brillion!'),
          a('Suva', 'deep_cut'),
          a('Lome', 'deep_cut'),
          a('Male', 'deep_cut'),
          a('Juba', 'deep_cut'),
          a('Vaduz', 'rare'),
          a('Baku', 'rare'),
          a('Bern', 'rare'),
          a('Doha', 'rare'),
          a('Riga', 'rare'),
          a('Rabat', 'rare'),
          a('Quito', 'rare'),
          a('Tunis', 'rare'),
          a('Minsk', 'rare'),
          a('Abuja', 'rare'),
          a('Accra', 'rare'),
          a('Amman', 'rare'),
          a('Dakar', 'rare'),
          a('Dhaka', 'rare'),
          a('Kabul', 'rare'),
          a('Muscat', 'rare'),
          a('Sofia', 'rare'),
          a('Kyiv', 'schooler', ['Kiev']),
          a('Oslo', 'schooler'),
          a('Lima', 'schooler'),
          a('Hanoi', 'schooler'),
          a('Prague', 'schooler'),
          a('Lisbon', 'schooler'),
          a('Vienna', 'schooler'),
          a('Warsaw', 'schooler'),
          a('Ottawa', 'schooler'),
          a('Manila', 'schooler'),
          a('Taipei', 'schooler'),
          a('Tehran', 'schooler'),
          a('Riyadh', 'schooler'),
          a('Madrid', 'schooler'),
          a('Moscow', 'schooler'),
          a('Athens', 'schooler'),
          a('Dublin', 'schooler'),
          a('Berlin', 'schooler'),
          a('Cairo', 'schooler'),
          a('Seoul', 'schooler'),
          a('Rome', 'plankton'),
          a('Tokyo', 'plankton'),
          a('Paris', 'plankton'),
          a('London', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element named after a place (country, city, continent, or celestial body).',
        hint: 'From Earthly cities and countries to planets and moons.',
        answers: [
          a('Hafnium', 'brillion', ['Hf'], 'Named after Hafnia, the Latin name for Copenhagen — 1,000m!'),
          a('Lutetium', 'deep_cut', ['Lu']),
          a('Rhenium', 'deep_cut', ['Re']),
          a('Strontium', 'deep_cut', ['Sr']),
          a('Ruthenium', 'deep_cut', ['Ru']),
          a('Californium', 'rare', ['Cf']),
          a('Nihonium', 'rare', ['Nh']),
          a('Moscovium', 'rare', ['Mc']),
          a('Tennessine', 'rare', ['Ts']),
          a('Darmstadtium', 'rare', ['Ds']),
          a('Livermorium', 'rare', ['Lv']),
          a('Dubnium', 'rare', ['Db']),
          a('Holmium', 'rare', ['Ho']),
          a('Yttrium', 'rare', ['Y']),
          a('Ytterbium', 'rare', ['Yb']),
          a('Terbium', 'rare', ['Tb']),
          a('Erbium', 'rare', ['Er']),
          a('Scandium', 'rare', ['Sc']),
          a('Thulium', 'rare', ['Tm']),
          a('Berkelium', 'rare', ['Bk']),
          a('Selenium', 'rare', ['Se']),
          a('Tellurium', 'rare', ['Te']),
          a('Polonium', 'schooler', ['Po']),
          a('Germanium', 'schooler', ['Ge']),
          a('Francium', 'schooler', ['Fr']),
          a('Europium', 'schooler', ['Eu']),
          a('Americium', 'schooler', ['Am']),
          a('Neptunium', 'schooler', ['Np']),
          a('Plutonium', 'schooler', ['Pu']),
          a('Uranium', 'plankton', ['U']),
          a('Mercury', 'plankton', ['Hg']),
          a('Helium', 'plankton', ['He'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a Grand Slam tennis champion (Men’s or Women’s singles).',
        hint: 'Any Open Era or historic singles Grand Slam winner.',
        answers: [
          a('Ashleigh Barty', 'brillion', ['Barty', 'Ash Barty'], 'Retired at World No. 1 with three Slams on three surfaces — 1,000m!'),
          a('Justine Henin', 'deep_cut', ['Henin']),
          a('Stan Wawrinka', 'deep_cut', ['Wawrinka']),
          a('Martina Hingis', 'deep_cut', ['Hingis']),
          a('Arthur Ashe', 'deep_cut', ['Ashe']),
          a('Andy Murray', 'rare', ['Murray']),
          a('Iga Swiatek', 'rare', ['Swiatek']),
          a('Jannik Sinner', 'rare', ['Sinner']),
          a('Carlos Alcaraz', 'rare', ['Alcaraz']),
          a('Coco Gauff', 'rare', ['Gauff']),
          a('Naomi Osaka', 'rare', ['Osaka']),
          a('Maria Sharapova', 'rare', ['Sharapova']),
          a('Bjorn Borg', 'rare', ['Borg']),
          a('Rod Laver', 'rare', ['Laver']),
          a('Martina Navratilova', 'schooler', ['Navratilova']),
          a('Steffi Graf', 'schooler', ['Graf']),
          a('Billie Jean King', 'schooler', ['King']),
          a('John McEnroe', 'schooler', ['McEnroe']),
          a('Andre Agassi', 'schooler', ['Agassi']),
          a('Pete Sampras', 'schooler', ['Sampras']),
          a('Venus Williams', 'schooler'),
          a('Serena Williams', 'plankton', ['Serena']),
          a('Novak Djokovic', 'plankton', ['Djokovic']),
          a('Rafael Nadal', 'plankton', ['Nadal']),
          a('Roger Federer', 'plankton', ['Federer'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a root vegetable.',
        hint: 'Edible roots, tubers, bulbs, and rhizomes grown underground.',
        answers: [
          a('Oca', 'brillion', [], 'Sweet, tangy Andean tuber cultivated by the Inca for millennia — second only to the potato in highland South America.'),
          a('Salsify', 'deep_cut'),
          a('Celeriac', 'deep_cut', ['Celery Root']),
          a('Kohlrabi', 'deep_cut'),
          a('Jicama', 'deep_cut'),
          a('Rutabaga', 'deep_cut', ['Swede']),
          a('Daikon', 'rare', ['Daikon Radish']),
          a('Taro', 'rare'),
          a('Cassava', 'rare', ['Yuca']),
          a('Parsnip', 'rare'),
          a('Turnip', 'rare'),
          a('Horseradish', 'rare'),
          a('Shallot', 'rare'),
          a('Ginger', 'schooler'),
          a('Turmeric', 'schooler'),
          a('Radish', 'schooler'),
          a('Beet', 'schooler', ['Beetroot', 'Beets']),
          a('Yam', 'schooler', ['Yams']),
          a('Sweet Potato', 'schooler'),
          a('Garlic', 'schooler'),
          a('Onion', 'plankton'),
          a('Carrot', 'plankton', ['Carrots']),
          a('Potato', 'plankton', ['Potatoes'])
        ]
      },
      {
        category: 'Holidays & Days',
        prompt: 'Name a holiday or observance celebrated in October, November, or December.',
        hint: 'Religious, cultural, or national days in the final quarter of the year.',
        answers: [
          a('Bodhi Day', 'brillion', [], 'December 8 Buddhist celebration of the Buddha’s enlightenment — 1,000m!'),
          a('All Souls Day', 'deep_cut', ["All Souls' Day"]),
          a('St. Nicholas Day', 'deep_cut', ['Saint Nicholas Day']),
          a('Single’s Day', 'deep_cut', ['Singles Day', "Singles' Day"]),
          a('Remembrance Day', 'deep_cut'),
          a('Boxing Day', 'rare', []),
          a('Day of the Dead', 'rare', ['Dia de los Muertos', 'Dia de Muertos']),
          a('All Saints Day', 'rare', ["All Saints' Day"]),
          a('Winter Solstice', 'rare'),
          a('Veterans Day', 'schooler'),
          a('Kwanzaa', 'schooler'),
          a('Diwali', 'schooler'),
          a('Hanukkah', 'schooler', ['Chanukah']),
          a('Christmas Eve', 'schooler'),
          a("New Year's Eve", 'schooler', ['New Years Eve']),
          a('Halloween', 'plankton'),
          a('Thanksgiving', 'plankton'),
          a('Christmas', 'plankton')
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous inventor (NOT a periodic-table element namesake).',
        hint: 'Pioneers of technology, engineering, and everyday inventions.',
        answers: [
          a('Hedy Lamarr', 'brillion', ['Lamarr'], 'Hollywood star who co-invented frequency-hopping spread spectrum — 1,000m!'),
          a('Garrett Morgan', 'deep_cut', ['Morgan']),
          a('Stephanie Kwolek', 'deep_cut', ['Kwolek']),
          a('Granville Woods', 'deep_cut'),
          a('Tim Berners-Lee', 'deep_cut', ['Berners-Lee']),
          a('Nikola Tesla', 'rare', ['Tesla']),
          a('Johannes Gutenberg', 'rare', ['Gutenberg']),
          a('Grace Hopper', 'rare', ['Hopper']),
          a('Ada Lovelace', 'rare', ['Lovelace']),
          a('Alan Turing', 'rare', ['Turing']),
          a('Eli Whitney', 'rare', ['Whitney']),
          a('James Watt', 'rare', ['Watt']),
          a('George Washington Carver', 'schooler', ['Carver']),
          a('Wright Brothers', 'schooler', ['Orville Wright', 'Wilbur Wright']),
          a('Henry Ford', 'schooler', ['Ford']),
          a('Benjamin Franklin', 'schooler', ['Ben Franklin', 'Franklin']),
          a('Alexander Graham Bell', 'plankton', ['Bell']),
          a('Thomas Edison', 'plankton', ['Edison'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a famous feature film or Broadway movie musical.',
        hint: 'Over 10,000 verified films & musicals qualify!',
        answers: [
          a('Hadestown', 'brillion', [], 'Tony-winning folk-opera descent into the underworld — literally 1,000m down!'),
          a('Sweeney Todd', 'deep_cut'),
          a('Come From Away', 'deep_cut'),
          a('Into the Woods', 'deep_cut'),
          a('Cabaret', 'deep_cut'),
          a('Dear Evan Hansen', 'rare'),
          a('Rent', 'rare'),
          a('Hairspray', 'rare'),
          a('Book of Mormon', 'rare', ['The Book of Mormon']),
          a('Moulin Rouge', 'rare'),
          a('Matilda', 'rare'),
          a('Chicago', 'rare'),
          a('West Side Story', 'schooler'),
          a('Grease', 'schooler'),
          a('Mamma Mia', 'schooler', ['Mamma Mia!']),
          a('The Sound of Music', 'schooler', ['Sound of Music']),
          a('Cats', 'schooler'),
          a('Les Miserables', 'schooler', ['Les Mis']),
          a('The Lion King', 'schooler', ['Lion King']),
          a('The Phantom of the Opera', 'plankton', ['Phantom of the Opera']),
          a('Wicked', 'plankton'),
          a('Hamilton', 'plankton')
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #8 — 2026-12-18
  // =========================================================================
  {
    id: 8,
    date: '2026-12-18',
    title: 'Brillion #8',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name contains the letter "M".',
        hint: 'Over 40 countries contain the letter M.',
        rule: { type: 'contains_letter', value: 'm' },
        answers: [
          a('Timor-Leste', 'brillion', ['East Timor'], 'One of the youngest nations on Earth, gaining full independence in May 2002.'),
          a('Comoros', 'deep_cut'),
          a('Marshall Islands', 'deep_cut'),
          a('Mauritania', 'deep_cut'),
          a('Micronesia', 'deep_cut'),
          a('Turkmenistan', 'deep_cut'),
          a('Mozambique', 'rare'),
          a('Mauritius', 'rare'),
          a('Malawi', 'rare'),
          a('Maldives', 'rare'),
          a('Mali', 'rare'),
          a('Malta', 'rare'),
          a('Moldova', 'rare'),
          a('Monaco', 'rare'),
          a('Mongolia', 'rare'),
          a('Montenegro', 'rare'),
          a('Myanmar', 'rare'),
          a('Namibia', 'rare'),
          a('Oman', 'rare'),
          a('Samoa', 'rare'),
          a('San Marino', 'rare'),
          a('Somalia', 'rare'),
          a('Suriname', 'rare'),
          a('Gambia', 'rare', ['The Gambia']),
          a('Dominica', 'rare'),
          a('Cameroon', 'rare'),
          a('Armenia', 'rare'),
          a('Bahamas', 'schooler'),
          a('Belgium', 'schooler'),
          a('Cambodia', 'schooler'),
          a('Colombia', 'schooler'),
          a('Denmark', 'schooler'),
          a('Guatemala', 'schooler'),
          a('Jamaica', 'schooler'),
          a('Madagascar', 'schooler'),
          a('Malaysia', 'schooler'),
          a('Morocco', 'schooler'),
          a('Panama', 'schooler'),
          a('Romania', 'schooler'),
          a('Vietnam', 'schooler'),
          a('Yemen', 'schooler'),
          a('Zambia', 'schooler'),
          a('Zimbabwe', 'schooler'),
          a('Germany', 'plankton'),
          a('Mexico', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name has 6 or fewer letters.',
        hint: 'Short and sweet — 6 letters or fewer.',
        rule: { type: 'max_len', value: 6 },
        answers: [
          a('Osmium', 'brillion', ['Os'], 'Densest naturally occurring element on Earth — sinks straight to 1,000m!'),
          a('Erbium', 'deep_cut', ['Er']),
          a('Indium', 'deep_cut', ['In']),
          a('Cerium', 'deep_cut', ['Ce']),
          a('Curium', 'deep_cut', ['Cm']),
          a('Xenon', 'rare', ['Xe']),
          a('Cesium', 'rare', ['Cs']),
          a('Barium', 'rare', ['Ba']),
          a('Radium', 'rare', ['Ra']),
          a('Radon', 'rare', ['Rn']),
          a('Iodine', 'rare', ['I']),
          a('Cobalt', 'rare', ['Co']),
          a('Argon', 'schooler', ['Ar']),
          a('Boron', 'schooler', ['B']),
          a('Sulfur', 'schooler', ['S', 'Sulphur']),
          a('Sodium', 'schooler', ['Na']),
          a('Nickel', 'schooler', ['Ni']),
          a('Copper', 'schooler', ['Cu']),
          a('Silver', 'schooler', ['Ag']),
          a('Zinc', 'schooler', ['Zn']),
          a('Tin', 'schooler', ['Sn']),
          a('Lead', 'schooler', ['Pb']),
          a('Neon', 'schooler', ['Ne']),
          a('Helium', 'plankton', ['He']),
          a('Carbon', 'plankton', ['C']),
          a('Oxygen', 'plankton', ['O']),
          a('Iron', 'plankton', ['Fe']),
          a('Gold', 'plankton', ['Au'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a Major League Baseball (MLB) team.',
        hint: 'Any of the 30 MLB franchises (city or nickname).',
        answers: [
          a('Kansas City Royals', 'brillion', ['Royals'], 'Small-market royalty quietly taking the 1,000m crown!'),
          a('Colorado Rockies', 'deep_cut', ['Rockies']),
          a('Miami Marlins', 'deep_cut', ['Marlins']),
          a('Milwaukee Brewers', 'deep_cut', ['Brewers']),
          a('Cincinnati Reds', 'deep_cut', ['Reds']),
          a('Tampa Bay Rays', 'rare', ['Rays', 'Devil Rays']),
          a('Pittsburgh Pirates', 'rare', ['Pirates']),
          a('Minnesota Twins', 'rare', ['Twins']),
          a('Arizona Diamondbacks', 'rare', ['Diamondbacks', 'D-backs']),
          a('Cleveland Guardians', 'rare', ['Guardians']),
          a('Baltimore Orioles', 'rare', ['Orioles']),
          a('Detroit Tigers', 'rare', ['Tigers']),
          a('Washington Nationals', 'rare', ['Nationals', 'Nats']),
          a('Seattle Mariners', 'schooler', ['Mariners']),
          a('San Diego Padres', 'schooler', ['Padres']),
          a('Toronto Blue Jays', 'schooler', ['Blue Jays']),
          a('Texas Rangers', 'schooler', ['Rangers']),
          a('Athletics', 'schooler', ['Oakland Athletics', 'Oakland As', "A's"]),
          a('Los Angeles Angels', 'schooler', ['Angels']),
          a('St. Louis Cardinals', 'schooler', ['Cardinals']),
          a('Philadelphia Phillies', 'schooler', ['Phillies']),
          a('Atlanta Braves', 'schooler', ['Braves']),
          a('San Francisco Giants', 'schooler', ['Giants']),
          a('Houston Astros', 'schooler', ['Astros']),
          a('New York Mets', 'schooler', ['Mets']),
          a('Chicago White Sox', 'schooler', ['White Sox']),
          a('Chicago Cubs', 'plankton', ['Cubs']),
          a('Boston Red Sox', 'plankton', ['Red Sox']),
          a('Los Angeles Dodgers', 'plankton', ['Dodgers']),
          a('New York Yankees', 'plankton', ['Yankees'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a traditional non-alcoholic beverage from around the world.',
        hint: 'Teas, coffees, juices, fermented drinks, and regional refreshers.',
        answers: [
          a('Tepache', 'brillion', [], 'Pre-Columbian Mexican fermented pineapple-rind drink spiced with piloncillo and cinnamon, enjoyed since Aztec times.'),
          a('Yerba Mate', 'deep_cut', ['Mate']),
          a('Kombucha', 'deep_cut'),
          a('Kvass', 'deep_cut'),
          a('Agua Fresca', 'deep_cut', ['Jamaica', 'Tamarindo']),
          a('Lassi', 'deep_cut', ['Mango Lassi']),
          a('Horchata', 'rare'),
          a('Matcha', 'rare'),
          a('Chai', 'rare', ['Masala Chai']),
          a('Boba', 'rare', ['Bubble Tea', 'Milk Tea']),
          a('Rooibos', 'rare'),
          a('Kefir', 'rare'),
          a('Thai Iced Tea', 'rare', ['Thai Tea']),
          a('Root Beer', 'schooler'),
          a('Ginger Ale', 'schooler', ['Ginger Beer']),
          a('Apple Cider', 'schooler', ['Cider']),
          a('Hot Chocolate', 'schooler', ['Hot Cocoa']),
          a('Lemonade', 'schooler'),
          a('Espresso', 'schooler', ['Latte', 'Cappuccino']),
          a('Orange Juice', 'schooler', ['Juice']),
          a('Soda', 'plankton', ['Cola', 'Coca-Cola', 'Coke']),
          a('Milk', 'plankton'),
          a('Tea', 'plankton', ['Green Tea', 'Iced Tea']),
          a('Coffee', 'plankton'),
          a('Water', 'plankton')
        ]
      },
      {
        category: 'Religions & Sacred Texts',
        prompt: 'Name a sacred text, scripture, or religious book.',
        hint: 'Foundational texts of world religions and traditions.',
        answers: [
          a('Avesta', 'brillion', ['Zend Avesta'], 'Primary sacred scripture of Zoroastrianism — glowing at 1,000m!'),
          a('Guru Granth Sahib', 'deep_cut'),
          a('Popol Vuh', 'deep_cut'),
          a('Tripitaka', 'deep_cut', ['Pali Canon', 'Tipitaka']),
          a('Upanishads', 'deep_cut'),
          a('Tao Te Ching', 'rare', ['Dao De Jing']),
          a('Bhagavad Gita', 'rare', ['Gita']),
          a('Vedas', 'rare', ['Rigveda']),
          a('Talmud', 'rare'),
          a('Book of Mormon', 'rare'),
          a('Analects', 'rare'),
          a('Ramayana', 'rare'),
          a('Mahabharata', 'rare'),
          a('Torah', 'schooler'),
          a('Quran', 'plankton', ['Koran', "Qur'an"]),
          a('Bible', 'plankton', ['Holy Bible', 'New Testament', 'Old Testament'])
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous world explorer or navigator.',
        hint: 'Historic explorers of oceans, poles, continents, or space.',
        answers: [
          a('Ibn Battuta', 'brillion', ['Battuta'], 'Traveled 75,000 miles across Africa, Asia, and Europe in the 14th century — 1,000m!'),
          a('Zheng He', 'deep_cut'),
          a('Roald Amundsen', 'deep_cut', ['Amundsen']),
          a('Ernest Shackleton', 'deep_cut', ['Shackleton']),
          a('Nellie Bly', 'deep_cut', ['Bly']),
          a('Leif Erikson', 'rare', ['Leif Ericson', 'Erikson']),
          a('Vasco da Gama', 'rare', ['Da Gama']),
          a('James Cook', 'rare', ['Captain Cook', 'Cook']),
          a('Amerigo Vespucci', 'rare', ['Vespucci']),
          a('Sacagawea', 'rare'),
          a('Edmund Hillary', 'rare', ['Tenzing Norgay', 'Hillary']),
          a('Yuri Gagarin', 'rare', ['Gagarin']),
          a('Ferdinand Magellan', 'schooler', ['Magellan']),
          a('Lewis and Clark', 'schooler', ['Meriwether Lewis', 'William Clark']),
          a('Marco Polo', 'schooler'),
          a('Amelia Earhart', 'schooler', ['Earhart']),
          a('Neil Armstrong', 'plankton', ['Armstrong']),
          a('Christopher Columbus', 'plankton', ['Columbus'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a famous video game or animated TV series.',
        hint: 'Over 10,000 verified video games & animated series qualify!',
        answers: [
          a('Over the Garden Wall', 'brillion', [], 'Ten-episode 2014 autumn folklore miniseries created by Patrick McHale that won the Primetime Emmy for Outstanding Animated Program.'),
          a('Cowboy Bebop', 'deep_cut'),
          a('Samurai Jack', 'deep_cut'),
          a('BoJack Horseman', 'deep_cut', ['Bojack']),
          a('Batman: The Animated Series', 'deep_cut'),
          a('Castlevania', 'deep_cut'),
          a('Primal', 'deep_cut'),
          a('Infinity Train', 'deep_cut'),
          a('Gravity Falls', 'rare'),
          a('Adventure Time', 'rare'),
          a('Steven Universe', 'rare'),
          a('Regular Show', 'rare'),
          a('Bluey', 'rare'),
          a('Futurama', 'rare'),
          a('Bob’s Burgers', 'rare', ["Bob's Burgers", 'Bobs Burgers']),
          a('Archer', 'rare'),
          a('King of the Hill', 'rare'),
          a('Arcane', 'rare'),
          a('Invincible', 'rare'),
          a('Fullmetal Alchemist', 'rare'),
          a('Death Note', 'rare'),
          a('Attack on Titan', 'rare'),
          a('Demon Slayer', 'rare'),
          a('Jujutsu Kaisen', 'rare'),
          a('One Piece', 'rare'),
          a('Dragon Ball Z', 'rare', ['Dragon Ball']),
          a('Naruto', 'rare'),
          a('Hey Arnold!', 'rare', ['Hey Arnold']),
          a('Courage the Cowardly Dog', 'rare'),
          a('Dexter’s Laboratory', 'rare', ["Dexter's Laboratory"]),
          a('Kim Possible', 'rare'),
          a('Teen Titans', 'schooler'),
          a('Ben 10', 'schooler'),
          a('Phineas and Ferb', 'schooler'),
          a('Rugrats', 'schooler'),
          a('The Powerpuff Girls', 'schooler', ['Powerpuff Girls']),
          a('Avatar: The Last Airbender', 'schooler', ['Avatar']),
          a('Rick and Morty', 'schooler'),
          a('South Park', 'schooler'),
          a('Family Guy', 'schooler'),
          a('Scooby-Doo', 'schooler', ['Scooby Doo']),
          a('Tom and Jerry', 'schooler'),
          a('Looney Tunes', 'schooler'),
          a('Pokemon', 'schooler', ['Pokémon']),
          a('SpongeBob SquarePants', 'plankton', ['SpongeBob', 'Spongebob']),
          a('The Simpsons', 'plankton', ['Simpsons'])
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #9 — 2026-12-19
  // =========================================================================
  {
    id: 9,
    date: '2026-12-19',
    title: 'Brillion #9',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a US state whose name has 8 or more letters (ignoring spaces).',
        hint: '30 US states have at least 8 letters.',
        rule: { type: 'min_len_nospace', value: 8 },
        answers: [
          a('Delaware', 'brillion', [], 'First State, sneaking right in at 8 letters — One in a Brillion!'),
          a('Nebraska', 'deep_cut'),
          a('Oklahoma', 'deep_cut'),
          a('Maryland', 'deep_cut'),
          a('Kentucky', 'deep_cut'),
          a('Massachusetts', 'rare'),
          a('Connecticut', 'rare'),
          a('Rhode Island', 'rare'),
          a('New Hampshire', 'rare'),
          a('West Virginia', 'rare'),
          a('North Dakota', 'rare'),
          a('South Dakota', 'rare'),
          a('North Carolina', 'rare'),
          a('South Carolina', 'rare'),
          a('New Mexico', 'rare'),
          a('New Jersey', 'rare'),
          a('Louisiana', 'rare'),
          a('Mississippi', 'rare'),
          a('Minnesota', 'rare'),
          a('Wisconsin', 'rare'),
          a('Missouri', 'rare'),
          a('Tennessee', 'schooler'),
          a('Colorado', 'schooler'),
          a('Illinois', 'schooler'),
          a('Michigan', 'schooler'),
          a('Virginia', 'schooler'),
          a('Washington', 'plankton'),
          a('Pennsylvania', 'plankton'),
          a('California', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name ends in "-gen", "-on", or "-ine".',
        hint: 'Noble gases, halogens, and classic nonmetals (19 elements qualify).',
        rule: { type: 'ends_with_any', value: ['gen', 'on', 'ine'] },
        answers: [
          a('Tennessine', 'brillion', ['Ts'], 'Element 117 — synthesized in 2010 and named after Tennessee for Oak Ridge National Laboratory.'),
          a('Astatine', 'deep_cut', ['At']),
          a('Oganesson', 'deep_cut', ['Og']),
          a('Radon', 'deep_cut', ['Rn']),
          a('Krypton', 'rare', ['Kr']),
          a('Xenon', 'rare', ['Xe']),
          a('Bromine', 'rare', ['Br']),
          a('Iodine', 'rare', ['I']),
          a('Silicon', 'rare', ['Si']),
          a('Boron', 'rare', ['B']),
          a('Argon', 'schooler', ['Ar']),
          a('Fluorine', 'schooler', ['F']),
          a('Chlorine', 'schooler', ['Cl']),
          a('Neon', 'schooler', ['Ne']),
          a('Iron', 'schooler', ['Fe']),
          a('Nitrogen', 'plankton', ['N']),
          a('Carbon', 'plankton', ['C']),
          a('Oxygen', 'plankton', ['O']),
          a('Hydrogen', 'plankton', ['H'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a sport played primarily on grass or turf.',
        hint: 'Field and lawn sports around the world.',
        answers: [
          a('Shinty', 'brillion', [], 'Ancient Scottish Highland stick-and-ball game predating modern hockey by over a thousand years.'),
          a('Gaelic Football', 'deep_cut'),
          a('Camogie', 'deep_cut'),
          a('Hurling', 'deep_cut'),
          a('Polo', 'deep_cut'),
          a('Australian Rules Football', 'deep_cut', ['AFL', 'Aussie Rules']),
          a('Gateball', 'deep_cut'),
          a('Woodball', 'deep_cut'),
          a('Kubb', 'deep_cut'),
          a('Buzkashi', 'deep_cut'),
          a('Footgolf', 'rare'),
          a('Disc Golf', 'rare'),
          a('Ultimate Frisbee', 'rare', ['Ultimate']),
          a('Croquet', 'rare'),
          a('Lawn Bowls', 'rare', ['Bowls']),
          a('Bocce', 'rare', ['Bocce Ball']),
          a('Petanque', 'rare'),
          a('Tug of War', 'rare'),
          a('Field Hockey', 'rare'),
          a('Flag Football', 'schooler'),
          a('Touch Rugby', 'schooler'),
          a('Horse Racing', 'schooler'),
          a('Cross Country', 'schooler', ['Cross Country Running']),
          a('Lacrosse', 'schooler'),
          a('Rugby', 'schooler', ['Rugby Union', 'Rugby League']),
          a('Cricket', 'schooler'),
          a('Golf', 'schooler'),
          a('Baseball', 'schooler', ['Softball']),
          a('American Football', 'plankton', ['Football', 'NFL']),
          a('Soccer', 'plankton', ['Association Football'])
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a famous dessert from anywhere in the world.',
        hint: 'Cakes, pastries, puddings, and sweet specialties.',
        answers: [
          a('Tavuk Gogsu', 'brillion', ['Tavuk Gogsü'], 'Ottoman imperial milk pudding served to sultans at Topkapi Palace — famously thickened with finely shredded, sweet-washed chicken breast.'),
          a('Knafeh', 'deep_cut', ['Kunafa', 'Kanafeh']),
          a('Pavlova', 'deep_cut'),
          a('Alfajores', 'deep_cut', ['Alfajor']),
          a('Gulab Jamun', 'deep_cut'),
          a('Mille-Feuille', 'deep_cut', ['Napoleon']),
          a('Tiramisu', 'rare'),
          a('Baklava', 'rare'),
          a('Cannoli', 'rare'),
          a('Panna Cotta', 'rare'),
          a('Creme Brulee', 'rare', ['Crème Brûlée']),
          a('Tres Leches', 'rare', ['Tres Leches Cake']),
          a('Mochi', 'rare'),
          a('Flan', 'rare'),
          a('Churros', 'schooler', ['Churro']),
          a('Macaron', 'schooler', ['Macarons']),
          a('Cheesecake', 'schooler'),
          a('Apple Pie', 'schooler', ['Pie']),
          a('Brownie', 'schooler', ['Brownies']),
          a('Donut', 'schooler', ['Doughnut']),
          a('Gelato', 'schooler'),
          a('Cupcake', 'schooler'),
          a('Cookies', 'plankton', ['Cookie', 'Chocolate Chip Cookie']),
          a('Chocolate Cake', 'plankton', ['Cake']),
          a('Ice Cream', 'plankton')
        ]
      },
      {
        category: 'Days & Observances',
        prompt: 'Name an international awareness day, fun holiday, or cultural day (not a major religious holiday).',
        hint: 'Think Earth Day, Pi Day, April Fools, May Day, etc.',
        answers: [
          a('Towel Day', 'brillion', [], 'May 25 tribute to Douglas Adams — don’t panic, you hit 1,000m!'),
          a('Bloomsday', 'deep_cut'),
          a('Mole Day', 'deep_cut'),
          a('Bastille Day', 'deep_cut'),
          a('Anzac Day', 'deep_cut'),
          a('Pi Day', 'rare', ['3.14']),
          a('May the Fourth', 'rare', ['Star Wars Day', 'May the 4th']),
          a('Groundhog Day', 'rare'),
          a('Arbor Day', 'rare'),
          a('May Day', 'rare'),
          a('International Womens Day', 'rare', ["International Women's Day"]),
          a('Leap Day', 'rare'),
          a('Flag Day', 'schooler'),
          a('Cinco de Mayo', 'schooler'),
          a('Earth Day', 'schooler'),
          a("Mother's Day", 'schooler', ['Mothers Day']),
          a("Father's Day", 'schooler', ['Fathers Day']),
          a("St. Patrick's Day", 'schooler', ['Saint Patricks Day', 'St Patricks Day']),
          a("April Fools' Day", 'plankton', ['April Fools', 'April Fools Day']),
          a("Valentine's Day", 'plankton', ['Valentines Day'])
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous monarch, emperor, or queen from history.',
        hint: 'Historical rulers from any empire or kingdom.',
        answers: [
          a('Hatshepsut', 'brillion', [], 'One of ancient Egypt’s greatest female pharaohs — reigning at 1,000m!'),
          a('Mansa Musa', 'deep_cut'),
          a('Cyrus the Great', 'deep_cut', ['Cyrus']),
          a('Ashoka', 'deep_cut', ['Ashoka the Great']),
          a('Wu Zetian', 'deep_cut'),
          a('Caligula', 'rare'),
          a('Suleiman the Magnificent', 'rare', ['Suleiman']),
          a('Charlemagne', 'rare'),
          a('Catherine the Great', 'rare'),
          a('Peter the Great', 'rare'),
          a('Akbar', 'rare', ['Akbar the Great']),
          a('Montezuma', 'rare', ['Moctezuma']),
          a('Queen Victoria', 'schooler', ['Victoria']),
          a('Louis XIV', 'schooler', ['Louis the 14th', 'Sun King']),
          a('Henry VIII', 'schooler', ['Henry the 8th']),
          a('Alexander the Great', 'schooler', ['Alexander']),
          a('Genghis Khan', 'schooler'),
          a('Napoleon', 'schooler', ['Napoleon Bonaparte']),
          a('Julius Caesar', 'schooler', ['Caesar']),
          a('Queen Elizabeth II', 'plankton', ['Elizabeth II', 'Queen Elizabeth']),
          a('Cleopatra', 'plankton')
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a feature film released after 1970 whose title contains at least 2 words.',
        hint: 'Over 10,000 verified movies qualify!',
        answers: [
          a('Suspiria', 'brillion', [], 'Dario Argento’s neon-lit Italian horror fever dream — 1,000m!'),
          a('The Lighthouse', 'deep_cut'),
          a('Rosemary’s Baby', 'deep_cut', ["Rosemary's Baby"]),
          a('Hereditary', 'deep_cut'),
          a('The Thing', 'deep_cut'),
          a('Midsommar', 'rare'),
          a('Get Out', 'rare'),
          a('A Quiet Place', 'rare'),
          a('The Blair Witch Project', 'rare', ['Blair Witch']),
          a('Saw', 'rare'),
          a('Poltergeist', 'rare'),
          a('The Conjuring', 'rare'),
          a('The Ring', 'rare'),
          a('It', 'schooler'),
          a('Scream', 'schooler'),
          a('A Nightmare on Elm Street', 'schooler', ['Nightmare on Elm Street']),
          a('Friday the 13th', 'schooler'),
          a('Halloween', 'schooler'),
          a('Psycho', 'schooler'),
          a('Jaws', 'schooler'),
          a('The Exorcist', 'plankton', ['Exorcist']),
          a('The Shining', 'plankton', ['Shining'])
        ]
      }
    ]
  },

  // =========================================================================
  // BRILLION #10 — 2026-12-20 (TODAY'S DAILY BRILLION)
  // =========================================================================
  {
    id: 10,
    date: '2026-12-20',
    title: 'Brillion #10',
    questions: [
      {
        category: 'Geography',
        prompt: 'Name a country whose English name has exactly 3 vowels (A, E, I, O, U).',
        hint: 'Count only A, E, I, O, U — at least 30 countries qualify!',
        rule: { type: 'exact_vowels', value: 3 },
        answers: [
          a('Lesotho', 'brillion', [], 'Mountain kingdom completely enclaved by South Africa — E-O-O, 1,000m!'),
          a('Andorra', 'deep_cut'),
          a('Bahrain', 'deep_cut'),
          a('Belarus', 'deep_cut'),
          a('Grenada', 'deep_cut'),
          a('Belize', 'rare'),
          a('Brunei', 'rare'),
          a('Angola', 'rare'),
          a('Malawi', 'rare'),
          a('Maldives', 'rare'),
          a('Moldova', 'rare'),
          a('Monaco', 'rare'),
          a('Morocco', 'rare'),
          a('Senegal', 'rare'),
          a('Serbia', 'rare'),
          a('Uganda', 'rare'),
          a('Honduras', 'rare'),
          a('Latvia', 'rare'),
          a('Samoa', 'rare'),
          a('Zambia', 'rare'),
          a('Zimbabwe', 'rare'),
          a('Lebanon', 'rare'),
          a('Kuwait', 'rare'),
          a('Belgium', 'schooler'),
          a('Taiwan', 'schooler'),
          a('Haiti', 'schooler'),
          a('Ireland', 'schooler'),
          a('Panama', 'schooler'),
          a('Portugal', 'schooler'),
          a('Vietnam', 'schooler'),
          a('Israel', 'schooler'),
          a('Greece', 'schooler'),
          a('Pakistan', 'schooler'),
          a('Thailand', 'schooler'),
          a('Russia', 'plankton'),
          a('Mexico', 'plankton'),
          a('Canada', 'plankton'),
          a('India', 'plankton')
        ]
      },
      {
        category: 'Chemical Element',
        prompt: 'Name a chemical element whose English name contains the letter "R".',
        hint: 'From everyday gases to rare-earth metals — over 40 elements contain R.',
        rule: { type: 'contains_letter', value: 'r' },
        answers: [
          a('Praseodymium', 'brillion', ['Pr'], 'Green-glass rare earth with a tongue-twister name — pure Hadal Trench!'),
          a('Rhenium', 'deep_cut', ['Re']),
          a('Ruthenium', 'deep_cut', ['Ru']),
          a('Strontium', 'deep_cut', ['Sr']),
          a('Zirconium', 'deep_cut', ['Zr']),
          a('Francium', 'rare', ['Fr']),
          a('Rhodium', 'rare', ['Rh']),
          a('Iridium', 'rare', ['Ir']),
          a('Erbium', 'rare', ['Er']),
          a('Terbium', 'rare', ['Tb']),
          a('Ytterbium', 'rare', ['Yb']),
          a('Cerium', 'rare', ['Ce']),
          a('Barium', 'rare', ['Ba']),
          a('Thorium', 'rare', ['Th']),
          a('Bromine', 'rare', ['Br']),
          a('Krypton', 'rare', ['Kr']),
          a('Radon', 'rare', ['Rn']),
          a('Chromium', 'rare', ['Cr']),
          a('Germanium', 'rare', ['Ge']),
          a('Arsenic', 'rare', ['As']),
          a('Boron', 'schooler', ['B']),
          a('Argon', 'schooler', ['Ar']),
          a('Fluorine', 'schooler', ['F']),
          a('Chlorine', 'schooler', ['Cl']),
          a('Sulfur', 'schooler', ['S', 'Sulphur']),
          a('Phosphorus', 'schooler', ['P']),
          a('Uranium', 'schooler', ['U']),
          a('Mercury', 'schooler', ['Hg']),
          a('Silver', 'schooler', ['Ag']),
          a('Copper', 'schooler', ['Cu']),
          a('Iron', 'plankton', ['Fe']),
          a('Nitrogen', 'plankton', ['N']),
          a('Carbon', 'plankton', ['C']),
          a('Hydrogen', 'plankton', ['H'])
        ]
      },
      {
        category: 'Sports',
        prompt: 'Name a water sport played in pools, lakes, or oceans whose name contains the letter "R" or "S" (at least 5 letters).',
        hint: 'Played in a pool, river, lake, or open ocean.',
        answers: [
          a('Underwater Hockey', 'brillion', ['Octopush'], 'Puck on the pool floor with snorkels and mini-sticks — fittingly 1,000m!'),
          a('Kitesurfing', 'deep_cut', ['Kiteboarding']),
          a('Dragon Boat Racing', 'deep_cut', ['Dragon Boating']),
          a('Stand-Up Paddleboarding', 'deep_cut', ['Paddleboarding', 'SUP']),
          a('Wakeboarding', 'deep_cut'),
          a('Synchronized Swimming', 'rare', ['Artistic Swimming']),
          a('Windsurfing', 'rare'),
          a('Water Skiing', 'rare', ['Waterskiing']),
          a('Bodyboarding', 'rare'),
          a('Freediving', 'rare'),
          a('Scuba Diving', 'rare'),
          a('Canoeing', 'schooler', ['Canoe']),
          a('Kayaking', 'schooler', ['Kayak']),
          a('Rowing', 'schooler', ['Crew']),
          a('Sailing', 'schooler'),
          a('Diving', 'schooler'),
          a('Water Polo', 'schooler'),
          a('Surfing', 'plankton'),
          a('Swimming', 'plankton')
        ]
      },
      {
        category: 'Food & Drink',
        prompt: 'Name a traditional soup or stew from anywhere in the world whose name has at least 5 letters.',
        hint: 'Broths, chowders, bisques, curries, and traditional stews.',
        answers: [
          a('Cullen Skink', 'brillion', [], 'Thick, smoky Scottish soup of smoked haddock, potatoes, and onions born in the tiny Moray Firth fishing village of Cullen.'),
          a('Laksa', 'deep_cut'),
          a('Sinigang', 'deep_cut'),
          a('Pozole', 'deep_cut'),
          a('Mulligatawny', 'deep_cut'),
          a('Bouillabaisse', 'deep_cut'),
          a('Gazpacho', 'rare', []),
          a('Tom Yum', 'rare', ['Tom Kha']),
          a('Borscht', 'rare'),
          a('Goulash', 'rare'),
          a('Gumbo', 'rare'),
          a('Matzo Ball Soup', 'rare'),
          a('Wonton Soup', 'rare'),
          a('Minestrone', 'schooler'),
          a('French Onion Soup', 'schooler', ['French Onion']),
          a('Clam Chowder', 'schooler', ['Chowder']),
          a('Miso Soup', 'schooler', ['Miso']),
          a('Pho', 'schooler'),
          a('Ramen', 'schooler'),
          a('Chili', 'schooler'),
          a('Beef Stew', 'schooler'),
          a('Tomato Soup', 'plankton'),
          a('Chicken Noodle Soup', 'plankton', ['Chicken Soup'])
        ]
      },
      {
        category: 'Festivals & Calendars',
        prompt: 'Name an everyday object or item you would pack in a suitcase or find in a closet (at least 5 letters).',
        hint: 'E.g. Gregorian, Hijri, Mayan, or any of the 12 Chinese zodiac animals.',
        answers: [
          a('Ethiopian Calendar', 'brillion', ['Ge’ez Calendar', 'Ethiopian'], '13 months and ~7–8 years behind Gregorian — timeless 1,000m pick!'),
          a('Coptic Calendar', 'deep_cut', ['Coptic']),
          a('Baha’i Calendar', 'deep_cut', ['Bahai Calendar', 'Badi Calendar']),
          a('Balinese Pawukon', 'deep_cut', ['Pawukon']),
          a('Hebrew Calendar', 'deep_cut', ['Jewish Calendar']),
          a('Mayan Calendar', 'rare', ['Maya Calendar']),
          a('Islamic Calendar', 'rare', ['Hijri Calendar', 'Hijri']),
          a('Hindu Calendar', 'rare'),
          a('Persian Calendar', 'rare', ['Solar Hijri', 'Iranian Calendar']),
          a('Julian Calendar', 'rare', ['Julian']),
          a('Rooster', 'rare'),
          a('Boar', 'rare', ['Pig']),
          a('Goat', 'rare', ['Sheep']),
          a('Ox', 'rare'),
          a('Chinese Calendar', 'schooler', ['Lunar Calendar']),
          a('Gregorian Calendar', 'schooler', ['Gregorian']),
          a('Rat', 'schooler'),
          a('Rabbit', 'schooler'),
          a('Snake', 'schooler'),
          a('Horse', 'schooler'),
          a('Monkey', 'schooler'),
          a('Dog', 'schooler'),
          a('Tiger', 'plankton'),
          a('Dragon', 'plankton')
        ]
      },
      {
        category: 'Famous People',
        prompt: 'Name a famous painter or visual artist (outside the Renaissance).',
        hint: 'Impressionists, Surrealists, Modernists, Ukiyo-e masters, and more.',
        answers: [
          a('Sofonisba Anguissola', 'brillion', ['Anguissola'], '16th-century Cremonese portraitist who became court painter to King Philip II of Spain and earned praise from Michelangelo himself.'),
          a('Katsushika Hokusai', 'deep_cut', ['Hokusai']),
          a('Hilma af Klint', 'deep_cut', ['Af Klint']),
          a('Egon Schiele', 'deep_cut', ['Schiele']),
          a('Rene Magritte', 'deep_cut', ['Magritte']),
          a('Jean-Michel Basquiat', 'deep_cut', ['Basquiat']),
          a('Banksy', 'rare'),
          a('Gustav Klimt', 'rare', ['Klimt']),
          a('Edward Hopper', 'rare', ['Hopper']),
          a('Georgia O’Keeffe', 'rare', ["Georgia O'Keeffe", 'O Keeffe', 'OKeeffe']),
          a('Edvard Munch', 'rare', ['Munch']),
          a('Johannes Vermeer', 'rare', ['Vermeer']),
          a('Francisco Goya', 'rare', ['Goya']),
          a('Wassily Kandinsky', 'rare', ['Kandinsky']),
          a('Jackson Pollock', 'schooler', ['Pollock']),
          a('Henri Matisse', 'schooler', ['Matisse']),
          a('Rembrandt', 'schooler'),
          a('Andy Warhol', 'schooler', ['Warhol']),
          a('Frida Kahlo', 'schooler', ['Kahlo']),
          a('Salvador Dali', 'schooler', ['Dali']),
          a('Claude Monet', 'plankton', ['Monet']),
          a('Pablo Picasso', 'plankton', ['Picasso']),
          a('Vincent van Gogh', 'plankton', ['Van Gogh'])
        ]
      },
      {
        category: 'Pop Culture & Movies',
        prompt: 'Name a blockbuster movie franchise with at least 3 films.',
        hint: 'Major film series across action, fantasy, sci-fi, or animation.',
        answers: [
          a('Before Trilogy', 'brillion', ['Before Sunrise'], 'Richard Linklater’s poetic trio of conversations — cinephile 1,000m!'),
          a('Mad Max', 'deep_cut'),
          a('Planet of the Apes', 'deep_cut'),
          a('Evil Dead', 'deep_cut'),
          a('John Wick', 'deep_cut'),
          a('Shrek', 'rare'),
          a('Bourne', 'rare', ['Jason Bourne']),
          a('Ocean’s Eleven', 'rare', ["Ocean's", 'Oceans Eleven']),
          a('The Matrix', 'rare', ['Matrix']),
          a('Despicable Me', 'rare', ['Minions']),
          a('Back to the Future', 'rare'),
          a('Rocky', 'rare', ['Creed']),
          a('Transformers', 'rare'),
          a('Mission: Impossible', 'schooler', ['Mission Impossible']),
          a('Indiana Jones', 'schooler'),
          a('Pirates of the Caribbean', 'schooler'),
          a('The Hunger Games', 'schooler', ['Hunger Games']),
          a('Toy Story', 'schooler'),
          a('Jurassic Park', 'schooler', ['Jurassic World']),
          a('James Bond', 'schooler', ['007']),
          a('Fast & Furious', 'schooler', ['Fast and Furious']),
          a('The Lord of the Rings', 'schooler', ['Lord of the Rings', 'LOTR']),
          a('Marvel', 'plankton', ['MCU', 'Avengers', 'Spider-Man']),
          a('Harry Potter', 'plankton'),
          a('Star Wars', 'plankton')
        ]
      }
    ]
  },
  // Published automatically at 9:00 PM PT
  {
    "id":  11,
    "date":  "2026-12-21",
    "title":  "Brillion #11",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"I\".",
                          "hint":  "At least 25 sovereign countries contain the letter I.",
                          "answers":  [
                                          {
                                              "name":  "Eswatini",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Swaziland"
                                                          ],
                                              "quip":  "One of Africa\u0027s smallest nations, officially renamed from Swaziland to Eswatini in 2018."
                                          },
                                          {
                                              "name":  "Eswatini",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Swaziland"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Eswatini",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Swaziland"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sao Tome and Principe",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kiribati",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Eswatini",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Vincent and the Grenadines",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Timor-Leste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominica",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guinea-Bissau",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Kitts and Nevis",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burundi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marshall Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Micronesia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Suriname",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritania",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Djibouti",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antigua and Barbuda",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solomon Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Eritrea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tajikistan",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brunei",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burkina Faso",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malawi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gambia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Lucia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Turkmenistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Central African Republic",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Benin",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liechtenstein",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritius",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Namibia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "San Marino",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guinea",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bahrain",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mozambique",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liberia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uzbekistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sierra Leone",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Macedonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belize",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Azerbaijan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Papua New Guinea",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mali",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Niger",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trinidad and Tobago",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zambia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Latvia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bosnia and Herzegovina",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Estonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithuania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Armenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maldives",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zimbabwe",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tunisia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Albania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Somalia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tanzania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kuwait",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nicaragua",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovakia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mongolia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Serbia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Libya",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vatican City",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Georgia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Czechia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bulgaria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sri Lanka",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bolivia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fiji",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Algeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cambodia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Haiti",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Romania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Afghanistan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ethiopia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croatia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Syria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Costa Rica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malaysia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Arab Emirates",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iceland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Taiwan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jamaica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nigeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Finland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Singapore",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iraq",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Austria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chile",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pakistan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Israel",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Philippines",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belgium",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iran",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Colombia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saudi Arabia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Indonesia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vietnam",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ukraine",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Africa",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ireland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thailand",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Argentina",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Switzerland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Spain",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Kingdom",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Italy",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Australia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "India",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brazil",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mexico",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Russia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "China",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United States",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Chemical Element",
                          "prompt":  "Name a chemical element whose English name contains the letter \"O\".",
                          "hint":  "Any of the 118 elements containing O.",
                          "answers":  [
                                          {
                                              "name":  "Moscovium",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Mc"
                                                          ],
                                              "quip":  "Superheavy synthetic element 115, first synthesized in 2003 by a joint Russian-American team in Dubna."
                                          },
                                          {
                                              "name":  "Moscovium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Mc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moscovium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Mc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Praseodymium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Flerovium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Fl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roentgenium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Rg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Holmium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Ho"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Livermorium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Lv"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dysprosium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Dy"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Promethium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copernicium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Cn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nihonium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Nh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gadolinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Gd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bohrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Bh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moscovium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Mc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Seaborgium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Niobium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Nb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rutherfordium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Osmium",
                                              "tier":  "too_clever",
                                              "aliases":  [
                                                              "Os"
                                                          ],
                                              "quip":  "Densest element flex! Unfortunately, every science nerd in the lobby reached for Osmium first!"
                                          },
                                          {
                                              "name":  "Molybdenum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Mo"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oganesson",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Og"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nobelium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "No"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhodium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Europium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Eu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antimony",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thorium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Th"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Strontium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zirconium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Zr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Polonium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Po"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Californium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Cf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neodymium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Nd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Radon",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bromine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Br"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Xenon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Xe"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chromium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cobalt",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Co"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Boron",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "B"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Argon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ar"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Krypton",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Kr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Phosphorus",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "P"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iodine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "I"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fluorine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "F"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Plutonium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Pu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Silicon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Si"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chlorine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Potassium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "K"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ne"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sodium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Na"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copper",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Cu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nitrogen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "N"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iron",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Fe"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gold",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Au"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hydrogen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "H"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Carbon",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "C"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oxygen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "O"
                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a famous golf tournament or major championship.",
                          "hint":  "PGA, LPGA, and international golf events.",
                          "answers":  [
                                          {
                                              "name":  "Evian Championship",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Founded in 1994 on the shores of Lake Geneva in France, it became women\u0027s golf\u0027s fifth official major championship in 2013."
                                          },
                                          {
                                              "name":  "Scottish Open",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "BMW Championship",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arnold Palmer Invitational",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Memorial Tournament",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solheim Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Presidents Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Players Championship",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tour Championship",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Waste Management Phoenix Open",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ryder Cup",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "PGA Championship",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "US Open",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Open Championship",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Masters",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a famous street food from anywhere in the world.",
                          "hint":  "Iconic grab-and-go foods.",
                          "answers":  [
                                          {
                                              "name":  "Chorrillana",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "A beloved Valparaiso, Chile street platter of hand-cut fries piled with sliced beef, caramelized onions, and fried eggs."
                                          },
                                          {
                                              "name":  "Chorrillana",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chorrillana",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vada Pav",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Takoyaki",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Okonomiyaki",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pani Puri",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arepas",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Banh Mi",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Elote",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Baozi",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Samosa",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Empanada",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Crepe",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Falafel",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Churros",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shawarma",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gyro",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pretzel",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kebabs",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Corn Dog",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dumplings",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ramen",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burrito",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hot Dog",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pizza",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tacos",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Arts \u0026 Music",
                          "prompt":  "Name a famous musical instrument.",
                          "hint":  "Strings, woodwinds, brass, percussion, or rare folk instruments.",
                          "wikiBank":  "musical_instruments",
                          "answers":  [
                                          {
                                              "name":  "Glass Armonica",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Glass Harmonica"
                                                          ],
                                              "quip":  "Invented by Benjamin Franklin in 1761 using nested spinning glass bowls played with wet fingers."
                                          },
                                          {
                                              "name":  "Theremin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hurdy-Gurdy",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Erhu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sitar",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Harpsichord",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oboe",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saxophone",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cello",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trumpet",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Piano",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guitar",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Violin",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous architect whose last name starts with \"B\", \"G\", or \"M\".",
                          "hint":  "Narrowed challenge — 2,000+ verified architects!",
                          "answers":  [
                                          {
                                              "name":  "Luis Barragan",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Mexican modernist architect who won the 1980 Pritzker Prize for his serene, vividly colored concrete walls and water courtyards."
                                          },
                                          {
                                              "name":  "Tadao Ando",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Renzo Piano",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rem Koolhaas",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bjarke Ingels",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norman Foster",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Santiago Calatrava",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mies van der Rohe",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Le Corbusier",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "I. M. Pei",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zaha Hadid",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antoni Gaudi",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frank Gehry",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gustave Eiffel",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frank Lloyd Wright",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "type":  "last_name_starts_with_any",
                                       "value":  [
                                                     "b",
                                                     "g",
                                                     "m"
                                                 ]
                                   }
                      },
                      {
                          "category":  "Pop Culture \u0026 Movies",
                          "prompt":  "Name a famous movie villain.",
                          "hint":  "Unforgettable antagonists from cinema.",
                          "answers":  [
                                          {
                                              "name":  "Anton Chigurh",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Javier Bardem\u0027s chilling hitman in No Country for Old Men (2007) was rated by forensic psychiatrists as cinema\u0027s most realistic psychopath."
                                          },
                                          {
                                              "name":  "Nurse Ratched",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hans Landa",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Keyser Soze",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "HAL 9000",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norman Bates",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hannibal Lecter",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Agent Smith",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sauron",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ursula",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maleficent",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cruella de Vil",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Scar",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Magneto",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Green Goblin",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Loki",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pennywise",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Freddy Krueger",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Voldemort",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thanos",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Joker",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Darth Vader",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  12,
    "date":  "2026-12-22",
    "title":  "Brillion #12",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"L\".",
                          "hint":  "At least 25 sovereign countries contain the letter L.",
                          "answers":  [
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "The only sovereign nation in Africa where Spanish is an official language."
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tuvalu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Palau",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lesotho",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Timor-Leste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marshall Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solomon Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Seychelles",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malawi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Central African Republic",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Lucia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liechtenstein",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moldova",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liberia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sierra Leone",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belize",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mali",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Laos",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Latvia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malta",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithuania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belarus",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Angola",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maldives",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Senegal",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luxembourg",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Albania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "El Salvador",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Somalia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mongolia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovakia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Libya",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bulgaria",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bolivia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sri Lanka",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lebanon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Algeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guatemala",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nepal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bangladesh",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Venezuela",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malaysia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iceland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Finland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chile",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belgium",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Philippines",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Israel",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Colombia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Poland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Portugal",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Netherlands",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ireland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thailand",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "New Zealand",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Switzerland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Italy",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Australia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brazil",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Periodic Table",
                          "prompt":  "Name a chemical element whose English name contains the letter \"I\".",
                          "hint":  "96 valid elements!",
                          "answers":  [
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  "Element 91 — one of the rarest and most expensive naturally occurring radioactive elements on Earth."
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Praseodymium",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ytterbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lutetium",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhenium",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iridium",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Titanium",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Silicon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithium",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bismuth",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Calcium",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sodium",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aluminum",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chlorine",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iron",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Silver",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Helium",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "i",
                                       "type":  "contains_letter"
                                   }
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a famous soccer / football club anywhere in the world.",
                          "hint":  "8,900+ clubs worldwide.",
                          "wikiBank":  "football_clubs",
                          "answers":  [
                                          {
                                              "name":  "Bournemouth",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Founded in 1899 as Boscombe F.C., the club climbed from near liquidation in League Two in 2009 to the Premier League in just six years."
                                          },
                                          {
                                              "name":  "Athletic Bilbao",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Real Sociedad",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Freiburg",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Atalanta",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ajax",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Benfica",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Celtic",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roma",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arsenal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chelsea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liverpool",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "AC Milan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Real Madrid",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barcelona",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Manchester United",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a traditional dish, soup, or meal starting with \"F\", \"C\", or \"B\".",
                          "hint":  "Narrowed challenge — 3,000+ verified world dishes!",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Fanesca",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "A rich Ecuadorian Holy Week soup traditionally cooked with 12 grains and salted cod, symbolizing the Twelve Apostles."
                                          },
                                          {
                                              "name":  "Fanesca",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fanesca",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vada Pav",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chaat",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Takoyaki",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shakshuka",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Feijoada",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pad Thai",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Banh Mi",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pani Puri",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pho",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ramen",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Curry",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tacos",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Biryani",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pizza",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pasta",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sushi",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burger",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "type":  "starts_with_any",
                                       "value":  [
                                                     "f",
                                                     "c",
                                                     "b"
                                                 ]
                                   }
                      },
                      {
                          "category":  "Myth \u0026 Folklore",
                          "prompt":  "Name a famous mythological creature or legendary beast.",
                          "hint":  "Beings from Greek, Norse, Asian, Celtic, or world folklore.",
                          "wikiBank":  "mythological_creatures",
                          "answers":  [
                                          {
                                              "name":  "Bakunawa",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "A colossal moon-eating sea serpent dragon from Philippine mythology blamed for lunar eclipses."
                                          },
                                          {
                                              "name":  "Qilin",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Kirin"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Simurgh",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Selkie",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Manticore",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Banshee",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Basilisk",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Griffin",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Minotaur",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pegasus",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dragon",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Unicorn",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Phoenix",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous film or stage actor whose last name starts with \"M\", \"H\", or \"S\".",
                          "hint":  "Narrowed challenge — 5,000+ verified actors!",
                          "wikiBank":  "actors",
                          "answers":  [
                                          {
                                              "name":  "Toshiro Mifune",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Starred in 16 Akira Kurosawa classics from Rashomon to Seven Samurai, directly inspiring Clint Eastwood\u0027s \"Man with No Name\" and Star Wars\u0027 Obi-Wan."
                                          },
                                          {
                                              "name":  "Isabelle Huppert",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mads Mikkelsen",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tony Leung",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tilda Swinton",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cillian Murphy",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cate Blanchett",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Denzel Washington",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Viola Davis",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tom Hanks",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Meryl Streep",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brad Pitt",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Scarlett Johansson",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Leonardo DiCaprio",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tom Cruise",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Robert Downey Jr.",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "type":  "last_name_starts_with_any",
                                       "value":  [
                                                     "m",
                                                     "h",
                                                     "s"
                                                 ]
                                   }
                      },
                      {
                          "category":  "Pop Culture \u0026 Movies",
                          "prompt":  "Name a feature film (any genre or decade).",
                          "hint":  "12,000+ verified feature films.",
                          "wikiBank":  "movies",
                          "answers":  [
                                          {
                                              "name":  "Satantango",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Sátántangó"
                                                          ],
                                              "quip":  "Bela Tarr\u0027s hypnotic 7-hour 1994 Hungarian black-and-white masterpiece filmed in long unbroken tracking shots."
                                          },
                                          {
                                              "name":  "Satantango",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Sátántangó"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Satantango",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Sátántangó"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stalker",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "In the Mood for Love",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Seven Samurai",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Persona",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Amelie",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Parasite",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Spirited Away",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Whiplash",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Interstellar",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Inception",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Godfather",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pulp Fiction",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Matrix",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Titanic",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Avatar",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Star Wars",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Avengers",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  13,
    "date":  "2026-12-23",
    "title":  "Brillion #13",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"M\".",
                          "hint":  "At least 25 sovereign countries contain the letter M.",
                          "answers":  [
                                          {
                                              "name":  "Sao Tome and Principe",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Comoros",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Timor-Leste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominica",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marshall Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Micronesia",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Geography — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Suriname",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritania",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solomon Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gambia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malawi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Turkmenistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritius",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moldova",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Samoa",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "San Marino",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Namibia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mozambique",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Macedonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Montenegro",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mali",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zambia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oman",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malta",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Armenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Monaco",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cameroon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yemen",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maldives",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luxembourg",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zimbabwe",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Somalia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Myanmar",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mongolia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guatemala",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cambodia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Romania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Madagascar",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Panama",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bahamas",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malaysia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Arab Emirates",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Morocco",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jamaica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Denmark",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belgium",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Colombia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vietnam",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Kingdom",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Germany",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mexico",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Chemical Element",
                          "prompt":  "Name a chemical element whose English name contains the letter \"R\".",
                          "hint":  "Any of the 118 elements containing R.",
                          "answers":  [
                                          {
                                              "name":  "Praseodymium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Flerovium",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Fl"
                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Chemical Element — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Roentgenium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Rg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dysprosium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Dy"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Meitnerium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Mt"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Livermorium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Lv"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ytterbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Yb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Darmstadtium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Ds"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Erbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Er"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Terbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Tb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Promethium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copernicium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Cn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhenium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Re"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bohrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Bh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Samarium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ruthenium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ru"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lawrencium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Lr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Seaborgium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tellurium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Te"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rutherfordium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yttrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Y"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Berkelium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Bk"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fermium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Fm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cerium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ce"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Curium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Cm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhodium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Europium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Eu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rubidium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thorium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Th"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Strontium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iridium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ir"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zirconium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Zr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Americium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Am"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Germanium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ge"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Californium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Francium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Fr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ba"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Beryllium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Be"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Radon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Rn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bromine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Br"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Radium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ra"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chromium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arsenic",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "As"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Boron",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "B"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Argon",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ar"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Krypton",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Kr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Phosphorus",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "P"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fluorine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "F"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sulfur",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "S"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uranium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "U"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chlorine",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Cl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mercury",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Hg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copper",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Cu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nitrogen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "N"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Silver",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Ag"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iron",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Fe"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hydrogen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "H"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Carbon",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "C"
                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a World Cup or World Championship competition (name includes \"World\").",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "sports_competitions",
                          "answers":  [
                                          {
                                              "name":  "2023 ICC Women\u0027s T20 World Cup",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Evian Championship",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copa Sudamericana",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Six Nations",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Davis Cup",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Giro d\u0027Italia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ryder Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "UEFA Europa League",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "NBA Finals",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stanley Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Wimbledon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tour de France",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Masters",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "US Open",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Super Bowl",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "FIFA World Cup",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Olympic Games",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "world"
                                                 ],
                                       "type":  "contains_word_any"
                                   }
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a famous food, dessert, snack, or culinary dish worldwide.",
                          "hint":  "7,500+ verified global foods \u0026 dishes.",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Stellaria media",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pootharekulu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Baklava",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kulfi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cannoli",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Churros",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tiramisu",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croissant",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gelato",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Macaron",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cheesecake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brownie",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Donut",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pancake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ice Cream",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chocolate Cake",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pizza",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cookies",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Dates \u0026 Holidays",
                          "prompt":  "Name a famous cathedral, basilica, or abbey (name includes Cathedral, Basilica, or Abbey).",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "places_of_worship",
                          "answers":  [
                                          {
                                              "name":  "St. Andrew\u0027s Basilica, Arthunkal",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Borobudur",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kinkaku-ji",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Meenakshi Temple",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lotus Temple",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hagia Sophia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Angkor Wat",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Golden Temple",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sagrada Familia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Blue Mosque",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Westminster Abbey",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "St. Peter\u0027s Basilica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pantheon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kaaba",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Notre-Dame",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Church",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mosque",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Temple",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "cathedral",
                                                     "basilica",
                                                     "abbey"
                                                 ],
                                       "type":  "contains_word_any"
                                   }
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous architect whose last name starts with \"M\", \"S\", or \"B\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "architects",
                          "answers":  [
                                          {
                                              "name":  "Aurelija Stancikienė",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Antal Palóczy",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luis Barragan",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tadao Ando",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Renzo Piano",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norman Foster",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Alvar Aalto",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zaha Hadid",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "I. M. Pei",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Le Corbusier",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antoni Gaudi",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frank Gehry",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gustave Eiffel",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Christopher Wren",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Michelangelo",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frank Lloyd Wright",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Leonardo da Vinci",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "m",
                                                     "s",
                                                     "b"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   }
                      },
                      {
                          "category":  "World Cities",
                          "prompt":  "Name a city anywhere in the world.",
                          "hint":  "151,000+ verified world cities!",
                          "answers":  [
                                          {
                                              "name":  "Eleanor",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion gem out of tens of thousands — soaring to the peak of the sky!"
                                          },
                                          {
                                              "name":  "Reykjavik",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dubrovnik",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kyoto",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chicago",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "London",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tokyo",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "world_cities"
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  14,
    "date":  "2026-12-24",
    "title":  "Brillion #14",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"N\".",
                          "hint":  "At least 25 sovereign countries contain the letter N.",
                          "answers":  [
                                          {
                                              "name":  "Sao Tome and Principe",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nauru",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Vincent and the Grenadines",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Eswatini",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vanuatu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominica",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guinea-Bissau",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Geography — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Saint Kitts and Nevis",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marshall Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burundi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Suriname",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Micronesia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritania",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tonga",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antigua and Barbuda",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solomon Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brunei",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tajikistan",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burkina Faso",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kyrgyzstan",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Benin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Lucia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Turkmenistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Central African Republic",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gabon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Grenada",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liechtenstein",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guyana",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bhutan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "San Marino",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Botswana",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Namibia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bahrain",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Guinea",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sierra Leone",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Macedonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uzbekistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andorra",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Montenegro",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Sudan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Azerbaijan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Papua New Guinea",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Niger",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trinidad and Tobago",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oman",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bosnia and Herzegovina",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Estonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rwanda",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithuania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kazakhstan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Congo",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Armenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Angola",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Monaco",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yemen",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cameroon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tunisia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Albania",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Senegal",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uganda",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Myanmar",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nicaragua",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tanzania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mongolia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vatican City",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Honduras",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sudan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ghana",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sri Lanka",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lebanon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jordan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Romania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Afghanistan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Panama",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nepal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bangladesh",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hungary",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kenya",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Venezuela",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Arab Emirates",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Taiwan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iceland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nigeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Finland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Singapore",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Korea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pakistan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Denmark",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Philippines",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iran",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norway",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Indonesia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vietnam",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Poland",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Netherlands",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ukraine",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ireland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "New Zealand",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thailand",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sweden",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Argentina",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Switzerland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Spain",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Kingdom",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Germany",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "India",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Japan",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "France",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Canada",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "China",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United States",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Periodic Table",
                          "prompt":  "Name a scientist who lived to be over 80 years old.",
                          "hint":  "5,000+ verified scientists who lived past age 80!",
                          "answers":  [
                                          {
                                              "name":  "Pēteris Dreimanis",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rita Levi-Montalcini",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Freeman Dyson",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Katherine Johnson",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Grace Hopper",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nikola Tesla",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Isaac Newton",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "scientists_over_80"
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a basketball player who has played in the NBA.",
                          "hint":  "6,500+ verified players across NBA history!",
                          "answers":  [
                                          {
                                              "name":  "Jeff Green",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arvydas Sabonis",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Manu Ginobili",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dirk Nowitzki",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stephen Curry",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "LeBron James",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Michael Jordan",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "basketball_nba"
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a traditional dish or food with a one-word name (e.g. Paella, Ramen, Biryani).",
                          "hint":  "Specific deep-trivia challenge — 1,500–5,000+ verified answers!",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Mazout",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Garcinia magnifolia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pu-erh",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yerba Mate",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rooibos",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kombucha",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Horchata",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Matcha",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Masala Chai",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cold Brew",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oolong",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Espresso",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Latte",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cappuccino",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Green Tea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Coffee",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tea",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Water",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Orange Juice",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  1,
                                       "type":  "word_count"
                                   }
                      },
                      {
                          "category":  "Dates \u0026 Holidays",
                          "prompt":  "Name a famous historical battle, war, or peace treaty.",
                          "hint":  "8,300+ historical events worldwide.",
                          "wikiBank":  "historical_events",
                          "answers":  [
                                          {
                                              "name":  "Battle of Thermopylae",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Fought in 480 BC at a narrow coastal pass in Greece, where King Leonidas\u0027s small coalition held off Xerxes\u0027s vast Persian army for three days."
                                          },
                                          {
                                              "name":  "Battle of Hastings",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Treaty of Westphalia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Battle of Trafalgar",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Peloponnesian War",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Battle of Waterloo",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Treaty of Versailles",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Battle of Gettysburg",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hundred Years\u0027 War",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "American Civil War",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vietnam War",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cold War",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Korean War",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "World War I",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "World War II",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "American Revolution",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous poet or playwright whose last name starts with \"B\", \"M\", or \"S\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "poets_playwrights",
                          "answers":  [
                                          {
                                              "name":  "Davíð Stefánsson",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Wislawa Szymborska",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rainer Maria Rilke",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Federico Garcia Lorca",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rabindranath Tagore",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sappho",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pablo Neruda",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Langston Hughes",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Emily Dickinson",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oscar Wilde",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Robert Frost",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maya Angelou",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Edgar Allan Poe",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Homer",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "William Shakespeare",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dr. Seuss",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "b",
                                                     "m",
                                                     "s"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   }
                      },
                      {
                          "category":  "Literature",
                          "prompt":  "Name a published book or novel with a one-word title (e.g. Dune, Dracula, Beloved).",
                          "hint":  "Specific deep-trivia challenge — 1,500–5,000+ verified answers!",
                          "answers":  [
                                          {
                                              "name":  "Bondwomen",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "August 44",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Middlemarch",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Beloved",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Macbeth",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hamlet",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Great Gatsby",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "books_novels",
                          "rule":  {
                                       "value":  1,
                                       "type":  "word_count"
                                   }
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  15,
    "date":  "2026-12-25",
    "title":  "Brillion #15",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"O\".",
                          "hint":  "At least 25 sovereign countries contain the letter O.",
                          "answers":  [
                                          {
                                              "name":  "Sao Tome and Principe",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Comoros",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lesotho",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Timor-Leste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominica",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cabo Verde",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Micronesia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tonga",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Djibouti",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Solomon Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Togo",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burkina Faso",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gabon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moldova",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Samoa",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Geography — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Botswana",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "San Marino",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mozambique",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andorra",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Macedonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sierra Leone",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Montenegro",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Sudan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trinidad and Tobago",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Laos",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bosnia and Herzegovina",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oman",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Estonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barbados",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Congo",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Monaco",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Angola",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cameroon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luxembourg",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Somalia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "El Salvador",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mongolia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slovakia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Honduras",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Georgia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bolivia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lebanon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ecuador",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jordan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cambodia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Romania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ethiopia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croatia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Costa Rica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Morocco",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Singapore",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Korea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norway",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Colombia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Indonesia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Poland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Portugal",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Africa",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Korea",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Kingdom",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mexico",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Chemical Element",
                          "prompt":  "Name a chemical element whose English name contains the letter \"T\".",
                          "hint":  "Any of the 118 elements containing T.",
                          "answers":  [
                                          {
                                              "name":  "Thulium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Tm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roentgenium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Rg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Meitnerium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Mt"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ytterbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Yb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Darmstadtium",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Ds"
                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Chemical Element — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Lutetium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Lu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Terbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Tb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Promethium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Pm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Astatine",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "At"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ruthenium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ru"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Technetium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Tc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tantalum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ta"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tennessine",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ts"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Actinium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ac"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tellurium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Te"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rutherfordium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yttrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Y"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thallium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Tl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lanthanum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "La"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antimony",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Sb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neptunium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Np"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thorium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Th"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Strontium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Sr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Einsteinium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Es"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bismuth",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Bi"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tungsten",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "W"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cobalt",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Co"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Krypton",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Kr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tin",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Sn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Plutonium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Pu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Li"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Titanium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Ti"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Potassium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "K"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Platinum",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Pt"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nitrogen",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "N"
                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a famous professional tennis player.",
                          "hint":  "7,900+ pro tennis players.",
                          "wikiBank":  "tennis_champions",
                          "answers":  [
                                          {
                                              "name":  "Goran Ivanisevic",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "In 2001, the Croatian left-hander became the only wild-card entry in history to win the Wimbledon men\u0027s singles title."
                                          },
                                          {
                                              "name":  "Gustavo Kuerten",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marat Safin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Justine Henin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Li Na",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andy Murray",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Carlos Alcaraz",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iga Swiatek",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pete Sampras",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Venus Williams",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maria Sharapova",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andre Agassi",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bjorn Borg",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roger Federer",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rafael Nadal",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Novak Djokovic",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Serena Williams",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a traditional soup, stew, or broth.",
                          "hint":  "Soups, chowders, stews \u0026 broths worldwide.",
                          "answers":  [
                                          {
                                              "name":  "Ugali",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Food \u0026 Drink — soaring to the top of the sky!"
                                          },
                                          {
                                              "name":  "Bouillabaisse",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Borscht",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gazpacho",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pho",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Clam Chowder",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tomato Soup",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "a",
                                       "type":  "contains_letter"
                                   },
                          "wikiBank":  "soups"
                      },
                      {
                          "category":  "World Culture",
                          "prompt":  "Name a famous holiday or cultural festival.",
                          "hint":  "Celebrations \u0026 festivals worldwide.",
                          "answers":  [
                                          {
                                              "name":  "Whuppity Scoorie Day",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche starlight-to-brillion gem in World Culture!"
                                          },
                                          {
                                              "name":  "Songkran",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Diwali",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Carnival",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hanukkah",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Christmas",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Halloween",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "holidays"
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous singer or musician whose last name starts with \"B\", \"J\", or \"M\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "musicians_singers",
                          "answers":  [
                                          {
                                              "name":  "Bill McKinney",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Fela Kuti",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nina Simone",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bjork",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ryuichi Sakamoto",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Serge Gainsbourg",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "David Bowie",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stevie Wonder",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aretha Franklin",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bob Marley",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Elton John",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Beyonce",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Adele",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Freddie Mercury",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Michael Jackson",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Taylor Swift",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Elvis Presley",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "b",
                                                     "j",
                                                     "m"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   }
                      },
                      {
                          "category":  "Cinema",
                          "prompt":  "Name a feature film with a one-word title (e.g. Jaws, Parasite, Inception).",
                          "hint":  "Specific deep-trivia challenge — 1,500–5,000+ verified answers!",
                          "answers":  [
                                          {
                                              "name":  "Linewatch",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "La piste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rashomon",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chinatown",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Parasite",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Inception",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Titanic",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "movies",
                          "rule":  {
                                       "value":  1,
                                       "type":  "word_count"
                                   }
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  16,
    "date":  "2026-12-26",
    "title":  "Brillion #16",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a country whose English name contains the letter \"R\".",
                          "hint":  "At least 25 sovereign countries contain the letter R.",
                          "answers":  [
                                          {
                                              "name":  "Sao Tome and Principe",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nauru",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kiribati",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Comoros",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saint Vincent and the Grenadines",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Timor-Leste",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Equatorial Guinea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Marshall Islands",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burundi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cabo Verde",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Suriname",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Micronesia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritania",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antigua and Barbuda",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Eritrea",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Geography — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Brunei",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Burkina Faso",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kyrgyzstan",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Central African Republic",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Turkmenistan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Grenada",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mauritius",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "San Marino",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bahrain",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Macedonia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andorra",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sierra Leone",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liberia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Montenegro",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Azerbaijan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Niger",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trinidad and Tobago",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bosnia and Herzegovina",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rwanda",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cyprus",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barbados",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Armenia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Paraguay",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belarus",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cameroon",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luxembourg",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Myanmar",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "El Salvador",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nicaragua",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Honduras",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Serbia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Georgia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uruguay",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bulgaria",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sri Lanka",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Algeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ecuador",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Qatar",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jordan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Madagascar",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Romania",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croatia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Syria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dominican Republic",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hungary",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Costa Rica",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Morocco",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "United Arab Emirates",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nigeria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iraq",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Austria",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Singapore",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "North Korea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Denmark",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Israel",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iran",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Norway",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Saudi Arabia",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Peru",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ukraine",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Portugal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Netherlands",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ireland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Africa",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Greece",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Turkey",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "South Korea",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Argentina",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Switzerland",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Australia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Germany",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brazil",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "France",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Russia",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Chemical Element",
                          "prompt":  "Name a chemical element whose English name contains the letter \"U\".",
                          "hint":  "Any of the 118 elements containing U.",
                          "answers":  [
                                          {
                                              "name":  "Praseodymium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protactinium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pa"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thulium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Tm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Flerovium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Fl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Holmium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Ho"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roentgenium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Rg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Livermorium",
                                              "tier":  "brillion",
                                              "aliases":  [
                                                              "Lv"
                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Chemical Element — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Meitnerium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Mt"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dysprosium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Dy"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hassium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Hs"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ytterbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Yb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Darmstadtium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Ds"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Erbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Er"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lutetium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Lu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Terbium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Tb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dubnium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Db"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hafnium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Hf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Promethium",
                                              "tier":  "deep_cut",
                                              "aliases":  [
                                                              "Pm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copernicium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Cn"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gadolinium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Gd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nihonium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Nh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Samarium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhenium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Re"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bohrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Bh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moscovium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Mc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ruthenium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ru"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lawrencium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Lr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Seaborgium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Technetium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Tc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tantalum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ta"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Niobium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Nb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Actinium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ac"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tellurium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Te"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mendelevium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Md"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rutherfordium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yttrium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Y"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thallium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Tl"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lanthanum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "La"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Berkelium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Bk"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Osmium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Os"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fermium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Fm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cerium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Ce"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Molybdenum",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Mo"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Indium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "In"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Nobelium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "No"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rhodium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Rh"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Curium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Cm"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Europium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Eu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Scandium",
                                              "tier":  "rare",
                                              "aliases":  [
                                                              "Sc"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neptunium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Np"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vanadium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "V"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rubidium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Rb"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Thorium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Th"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Strontium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Sr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iridium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ir"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Zirconium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Zr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Polonium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Po"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Americium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Am"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Germanium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ge"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cadmium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Californium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cf"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Selenium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Se"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cesium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cs"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gallium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ga"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Einsteinium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Es"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Palladium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Pd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neodymium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Nd"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Francium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Fr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ba"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bismuth",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Bi"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Beryllium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Be"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tungsten",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "W"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Radium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Ra"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chromium",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "Cr"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Phosphorus",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "P"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fluorine",
                                              "tier":  "schooler",
                                              "aliases":  [
                                                              "F"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Plutonium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Pu"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Magnesium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Mg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sulfur",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "S"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lithium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Li"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Titanium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Ti"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Uranium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "U"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mercury",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Hg"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Potassium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "K"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Platinum",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Pt"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aluminum",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Al"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sodium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Na"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Calcium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "Ca"
                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Helium",
                                              "tier":  "plankton",
                                              "aliases":  [
                                                              "He"
                                                          ],
                                              "quip":  ""
                                          }
                                      ]
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a famous soccer / football club anywhere in the world (containing the letter \"E\").",
                          "hint":  "8,900+ clubs worldwide.",
                          "wikiBank":  "football_clubs",
                          "answers":  [
                                          {
                                              "name":  "Bournemouth",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Athletic Bilbao",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Sports — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Real Sociedad",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Freiburg",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Atalanta",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ajax",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Benfica",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Celtic",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roma",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arsenal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chelsea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Liverpool",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "AC Milan",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Real Madrid",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Barcelona",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Manchester United",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "e",
                                       "type":  "contains_letter"
                                   }
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a famous food, dessert, snack, or culinary dish worldwide (containing the letter \"A\").",
                          "hint":  "7,500+ verified global foods \u0026 dishes.",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Pootharekulu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Baklava",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kulfi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cannoli",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Churros",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Food \u0026 Drink — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Tiramisu",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croissant",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gelato",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Macaron",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cheesecake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brownie",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Donut",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pancake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ice Cream",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chocolate Cake",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pizza",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cookies",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "a",
                                       "type":  "contains_letter"
                                   }
                      },
                      {
                          "category":  "World Heritage",
                          "prompt":  "Name a famous church or chapel named after a Saint (starts with \"St.\" or \"Saint\").",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "answers":  [
                                          {
                                              "name":  "St. Marineh Church, Mush",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Al-Fuqair Mosque",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Angkor Wat",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hagia Sophia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sagrada Familia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Notre-Dame",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Taj Mahal",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mecca",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "places_of_worship",
                          "rule":  {
                                       "value":  [
                                                     "st.",
                                                     "st ",
                                                     "saint "
                                                 ],
                                       "type":  "starts_with_any"
                                   }
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous film director whose last name starts with \"S\", \"C\", or \"M\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "directors",
                          "answers":  [
                                          {
                                              "name":  "Michael Manasseri",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Akira Kurosawa",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andrei Tarkovsky",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Wong Kar-wai",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ingmar Bergman",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Federico Fellini",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hayao Miyazaki",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Denis Villeneuve",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bong Joon-ho",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Wes Anderson",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Quentin Tarantino",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Martin Scorsese",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stanley Kubrick",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Alfred Hitchcock",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Steven Spielberg",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Christopher Nolan",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "James Cameron",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "s",
                                                     "c",
                                                     "m"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   }
                      },
                      {
                          "category":  "Pop Culture \u0026 Movies",
                          "prompt":  "Name a published book or novel whose title includes the word \"of\" (e.g. Lord of the Flies).",
                          "hint":  "Specific deep-trivia challenge — 1,500–5,000+ verified answers!",
                          "wikiBank":  "books_novels",
                          "answers":  [
                                          {
                                              "name":  "Ecstasy. A book of happiness",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Master and Margarita",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "One Hundred Years of Solitude",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Crime and Punishment",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Catch-22",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dune",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brave New World",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fahrenheit 451",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frankenstein",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moby-Dick",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "1984",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "To Kill a Mockingbird",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Great Gatsby",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pride and Prejudice",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Harry Potter",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Hobbit",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Lord of the Rings",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "of"
                                                 ],
                                       "type":  "contains_word_any"
                                   }
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  17,
    "date":  "2026-12-27",
    "title":  "Brillion #17",
    "questions":  [
                      {
  "category": "Geography",
  "prompt": "Name a country ranked in the bottom 5 of its continent by population.",
  "hint": "Think of microstates and small island or coastal nations across all 6 inhabited continents.",
  "answers": [
    {
      "name": "Sao Tome and Principe",
      "tier": "brillion",
      "aliases": [],
      "quip": "Africa’s second-smallest sovereign nation, an equatorial island state in the Gulf of Guinea with roughly 230,000 residents."
    },
    {
      "name": "Nauru",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Tuvalu",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Palau",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Marshall Islands",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Micronesia",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Saint Kitts and Nevis",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Saint Vincent and the Grenadines",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Comoros",
      "tier": "deep_cut",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Suriname",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Guyana",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Grenada",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Dominica",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Antigua and Barbuda",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Cabo Verde",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Djibouti",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Timor-Leste",
      "tier": "rare",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "San Marino",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Liechtenstein",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Andorra",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Brunei",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Bahrain",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Seychelles",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Paraguay",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Bolivia",
      "tier": "schooler",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Vatican City",
      "tier": "plankton",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Monaco",
      "tier": "plankton",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Maldives",
      "tier": "plankton",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Uruguay",
      "tier": "plankton",
      "aliases": [],
      "quip": ""
    },
    {
      "name": "Bhutan",
      "tier": "plankton",
      "aliases": [],
      "quip": ""
    }
  ]
},
                      {
                          "category":  "Periodic Table",
                          "prompt":  "Name a famous tree species.",
                          "hint":  "Trees from forests worldwide.",
                          "answers":  [
                                          {
                                              "name":  "Citrusdal orange tree",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Periodic Table — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Baobab",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ginkgo",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sequoia",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Birch",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maple",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Oak",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pine",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "trees",
                          "alt":  {
                                      "category":  "World Geography",
                                      "prompt":  "Name an island anywhere in the world starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "islands",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Malmøya",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Malmøya — a rare world geography pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Maziwi Island",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maly Island",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maly Shantar",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Malo Island",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mitkof Island",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Miangas Island",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Onekotan",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mackenzie King Island",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Manuae",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Montserrat",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mallorca",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mindanao",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name an \"Open\" or \"Cup\" sports tournament (name includes Open or Cup).",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "sports_competitions",
                          "answers":  [
                                          {
                                              "name":  "2022 Women\u0027s Cricket World Cup",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Evian Championship",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Copa Sudamericana",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Six Nations",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Davis Cup",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Giro d\u0027Italia",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ryder Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "UEFA Europa League",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "NBA Finals",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stanley Cup",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Wimbledon",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tour de France",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Masters",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "US Open",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Super Bowl",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "FIFA World Cup",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Olympic Games",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "open",
                                                     "cup"
                                                 ],
                                       "type":  "contains_word_any"
                                   },
                          "alt":  {
                                      "category":  "World Geography",
                                      "prompt":  "Name a lake anywhere in the world starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "lakes",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Otter Lake",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Otter Lake — a rare world geography pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Okrúhle pleso",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maloye Yeravnoye",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Ozero Sabro",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Möckeln",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maindong Co",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Munozero",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mummelsee",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mandioré Lake",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marsh Lake",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mälaren",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mývatn",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mjøsa",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a drink, tea, coffee, or culinary specialty from anywhere in the world (containing the letter \"E\").",
                          "hint":  "7,500+ verified drinks \u0026 dishes.",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Pu-erh",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yerba Mate",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rooibos",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kombucha",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Horchata",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Matcha",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Masala Chai",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cold Brew",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Food \u0026 Drink — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Oolong",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Espresso",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Latte",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cappuccino",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Green Tea",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Coffee",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tea",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Water",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Orange Juice",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "e",
                                       "type":  "contains_letter"
                                   },
                          "alt":  {
                                      "category":  "World Culture",
                                      "prompt":  "Name a museum anywhere in the world starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "museums",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Musée du Vieux Toulouse",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Musée du Vieux Toulouse — a rare world culture pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Mingachevir City History Museum",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Midgard Viking Centre",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museum of the Dog",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museo Sefardí",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museum of Contemporary Art of Rosario",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museu da Água",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Melikhovo",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Montefiore Windmill",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mondsee Abbey",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mausoleum at Halicarnassus",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museum of Modern Art",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Museum of Philistine Culture",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Everyday Objects",
                          "prompt":  "Name an item you might pack in a suitcase for a trip.",
                          "hint":  "Think beyond the obvious everyday staples — niche objects rise highest!",
                          "wikiBank":  "everyday_objects",
                          "answers":  [
                                          {
                                              "name":  "Induction furnace",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Induction furnace — a clever, rarely-thought-of everyday object that rises straight to Brillion."
                                          },
                                          {
                                              "name":  "Dopp Kit",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Collar Stays",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shoe Horn",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Garment Steamer",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luggage Scale",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Money Belt",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Neck Pillow",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Travel Adapter",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Luggage Tag",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lint Roller",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Packing Cubes",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sleep Mask",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Deodorant",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sunglasses",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pajamas",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Umbrella",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hairbrush",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sunscreen",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Toothbrush",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Socks",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shirt",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Passport",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Phone Charger",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Underwear",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shoes",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "alt":  {
                                      "category":  "Architecture",
                                      "prompt":  "Name a famous bridge starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "bridges",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Miloš Sýkora bridge",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Miloš Sýkora bridge — a rare architecture pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Okhtinsky No 3 Bridge",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marmorbroen",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Most Barikádníků",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Malir River Bridge",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marble Bridge",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maribyrnong River Viaduct",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Metekhi bridge",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mellows Bridge",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mkapa Bridge",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mes Bridge",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Monnow Bridge",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mahatma Gandhi Setu",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous novelist whose last name starts with \"A\", \"D\", or \"M\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "novelists",
                          "answers":  [
                                          {
                                              "name":  "Patricia Kennealy-Morrison",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Italo Calvino",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jorge Luis Borges",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kazuo Ishiguro",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gabriel Garcia Marquez",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Haruki Murakami",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "George Orwell",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Virginia Woolf",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Leo Tolstoy",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Fyodor Dostoevsky",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jane Austen",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Charles Dickens",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mark Twain",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Stephen King",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "J. K. Rowling",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "J. R. R. Tolkien",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Agatha Christie",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "a",
                                                     "d",
                                                     "m"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   },
                          "alt":  {
                                      "category":  "Nature \u0026 Wildlife",
                                      "prompt":  "Name a waterfall starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "waterfalls",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Okere Falls",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Okere Falls — a rare nature \u0026 wildlife pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Omanawa Falls",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Matakil Falls",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oakley Creek waterfall",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Middle Quarry Cascade",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Middle Twin Falls",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mountview Falls",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Ozone Falls",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Millstream Falls",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Milmilgee Falls",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Murchison Falls",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Ouzoud Falls",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maletsunyane Falls",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Film \u0026 Stage",
                          "prompt":  "Name a film or stage actor/actress.",
                          "hint":  "26,885+ verified actors \u0026 actresses!",
                          "answers":  [
                                          {
                                              "name":  "Dhafer L\u0027Abidine",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion gem out of tens of thousands — soaring to the peak of the sky!"
                                          },
                                          {
                                              "name":  "Mads Mikkelsen",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tilda Swinton",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cillian Murphy",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Meryl Streep",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tom Hanks",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "a",
                                       "type":  "contains_letter"
                                   },
                          "wikiBank":  "actors",
                          "alt":  {
                                      "category":  "Nature \u0026 Wildlife",
                                      "prompt":  "Name a volcano starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "volcanoes",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Mbetpit",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Mbetpit — a rare nature \u0026 wildlife pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Mount Iō",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Tabor",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Monumento Natural de Los Ajaches",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Recheshnoi",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Dutton",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Overlord",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Osore",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mutnovsky",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Chōkai",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Ararat",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mauna Kea",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Erebus",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  18,
    "date":  "2026-12-28",
    "title":  "Brillion #18",
    "questions":  [
                      {
                          "category":  "Geography",
                          "prompt":  "Name a mountain or peak whose name includes \"Mount\", \"Peak\", or \"Monte\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "answers":  [
                                          {
                                              "name":  "Mount Newall",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Mount Storegutt",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Annapurna",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Matterhorn",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kilimanjaro",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mount Fuji",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mount Everest",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "mountains",
                          "rule":  {
                                       "value":  [
                                                     "mount",
                                                     "peak",
                                                     "monte"
                                                 ],
                                       "type":  "contains_word_any"
                                   },
                          "alt":  {
                                      "category":  "Nature \u0026 Wildlife",
                                      "prompt":  "Name a national park starting with \"M\" or \"O\" whose name starts with a letter from A–M and contains \"A\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "national_parks",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Minerva Hills National Park",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Minerva Hills National Park — a rare nature \u0026 wildlife pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Oolambeyan National Park",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mallanganee National Park",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Clunie National Park",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mounts Iglit–Baco National Park",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Augustus National Park",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Orango Islands National Park",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mljet Nacionalni Park",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Møysalen National Park",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mtirala National Park",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mount Olympus",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mesa Verde National Park",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olympic National Park",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Periodic Table",
                          "prompt":  "Name a famous flower species whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                          "hint":  "Wildflowers \u0026 garden blooms.",
                          "answers":  [
                                          {
                                              "name":  "forking larkspur flower",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Periodic Table — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Edelweiss",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Protea",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Orchid",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tulip",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sunflower",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rose",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "flowers",
                          "alt":  {
                                      "category":  "Nature \u0026 Wildlife",
                                      "prompt":  "Name a species of tree starting with \"M\" or \"O\" whose name contains the letter \"A\" and has at least 4 letters.",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "trees",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Modřín v Jubilejním hájku",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Modřín v Jubilejním hájku — a rare nature \u0026 wildlife pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Oak Fabrykant",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olivera de Cort",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Miracle Pine Tree",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Modřínová alej u Šindelové",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mostov Alley",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olivera del Parc de l\u0027Oreneta",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mostní lípa",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mustahamba oak",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mungyeong Daehari Pine Tree",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oak",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maple",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Magnolia",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a basketball player who is 6\u00277\" (2.00m) or taller.",
                          "hint":  "8,000+ verified tall basketball players worldwide!",
                          "answers":  [
                                          {
                                              "name":  "Ivan Karačić",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arvydas Sabonis",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Yao Ming",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Dirk Nowitzki",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kevin Durant",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shaquille O\u0027Neal",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "LeBron James",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "basketball_tall",
                          "alt":  {
                                      "category":  "Nature \u0026 Wildlife",
                                      "prompt":  "Name a species of flower starting with \"M\" or \"O\" whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "flowers",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "manyflower blackberry",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "manyflower blackberry — a rare nature \u0026 wildlife pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "maroonspot calicoflower",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "manyflower currant",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Monterey spineflower",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "one and a half flower reedgrass",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mexican passionflower",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "oneflower grama",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "moonflower",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Moonflower or moon vine",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maritime Sunflower Borer",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Orchid",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marigold",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Magnolia",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a famous beverage, drink, or cocktail whose name contains the letter \"A\" and has at least 4 letters.",
                          "hint":  "4,500+ verified drinks, teas, sodas \u0026 cocktails!",
                          "answers":  [
                                          {
                                              "name":  "Castel del Monte Cabernet DOC",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Food \u0026 Drink — soaring to the top of the sky!"
                                          },
                                          {
                                              "name":  "Kombucha",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Horchata",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Matcha",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Lemonade",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Coffee",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Water",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "p",
                                       "type":  "contains_letter"
                                   },
                          "wikiBank":  "beverages",
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name a feature film starting with \"M\" or \"O\" whose name starts with a letter from A–M and contains \"A\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "movies",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Monkey Man",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Monkey Man — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Missing in Action 2: The Beginning",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Medea",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Ong-Bak: Muay Thai Warrior",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Original Sin",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mackenna\u0027s Gold",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Man of Iron",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Best Friend\u0027s Wedding",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olympus Has Fallen",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mother!",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Metropolis",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Midnight in Paris",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "On the Waterfront",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Everyday Objects",
                          "prompt":  "Name an item you might find in a bedroom closet or wardrobe.",
                          "hint":  "Think beyond the obvious everyday staples — niche objects rise highest!",
                          "wikiBank":  "everyday_objects",
                          "answers":  [
                                          {
                                              "name":  "Newsprint",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Newsprint — a clever, rarely-thought-of everyday object that rises straight to Brillion."
                                          },
                                          {
                                              "name":  "Cedar Shoe Tree",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Mothballs",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Valet Stand",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trouser Press",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Clothes Brush",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hatbox",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cardigan",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Trench Coat",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cufflinks",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Suspenders",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shoebox",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bow Tie",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sweater",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Scarf",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Suit",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Boots",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Slippers",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bathrobe",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shirt",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pants",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Shoes",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Jacket",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Coat Hanger",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Socks",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Belt",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name a comedy movie starting with \"M\" or \"O\" whose name contains the letter \"A\" and has at least 4 letters.",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "comedy_movies",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "My Big Night",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "My Big Night — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Mr. Robinson Crusoe",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Miss Firecracker",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Motel Hell",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Once Upon a Time in Venice",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mr. Church",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "OSS 117: From Africa with Love",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Miracle in Cell No. 7",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Overboard",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Spy",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mean Girls",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "One Battle After Another",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mona Lisa Smile",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous composer whose last name starts with \"B\", \"M\", or \"S\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "composers",
                          "answers":  [
                                          {
                                              "name":  "Benyamin Bahadori",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Hildegard of Bingen",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Erik Satie",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gustav Mahler",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Claude Debussy",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Sergei Rachmaninoff",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antonio Vivaldi",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frederic Chopin",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pyotr Ilyich Tchaikovsky",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hans Zimmer",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Johann Sebastian Bach",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "John Williams",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Richard Wagner",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Franz Schubert",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ludwig van Beethoven",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Wolfgang Amadeus Mozart",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "b",
                                                     "m",
                                                     "s"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   },
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name an action movie starting with \"M\" or \"O\" whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "action_movies",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Max Havoc: Curse of the Dragon",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Max Havoc: Curse of the Dragon — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Moscow Heat",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Magnificent Butcher",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Muqabla",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Off Limits",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mutant Chronicles",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mosul",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Magadheera",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mandy",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Major Grom: Plague Doctor",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maleficent",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oldboy",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mad Max: Fury Road",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Everyday Objects",
                          "prompt":  "Name an item you might pack in a suitcase that starts with \"A\".",
                          "hint":  "Must match: that starts with \"A\". Rarer answers rise higher!",
                          "wikiBank":  "everyday_objects",
                          "rule":  {
                                       "type":  "starts_with",
                                       "value":  "A"
                                   },
                          "answers":  [
                                          {
                                              "name":  "Apple A16 Bionic",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Apple A16 Bionic — a rare everyday objects pick matching \"that starts with \"A\"\"."
                                          },
                                          {
                                              "name":  "Arm warmer",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "ASUS PadFone",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ant",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aulos",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Association football boots",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Air fryer",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arak",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aioli",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antonov An-2",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Allium sativum",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Axe",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Avena sativa",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name a horror movie starting with \"M\" or \"O\" whose name starts with a letter from A–M and contains \"A\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "horror_movies",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Mystics in Bali",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Mystics in Bali — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Olivia",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Midnight Movies: From the Margin to the Mainstream",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Milo",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Outpost: Black Sun",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Madhouse",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Malabimba – The Malicious Whore",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Opera",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mirrors 2",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Little Eye",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mulholland Drive",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Obsession",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Misery",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      }
                  ]
},
  // Published automatically at 9:00 PM PT
  {
    "id":  19,
    "date":  "2026-12-29",
    "title":  "Brillion #19",
    "questions":  [
                      {
                          "category":  "Everyday Objects",
                          "prompt":  "Name an item you might find in a bedroom closet that starts with \"A\".",
                          "hint":  "Must match: that starts with \"A\". Rarer answers rise higher!",
                          "wikiBank":  "everyday_objects",
                          "rule":  {
                                       "type":  "starts_with",
                                       "value":  "A"
                                   },
                          "answers":  [
                                          {
                                              "name":  "Ancile",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "Ancile — a rare everyday objects pick matching \"that starts with \"A\"\"."
                                          },
                                          {
                                              "name":  "Arm warmer",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "ASUS PadFone",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ant",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aulos",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Association football boots",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Air fryer",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Arak",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Aioli",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Antonov An-2",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Allium sativum",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Axe",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Avena sativa",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name a romance movie starting with \"M\" or \"O\" whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "romance_movies",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Mere Sanam",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Mere Sanam — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Mai Ratima",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Manmadhan",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "One of Those",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mare Nostrum",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Son, My Son!",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "More Than Blue",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mississippi Masala",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Onegin",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "One from the Heart",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maleficent",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mulholland Drive",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Fair Lady",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Periodic Table",
                          "prompt":  "Name a rock, gem, or mineral whose name contains the letter \"A\" and has at least 4 letters.",
                          "hint":  "Minerals, gemstones \u0026 rock types.",
                          "answers":  [
                                          {
                                              "name":  "tetra-auricupride",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Periodic Table — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Tanzanite",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Malachite",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Obsidian",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Quartz",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Emerald",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Diamond",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "rocks_minerals",
                          "alt":  {
                                      "category":  "Pop Culture \u0026 Film",
                                      "prompt":  "Name a TV drama series starting with \"M\" or \"O\" whose name starts with a letter from A–M and contains \"A\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "tv_dramas",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "One Foot in the Grave",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "One Foot in the Grave — a rare pop culture \u0026 film pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Ohsama Sentai King-Ohger",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maestra: Strings of Truth",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "My Lady Jane",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mary Stayed Out All Night",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "One Life to Live",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "McMillan \u0026 Wife",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Master\u0027s Sun",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Moon Embracing the Sun",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mystery Science Theater 3000",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mr. Bean",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Money Heist",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Modern Family",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Sports",
                          "prompt":  "Name a famous professional tennis player (containing the letter \"A\").",
                          "hint":  "7,900+ pro tennis players.",
                          "wikiBank":  "tennis_champions",
                          "answers":  [
                                          {
                                              "name":  "Goran Ivanisevic",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gustavo Kuerten",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Sports — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Marat Safin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Justine Henin",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Li Na",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andy Murray",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Carlos Alcaraz",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Iga Swiatek",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pete Sampras",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Venus Williams",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Maria Sharapova",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andre Agassi",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Bjorn Borg",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Roger Federer",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rafael Nadal",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Novak Djokovic",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Serena Williams",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "a",
                                       "type":  "contains_letter"
                                   },
                          "alt":  {
                                      "category":  "Literature \u0026 Books",
                                      "prompt":  "Name a published book or novel starting with \"M\" or \"O\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "books_novels",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "My Sister\u0027s Keeper",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "My Sister\u0027s Keeper — a rare literature \u0026 books pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Martyrdom of Polycarp",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "On the Principles of Political Economy, And Taxation",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marriage by Compulsion",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Moominland Midwinter",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mangala Sutta",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oroonoko",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Orlando: A Biography",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olonkho",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Murder on the Links",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Macbeth",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Othello",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Much Ado About Nothing",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Food \u0026 Drink",
                          "prompt":  "Name a famous food, dessert, snack, or culinary dish worldwide (containing the letter \"E\").",
                          "hint":  "7,500+ verified global foods \u0026 dishes.",
                          "wikiBank":  "world_foods",
                          "answers":  [
                                          {
                                              "name":  "Garcinia parvifolia",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick in Food \u0026 Drink — soaring all the way to the top of the sky!"
                                          },
                                          {
                                              "name":  "Pootharekulu",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Baklava",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Kulfi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cannoli",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Churros",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Tiramisu",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Croissant",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gelato",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Macaron",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cheesecake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Brownie",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Donut",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pancake",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Ice Cream",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Chocolate Cake",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pizza",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Cookies",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  "e",
                                       "type":  "contains_letter"
                                   },
                          "alt":  {
                                      "category":  "Famous People",
                                      "prompt":  "Name an actor or actress starting with \"M\" or \"O\" whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "actors",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Morgan Fairchild",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Morgan Fairchild — a rare famous people pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "María Valverde",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mark Salling",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mamie Gummer",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oleksii Reznikov",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mouni Roy",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Malaika Arora",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Moon Geun-young",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mallika Sherawat",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "O. J. Simpson",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marilyn Monroe",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mikhail Gorbachev",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marlene Dietrich",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "World History",
                          "prompt":  "Name a famous historical event, battle, or treaty whose name contains the letter \"A\" and has at least 4 letters.",
                          "hint":  "Landmark moments in world history.",
                          "answers":  [
                                          {
                                              "name":  "Prunaru Charge",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche starlight-to-brillion gem in World History!"
                                          },
                                          {
                                              "name":  "Battle of Waterloo",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Magna Carta",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Treaty of Versailles",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "French Revolution",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "World War II",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Moon Landing",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "historical_events",
                          "alt":  {
                                      "category":  "Arts \u0026 Music",
                                      "prompt":  "Name a singer or musician starting with \"M\" or \"O\" whose name starts with a letter from A–M and contains \"A\".",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "musicians_singers",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Mía Maestro",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Mía Maestro — a rare arts \u0026 music pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Olga Buzova",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marni Nixon",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marina Satti",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Monica",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maria Malibran",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Olena Topolia",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mina",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Manu Chao",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Maddie Taylor",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Michael Jackson",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marilyn Monroe",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Marlene Dietrich",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Famous People",
                          "prompt":  "Name a famous painter whose last name starts with \"M\", \"R\", or \"V\".",
                          "hint":  "Narrowed deep-trivia challenge — 1,000+ verified answers!",
                          "wikiBank":  "painters",
                          "answers":  [
                                          {
                                              "name":  "Isidore Verheyden",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  "An ultra-niche Brillion pick matching this narrow challenge!"
                                          },
                                          {
                                              "name":  "Cecil Higgs",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Artemisia Gentileschi",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Johannes Vermeer",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Gustav Klimt",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Caravaggio",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hokusai",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Frida Kahlo",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Salvador Dali",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Rembrandt",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Claude Monet",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Andy Warhol",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Michelangelo",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Raphael",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Edvard Munch",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Leonardo da Vinci",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Vincent van Gogh",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Pablo Picasso",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "rule":  {
                                       "value":  [
                                                     "m",
                                                     "r",
                                                     "v"
                                                 ],
                                       "type":  "last_name_starts_with_any"
                                   },
                          "alt":  {
                                      "category":  "Arts \u0026 Music",
                                      "prompt":  "Name a band or musical group starting with \"M\" or \"O\" whose name contains the letter \"A\" and has at least 4 letters.",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "rock_pop_bands",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Ozomatli",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Ozomatli — a rare arts \u0026 music pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Opera IX",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "MSTRKRFT",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Make Them Suffer",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Moby Grape",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Madrugada",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Michael Schenker Group",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Magic!",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mountain",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Modjo",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Metallica",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "One Direction",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Modern Talking",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      },
                      {
                          "category":  "Literature",
                          "prompt":  "Name a published book or novel whose title includes \"House\", \"Night\", \"Dark\", \"King\", \"Secret\", or \"World\".",
                          "hint":  "Specific deep-trivia challenge — 1,500–5,000+ verified answers!",
                          "answers":  [
                                          {
                                              "name":  "A House Divided",
                                              "tier":  "brillion",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "In Boundlessness",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Middlemarch",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Beloved",
                                              "tier":  "deep_cut",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Macbeth",
                                              "tier":  "rare",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "Hamlet",
                                              "tier":  "schooler",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          },
                                          {
                                              "name":  "The Great Gatsby",
                                              "tier":  "plankton",
                                              "aliases":  [

                                                          ],
                                              "quip":  ""
                                          }
                                      ],
                          "wikiBank":  "books_novels",
                          "rule":  {
                                       "value":  [
                                                     "house",
                                                     "night",
                                                     "dark",
                                                     "king",
                                                     "secret",
                                                     "world"
                                                 ],
                                       "type":  "contains_word_any"
                                   },
                          "alt":  {
                                      "category":  "Arts \u0026 Music",
                                      "prompt":  "Name a musical instrument starting with \"M\" or \"O\" whose name ends in \"E\" or contains \"A\" (at least 4 letters).",
                                      "hint":  "Must match: starting with \"M\" or \"O\". Rarer answers rise higher!",
                                      "wikiBank":  "musical_instruments",
                                      "rule":  {
                                                   "type":  "starts_with_any",
                                                   "value":  [
                                                                 "M",
                                                                 "O"
                                                             ]
                                               },
                                      "answers":  [
                                                      {
                                                          "name":  "Mascioni opus 508",
                                                          "tier":  "brillion",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  "Mascioni opus 508 — a rare arts \u0026 music pick matching \"starting with \"M\" or \"O\"\"."
                                                      },
                                                      {
                                                          "name":  "Mascioni opus 946",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mascioni opus 947",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mascioni opus 1165",
                                                          "tier":  "deep_cut",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mascioni opus 1050",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "mellotron",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "main organ of Nantes Cathedral",
                                                          "tier":  "rare",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "organ of the Oiwake Church",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "organ of the Parnasus Hall",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "organ of the Positiv",
                                                          "tier":  "schooler",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Oboe",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Mandolin",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      },
                                                      {
                                                          "name":  "Organ",
                                                          "tier":  "plankton",
                                                          "aliases":  [

                                                                      ],
                                                          "quip":  ""
                                                      }
                                                  ]
                                  }
                      }
                  ]
}
];

