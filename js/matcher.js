// Smart Answer Matcher for Brillion
// 1. Checks curated question answers (exact + fuzzy autocorrect) so Brillion & Too Clever picks always apply.
// 2. Exhaustive fallback validator against ALL 197 countries, 50 US states, 195 world capitals,
//    and 118 chemical elements whenever a question has a rule (so NO valid answer is ever missed!).

import { DOMAINS, obscurityToTier, satisfiesRule } from './knowledge.js';
import { getWikiEntriesForQuestion } from './wiki.js';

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
  // Never fuzzy-match pure numbers (like years) or short codes (<= 4 chars)
  if (/^\d+$/.test(target)) return 0;
  if (target.length <= 4) return 0;
  if (target.length <= 8) return 1;
  return 2;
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

function findInList(normInput, list, getName, getAliases) {
  // Pass 1: exact normalized match
  for (const item of list) {
    if (normalize(getName(item)) === normInput) return { item, matchedText: getName(item) };
    const aliases = getAliases(item);
    if (aliases) {
      for (const alias of aliases) {
        if (normalize(alias) === normInput) return { item, matchedText: alias };
      }
    }
  }

  // Pass 2: fuzzy Levenshtein autocorrect match
  let best = null;
  let bestDist = Infinity;
  for (const item of list) {
    const candidates = [getName(item), ...(getAliases(item) || [])];
    for (const cand of candidates) {
      const normCand = normalize(cand);
      const limit = maxAllowedDistance(normCand);
      if (limit === 0) continue;
      if (Math.abs(normCand.length - normInput.length) > limit) continue;

      const dist = levenshtein(normInput, normCand);
      if (dist <= limit && dist < bestDist) {
        bestDist = dist;
        best = { item, matchedText: cand };
      }
    }
  }
  return best;
}

export function matchAnswer(userInput, question) {
  const normInput = normalize(userInput);
  if (!normInput) return null;

  // 1. Check curated question answers first
  const curated = findInList(normInput, question.answers, x => x.name, x => x.aliases);
  if (curated) return curated.item;

  // 2. Exhaustive authoritative fallback for Geography & Chemical Elements
  const domain = inferDomain(question);
  const rule = inferRuleFromPrompt(question);
  if (domain && rule && DOMAINS[domain]) {
    const found = findInList(normInput, DOMAINS[domain], x => x.name, x => x.aliases);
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
  const wikiEntries = getWikiEntriesForQuestion(question);
  if (wikiEntries.length) {
    const wikiHit = findInList(normInput, wikiEntries, x => x.name, x => x.aliases);
    if (wikiHit) return wikiHit.item;
  }

  return null;
}

// Return ALL valid answers grouped by tier for the End-of-Dive full tier explorer
// Merges curated answers + all exhaustive domain matches + massive Wikidata banks!
export function getAllTieredAnswers(question) {
  const grouped = {
    brillion: [],
    deep_cut: [],
    rare: [],
    schooler: [],
    too_clever: [],
    plankton: []
  };
  const seen = new Set();

  for (const ans of question.answers) {
    if (grouped[ans.tier]) {
      grouped[ans.tier].push(ans.name);
      seen.add(normalize(ans.name));
    }
  }

  const domain = inferDomain(question);
  const rule = inferRuleFromPrompt(question);
  if (domain && rule && DOMAINS[domain]) {
    for (const entity of DOMAINS[domain]) {
      const norm = normalize(entity.name);
      if (seen.has(norm)) continue;

      if (satisfiesRule(entity.name, rule)) {
        const tier = obscurityToTier(entity.obscurity);
        grouped[tier].push(entity.name);
        seen.add(norm);
      } else if (entity.aliases) {
        const validAlias = entity.aliases.find(al => satisfiesRule(al, rule));
        if (validAlias && !seen.has(normalize(validAlias))) {
          const tier = obscurityToTier(entity.obscurity);
          grouped[tier].push(validAlias);
          seen.add(norm);
        }
      }
    }
  }

  const wikiEntries = getWikiEntriesForQuestion(question);
  for (const ent of wikiEntries) {
    const norm = normalize(ent.name);
    if (seen.has(norm)) continue;
    if (grouped[ent.tier]) {
      grouped[ent.tier].push(ent.name);
      seen.add(norm);
    }
  }

  return grouped;
}
