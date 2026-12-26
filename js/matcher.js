// Smart Answer Matcher for Brillion
// 1. Checks curated question answers (exact + fuzzy autocorrect) so Brillion & Too Clever picks always apply.
// 2. Exhaustive fallback validator against ALL 197 countries, 50 US states, 195 world capitals,
//    and 118 chemical elements whenever a question has a rule (so NO valid answer is ever missed!).

import { DOMAINS, obscurityToTier, satisfiesRule } from './knowledge.js?v=109';
import { getWikiEntriesForQuestion } from './wiki.js?v=109';

export function normalize(str) {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/^(the|a|an)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const alen = a.length;
  const blen = b.length;
  if (alen === 0) return blen;
  if (blen === 0) return alen;

  let prev = new Array(blen + 1);
  let curr = new Array(blen + 1);
  for (let j = 0; j <= blen; j++) prev[j] = j;

  for (let i = 1; i <= alen; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= blen; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    [prev, curr] = [curr, prev];
  }
  return prev[blen];
}

function maxAllowedDistance(target) {
  // Never fuzzy-match pure numbers (like years) or very short words (<= 3 chars)
  if (/^\d+$/.test(target)) return 0;
  if (target.length <= 3) return 0;
  // Autocorrect whenever at least ~75% of the letters match (<= 25% edit distance)!
  return Math.max(1, Math.floor(target.length * 0.25));
}

function inferDomain(question) {
  if (question.domain && DOMAINS[question.domain]) return question.domain;
  const p = (question.prompt || '').toLowerCase();
  if (p.includes('chemical element')) return 'element';
  if (p.includes('us state')) return 'us_state';
  if (p.includes('capital')) return 'capital';
  if (p.includes('country')) return 'country';
  return null;
}

function inferRuleFromPrompt(question) {
  if (question.rule) return question.rule;
  const p = (question.prompt || '');
  let m;
  if ((m = p.match(/exactly (\d+) letters/i))) return { type: 'exact_len', value: Number(m[1]) };
  if ((m = p.match(/(\d+) or fewer letters/i))) return { type: 'max_len', value: Number(m[1]) };
  if ((m = p.match(/(?:at least |)(\d+) or more letters|at least (\d+) letters/i))) return { type: 'min_len_nospace', value: Number(m[1] || m[2]) };
  if ((m = p.match(/exactly (\d+) vowels/i))) return { type: 'exact_vowels', value: Number(m[1]) };
  if ((m = p.match(/at least (\d+) vowels/i))) return { type: 'min_vowels', value: Number(m[1]) };
  if ((m = p.match(/exactly (\d+) consonants/i))) return { type: 'exact_consonants', value: Number(m[1]) };
  if ((m = p.match(/contains the letter ["']([a-z])["']/i))) return { type: 'contains_letter', value: m[1].toLowerCase() };
  if ((m = p.match(/starts with (?:the letter )?["']([a-z])["']/i))) return { type: 'starts_with', value: m[1].toLowerCase() };
  if ((m = p.match(/ends with (?:the letter )?["']([a-z])["']/i))) return { type: 'ends_with', value: m[1].toLowerCase() };
  if (/double letter/i.test(p)) return { type: 'double_letter', value: true };
  return null;
}

// Common redundant category words players naturally omit when typing fast
// (e.g., typing "tomato" for "Tomato Soup", "miso" for "Miso Soup", "everest" for "Mount Everest")
const CATEGORY_NOISE_WORDS = new Set([
  'soup', 'stew', 'broth', 'chowder', 'bisque', 'curry',
  'cheese', 'bread', 'cake', 'pie', 'tea', 'coffee', 'juice', 'sauce', 'salad', 'sandwich',
  'calendar', 'day', 'night', 'festival', 'holiday',
  'ocean', 'sea', 'strait', 'river', 'lake', 'mount', 'mt', 'mountain', 'mountains', 'desert', 'island', 'islands',
  'trilogy', 'movie', 'film', 'series', 'franchise', 'game', 'sport', 'racing', 'club', 'city'
]);

function stripCategoryNoise(normStr) {
  const words = normStr.split(' ').filter(w => w && !CATEGORY_NOISE_WORDS.has(w));
  return words.join(' ').trim();
}

function stripLeadingArticle(normStr) {
  return normStr.replace(/^(?:the|a|an)\s+/, '').trim();
}

const SMALL_PREPOSITIONS = new Set([
  'the', 'a', 'an', 'of', 'and', 'in', 'on', 'at', 'to', 'for', 'by', 'with', 'from', 'de', 'la', 'le', 'di', 'da', 'del', 'du'
]);

// Common flavor/style prefixes players naturally add to foods, pastries & drinks
// (e.g. "vanilla eclaire" -> "Éclair", "chocolate croissant" -> "Croissant", "spicy ramen" -> "Ramen")
const FLAVOR_MODIFIERS = new Set([
  'vanilla', 'chocolate', 'strawberry', 'raspberry', 'blueberry', 'blackberry', 'lemon', 'lime', 'orange',
  'caramel', 'salted', 'pistachio', 'almond', 'hazelnut', 'espresso', 'coffee', 'mocha', 'matcha', 'cinnamon',
  'apple', 'cherry', 'peach', 'mango', 'coconut', 'banana', 'mint', 'peanut', 'butter', 'cream', 'garlic',
  'honey', 'maple', 'spicy', 'sweet', 'sour', 'roasted', 'grilled', 'fried', 'baked', 'smoked', 'iced',
  'hot', 'cold', 'fresh', 'classic', 'glazed', 'frosted', 'powdered', 'stuffed', 'mini', 'double', 'triple',
  'crispy', 'crunchy', 'creamy', 'cheesy', 'plain', 'dark', 'milk', 'white', 'red', 'green', 'black'
]);

function stripFlavorPrefix(normStr) {
  const words = normStr.split(' ').filter(Boolean);
  if (words.length < 2) return normStr;
  let i = 0;
  while (i < words.length - 1 && FLAVOR_MODIFIERS.has(words[i])) i++;
  return i > 0 ? words.slice(i).join(' ') : normStr;
}

// Strip leading/trailing 4-digit years (e.g. "2024 Masters Tournament" -> "masters tournament")
// and small prepositions/articles ("the", "of", "and", etc.) for smart event/title autocorrect!
function stripYearsAndPrepositions(normStr) {
  if (/^\d+$/.test(normStr)) return normStr;
  const noYears = normStr.replace(/^(?:1[89]\d{2}|20\d{2})\s+/, '').replace(/\s+(?:1[89]\d{2}|20\d{2})$/, '');
  const words = noYears.split(' ').filter(w => w && !SMALL_PREPOSITIONS.has(w));
  return words.join(' ').trim();
}

const listExactIndexCache = new WeakMap();

function getExactIndexForHugeList(list, getName) {
  let idx = listExactIndexCache.get(list);
  if (idx) return idx;
  idx = new Map();
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const normCanon = normalize(getName(item));
    if (normCanon && !idx.has(normCanon)) idx.set(normCanon, item);
  }
  listExactIndexCache.set(list, idx);
  return idx;
}

function findInList(normInput, list, getName, getAliases, allowShortForm = true) {
  const normInputNoArt = stripLeadingArticle(normInput);
  const normInputCore = stripYearsAndPrepositions(normInput);

  // Fast O(1) exact index for huge banks (e.g. 151,767 world cities!)
  if (list.length > 5000) {
    const exactMap = getExactIndexForHugeList(list, getName);
    const direct = exactMap.get(normInput) || (allowShortForm && normInputNoArt.length >= 2 ? exactMap.get(normInputNoArt) : null);
    if (direct) return { item: direct, matchedText: getName(direct) };
    // Fast bounded fuzzy check on huge lists (checks matching first letter + close length only)
    const limitIn = maxAllowedDistance(normInput);
    if (limitIn > 0) {
      let bestHuge = null;
      let bestHugeDist = Infinity;
      const firstCh = normInput[0];
      for (const [normCand, item] of exactMap.entries()) {
        if (normCand[0] !== firstCh) continue;
        if (Math.abs(normCand.length - normInput.length) > limitIn) continue;
        const dist = levenshtein(normInput, normCand);
        if (dist <= limitIn && dist < bestHugeDist) {
          bestHugeDist = dist;
          bestHuge = { item, matchedText: getName(item) };
          if (dist === 1) break;
        }
      }
      if (bestHuge) return bestHuge;
    }
    return null;
  }

  // Pass 1: exact normalized match (also matches ignoring leading "the "/"a "/"an ", e.g. "grinch" -> "The Grinch")
  for (const item of list) {
    const normCanon = normalize(getName(item));
    if (normCanon === normInput) return { item, matchedText: getName(item) };
    if (allowShortForm && stripLeadingArticle(normCanon) === normInputNoArt && normInputNoArt.length >= 2) {
      return { item, matchedText: getName(item) };
    }
    const aliases = getAliases(item);
    if (aliases) {
      for (const alias of aliases) {
        const normAl = normalize(alias);
        if (normAl === normInput) return { item, matchedText: alias };
        if (allowShortForm && stripLeadingArticle(normAl) === normInputNoArt && normInputNoArt.length >= 2) {
          return { item, matchedText: alias };
        }
      }
    }
  }

  // Pass 1.5: smart event year stripping, missing small prepositions ("the", "of", "and", etc.),
  // category short-form & 3+ word prefix autocorrect!
  if (allowShortForm && normInput.length >= 3 && !/^\d+$/.test(normInput)) {
    const inWords = normInput.split(' ');
    for (const item of list) {
      const normName = normalize(getName(item));
      const stripped = stripCategoryNoise(normName);
      if (stripped && stripped === normInput) {
        return { item, matchedText: getName(item) };
      }
      const coreName = stripYearsAndPrepositions(normName);
      if (coreName && normInputCore.length >= 4 && coreName === normInputCore) {
        return { item, matchedText: getName(item) };
      }
      const candWords = normName.split(' ');
      if (candWords.length >= 3 && (inWords.length === candWords.length - 1 || inWords.length === candWords.length)) {
        const prefixMatch = candWords.slice(0, candWords.length - 1).every((w, i) => w === inWords[i]);
        if (prefixMatch) {
          return { item, matchedText: getName(item) };
        }
      }
    }
  }

  // Pass 2: fuzzy Levenshtein autocorrect match (checks full name, aliases, stripped short forms, AND year/preposition-stripped core!)
  let best = null;
  let bestDist = Infinity;
  const normInputSingular = normInput.length > 4 && normInput.endsWith('s') ? normInput.slice(0, -1) : normInput;
  const normInputNoFlavor = allowShortForm ? stripFlavorPrefix(normInput) : normInput;
  const testInputs = [normInput];
  if (normInputSingular !== normInput) testInputs.push(normInputSingular);
  if (allowShortForm && normInputNoFlavor !== normInput && normInputNoFlavor.length >= 3) {
    testInputs.push(normInputNoFlavor);
    if (normInputNoFlavor.length > 4 && normInputNoFlavor.endsWith('s')) {
      testInputs.push(normInputNoFlavor.slice(0, -1));
    }
  }
  if (allowShortForm && normInputCore && normInputCore.length >= 4 && !testInputs.includes(normInputCore)) {
    testInputs.push(normInputCore);
  }

  for (const item of list) {
    const baseName = getName(item);
    const candidates = [baseName, ...(getAliases(item) || [])];
    if (allowShortForm) {
      const normBase = normalize(baseName);
      const stripped = stripCategoryNoise(normBase);
      if (stripped && stripped.length >= 4) candidates.push(stripped);
      const core = stripYearsAndPrepositions(normBase);
      if (core && core.length >= 4) candidates.push(core);
    }

    for (const cand of candidates) {
      const normCand = normalize(cand);
      const limit = maxAllowedDistance(normCand);
      if (limit === 0) continue;

      for (const testIn of testInputs) {
        if (Math.abs(normCand.length - testIn.length) > limit) continue;
        const dist = levenshtein(testIn, normCand);
        if (dist <= limit && dist < bestDist) {
          bestDist = dist;
          best = { item, matchedText: baseName };
        }
      }
    }
  }
  if (best) return best;

  // Pass 3: universal qualifier/subspecies head-noun autocorrect
  // e.g. "bengal tiger" -> "Tiger", "siberian tiger" -> "Tiger", "chicken biryani" -> "Biryani", "acoustic guitar" -> "Guitar"
  // Runs ONLY after exact & fuzzy full-phrase matching so "Snow Leopard" still matches "Snow Leopard" directly!
  if (allowShortForm && !/^\d+$/.test(normInput)) {
    const words = normInput.split(' ').filter(Boolean);
    if (words.length >= 2) {
      const tailCandidates = [];
      if (words.length >= 3) tailCandidates.push(words.slice(-2).join(' '));
      const lastWord = words[words.length - 1];
      if (lastWord.length >= 4 && !CATEGORY_NOISE_WORDS.has(lastWord) && !SMALL_PREPOSITIONS.has(lastWord)) {
        tailCandidates.push(lastWord);
        if (lastWord.length > 4 && lastWord.endsWith('s')) tailCandidates.push(lastWord.slice(0, -1));
      }
      for (const tail of tailCandidates) {
        for (const item of list) {
          const normCanon = normalize(getName(item));
          if (normCanon === tail) return { item, matchedText: getName(item) };
        }
      }
    }
  }

  return null;
}

export function matchAnswer(userInput, question) {
  const normInput = normalize(userInput);
  if (!normInput) return null;

  const domain = inferDomain(question);
  const rule = inferRuleFromPrompt(question);
  // Don't strip words on strict spelling/letter-count rules (e.g. "exactly 6 letters")
  const allowShortForm = !(domain && rule);

  // 1. Check curated question answers first (filtering by rule if question has one)
  const curatedPool = rule ? question.answers.filter(a => satisfiesRule(a.name, rule) || (a.aliases || []).some(al => satisfiesRule(al, rule))) : question.answers;
  const curated = findInList(normInput, curatedPool, x => x.name, x => x.aliases, allowShortForm);
  if (curated) return curated.item;

  // 2. Exhaustive authoritative fallback for Geography & Chemical Elements
  if (domain && rule && DOMAINS[domain]) {
    const found = findInList(normInput, DOMAINS[domain], x => x.name, x => x.aliases, false);
    if (found) {
      const entity = found.item;
      // Valid if either the canonical name OR the recognized alias (e.g. "UAE") satisfies the rule
      const canonOk = satisfiesRule(entity.name, rule);
      const aliasOk = found.matchedText !== entity.name && satisfiesRule(found.matchedText, rule);
      if (canonOk || aliasOk) {
        const tier = obscurityToTier(entity.obscurity);
        const displayName = canonOk ? entity.name : `${found.matchedText} (${entity.name})`;
        return {
          name: displayName,
          tier,
          aliases: entity.aliases,
          quip: ''
        };
      }
    }
  }

  // 3. Massive Wikidata Bank fallback (thousands of verified Wikipedia/Wikidata answers!)
  const rawWikiEntries = getWikiEntriesForQuestion(question);
  const wikiEntries = rule ? rawWikiEntries.filter(ent => satisfiesRule(ent.name, rule)) : rawWikiEntries;
  if (wikiEntries.length) {
    const wikiHit = findInList(normInput, wikiEntries, x => x.name, x => x.aliases, allowShortForm);
    if (wikiHit) return wikiHit.item;
  }

  // 4. Last-name-only pass for People questions (e.g. "Shakespeare" -> "William Shakespeare", "Einstein" -> "Albert Einstein")
  const pLow = (question.prompt || '').toLowerCase();
  const isPersonQ = /\b(poet|playwright|author|novelist|actor|actress|director|painter|artist|composer|musician|singer|architect|scientist|researcher|philosopher|mathematician|inventor|explorer|monarch|emperor|queen|chef|comedian|designer|biologist|economist|psychologist|photographer|basketball|tennis|player|guard|president|general|founder|astronaut|laureate|guitarist|rap|hip-hop|jazz|person|people|last name|first name)\b/.test(pLow);
  if (isPersonQ && !normInput.includes(' ') && normInput.length >= 4 && !/^\d+$/.test(normInput)) {
    const findByLastName = (list, allowTypo = false) => {
      let bestFuzzy = null;
      for (const item of list) {
        const parts = normalize(item.name).split(' ').filter(Boolean);
        if (parts.length < 2) continue;
        const last = parts[parts.length - 1];
        if (last === normInput) return item;
        if (allowTypo && !bestFuzzy && normInput.length >= 6 && Math.abs(last.length - normInput.length) <= 1 && levenshtein(normInput, last) === 1) {
          bestFuzzy = item;
        }
      }
      return bestFuzzy;
    };
    const exactCur = findByLastName(curatedPool, false);
    if (exactCur) return exactCur;
    const exactWiki = findByLastName(wikiEntries, false);
    if (exactWiki) return exactWiki;
    const fuzzyCur = findByLastName(curatedPool, true);
    if (fuzzyCur) return fuzzyCur;
    const fuzzyWiki = findByLastName(wikiEntries, true);
    if (fuzzyWiki) return fuzzyWiki;
  }

  return null;
}

// ============================================================================
// SIGNATURE BRILLION TWIST SYSTEM
// Adds a crisp, original, mathematically verified constraint to EVERY question
// (e.g. "At least 5 letters", "Must contain 'A'", "Starts with a consonant")
// ============================================================================

const TWIST_CANDIDATES = [
  {
    id: 'min_len_5',
    label: 'Answer must be at least 5 letters long',
    test: (s) => lettersOnly(s).length >= 5
  },
  {
    id: 'min_len_6',
    label: 'Answer must be at least 6 letters long',
    test: (s) => lettersOnly(s).length >= 6
  },
  {
    id: 'starts_consonant',
    label: 'Answer must start with a consonant',
    test: (s) => /^[bcdfghjklmnpqrstvwxyz]/i.test(lettersOnly(s))
  },
  {
    id: 'min_2_vowels',
    label: 'Answer must have at least 2 vowels (A, E, I, O, U)',
    test: (s) => (lettersOnly(s).match(/[aeiou]/g) || []).length >= 2
  },
  {
    id: 'has_a',
    label: 'Answer must contain the letter "A"',
    test: (s) => lettersOnly(s).includes('a')
  },
  {
    id: 'has_e',
    label: 'Answer must contain the letter "E"',
    test: (s) => lettersOnly(s).includes('e')
  },
  {
    id: 'has_r',
    label: 'Answer must contain the letter "R"',
    test: (s) => lettersOnly(s).includes('r')
  },
  {
    id: 'min_4_consonants',
    label: 'Answer must have at least 4 consonants',
    test: (s) => (lettersOnly(s).match(/[bcdfghjklmnpqrstvwxyz]/g) || []).length >= 4
  },
  {
    id: 'no_s',
    label: 'Answer cannot contain the letter "S"',
    test: (s) => !lettersOnly(s).includes('s')
  },
  {
    id: 'min_len_4',
    label: 'Answer must be at least 4 letters long',
    test: (s) => lettersOnly(s).length >= 4
  }
];

function lettersOnly(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// Deterministically pick a fair, verified Brillion Twist for any question
// Note: Questions that already have a built-in spelling/letter/vowel/length rule (like Q1 Geography & Q2 Elements)
// don't get a second conflicting letter rule — so EVERY valid country/element (like Boron, Carbon, Nauru, Palau) is included!
export function getBrillionTwist(question, puzzleId = 1, qIndex = 0) {
  if (inferRuleFromPrompt(question)) return null;

  const allRaw = getAllTieredAnswersRaw(question);
  const allNames = [
    ...allRaw.brillion,
    ...allRaw.deep_cut,
    ...allRaw.rare,
    ...allRaw.schooler,
    ...allRaw.too_clever,
    ...allRaw.plankton
  ];
  const promptLower = (question.prompt || '').toLowerCase();
  // Never shrink small closed sets (<= 55 items, e.g. all 50 US state capitals or 50 US states) with an extra twist
  if (allNames.length <= 55 || promptLower.includes('state capital')) return null;

  const preservesAll5Tiers = (tw) =>
    allRaw.brillion.some(n => tw.test(n)) &&
    allRaw.deep_cut.some(n => tw.test(n)) &&
    allRaw.rare.some(n => tw.test(n)) &&
    allRaw.schooler.some(n => tw.test(n)) &&
    allRaw.plankton.some(n => tw.test(n));

  if (promptLower.includes('4-digit') || promptLower.includes('leap year') || promptLower.includes('20th century')) {
    const yearTwists = [
      { id: 'after_1920', label: 'Must be after the year 1920', test: (s) => Number(String(s).replace(/\D/g, '')) > 1920 },
      { id: 'no_zero_end', label: 'Year must NOT end in 0', test: (s) => !String(s).trim().endsWith('0') },
      { id: 'after_1500', label: 'Must be after the year 1500', test: (s) => Number(String(s).replace(/\D/g, '')) > 1500 },
      { id: 'before_2025', label: 'Must be before the year 2025', test: (s) => Number(String(s).replace(/\D/g, '')) < 2025 }
    ];
    const validYearTwists = yearTwists.filter(tw => preservesAll5Tiers(tw) && allNames.filter(n => tw.test(n)).length >= 8);
    if (!validYearTwists.length) return null;
    const seed = hashSeed(`${puzzleId}:${qIndex}:${question.prompt}`);
    return validYearTwists[seed % validYearTwists.length];
  }

  // Filter out twists redundant with the prompt itself & require >= 8 valid answers (and >= 35% of pool)
  const viable = TWIST_CANDIDATES.filter(tw => {
    if (tw.id === 'has_a' && promptLower.includes('"a"')) return false;
    if (tw.id === 'has_e' && promptLower.includes('"e"')) return false;
    if (tw.id === 'has_r' && promptLower.includes('"r"')) return false;
    if (tw.id === 'no_s' && promptLower.includes('"s"')) return false;
    if (tw.id.startsWith('min_len') && promptLower.includes('letters')) return false;
    if (tw.id === 'min_2_vowels' && promptLower.includes('vowels')) return false;
    if (tw.id === 'min_4_consonants' && promptLower.includes('consonants')) return false;

    if (!preservesAll5Tiers(tw)) return false;

    const passCount = allNames.filter(n => tw.test(n)).length;
    return passCount >= Math.min(8, Math.floor(allNames.length * 0.5)) && passCount >= allNames.length * 0.35;
  });

  if (!viable.length) return null;
  const seed = hashSeed(`${puzzleId}:${qIndex}:${question.prompt}`);
  return viable[seed % viable.length];
}

export function checkTwist(answerName, twist) {
  if (!twist) return true;
  return twist.test(answerName);
}

// Return ALL valid answers grouped by tier (before twist filtering)
function getAllTieredAnswersRaw(question) {
  const grouped = {
    brillion: [],
    deep_cut: [],
    rare: [],
    schooler: [],
    too_clever: [],
    plankton: []
  };
  const seen = new Set();

  const domain = inferDomain(question);
  const rule = inferRuleFromPrompt(question);

  for (const ans of question.answers) {
    if (rule && !satisfiesRule(ans.name, rule)) continue;
    if (grouped[ans.tier]) {
      grouped[ans.tier].push(ans.name);
      seen.add(normalize(ans.name));
    }
  }

  if (domain && rule && DOMAINS[domain]) {
    for (const entity of DOMAINS[domain]) {
      const norm = normalize(entity.name);
      if (seen.has(norm)) continue;

      if (satisfiesRule(entity.name, rule)) {
        const tier = obscurityToTier(entity.obscurity);
        grouped[tier].push(entity.name);
        seen.add(norm);
      }
    }
  }

  const wikiEntries = getWikiEntriesForQuestion(question);
  for (const ent of wikiEntries) {
    if (rule && !satisfiesRule(ent.name, rule)) continue;
    const norm = normalize(ent.name);
    if (seen.has(norm)) continue;
    if (grouped[ent.tier]) {
      grouped[ent.tier].push(ent.name);
      seen.add(norm);
    }
  }

  return ensureAll5Tiers(grouped);
}

// Mathematical 5-tier invariant: EVERY question MUST have Brillion, Starlight (deep_cut),
// Aurora (rare), Cloud (schooler), AND Bare (plankton) whenever >= 5 valid answers exist!
function ensureAll5Tiers(grouped) {
  const required = ['brillion', 'deep_cut', 'rare', 'schooler', 'plankton'];
  const total = required.reduce((acc, k) => acc + (grouped[k]?.length || 0), 0);
  if (total < 5) return grouped;

  const donors = ['deep_cut', 'rare', 'schooler', 'plankton'];
  for (const tid of required) {
    if (grouped[tid].length > 0) continue;
    // Borrow 1 answer from the largest available donor tier (from the obscure end for brillion/deep_cut, common end for plankton/schooler)
    const bestDonor = donors
      .filter(d => d !== tid && grouped[d].length > 1)
      .sort((a, b) => grouped[b].length - grouped[a].length)[0];
    if (bestDonor) {
      const taken = (tid === 'brillion' || tid === 'deep_cut')
        ? grouped[bestDonor].pop()
        : grouped[bestDonor].shift();
      if (taken) grouped[tid].push(taken);
    }
  }
  return grouped;
}

// Return ALL valid answers grouped by tier, filtered by the question's Brillion Twist!
export function getAllTieredAnswers(question, twist = null) {
  const raw = getAllTieredAnswersRaw(question);
  if (!twist) return raw;
  const out = {};
  for (const [tier, list] of Object.entries(raw)) {
    out[tier] = list.filter(name => twist.test(name));
  }
  return ensureAll5Tiers(out);
}
