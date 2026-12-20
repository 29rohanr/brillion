// Smart Answer Matcher for Brillion
// Handles case-insensitivity, diacritics, punctuation, leading articles,
// aliases, and generous typo tolerance via Levenshtein distance.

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
  // Never fuzzy-match pure numbers (like years) or very short symbols (1-3 chars)
  if (/^\d+$/.test(target)) return 0;
  if (target.length <= 4) return 0;
  if (target.length <= 8) return 1;
  return 2;
}

export function matchAnswer(userInput, question) {
  const normInput = normalize(userInput);
  if (!normInput) return null;

  // Pass 1: exact normalized match against canonical name or any alias
  for (const ans of question.answers) {
    if (normalize(ans.name) === normInput) return ans;
    if (ans.aliases) {
      for (const alias of ans.aliases) {
        if (normalize(alias) === normInput) return ans;
      }
    }
  }

  // Pass 2: fuzzy Levenshtein match (choose closest match within threshold)
  let bestMatch = null;
  let bestDist = Infinity;

  for (const ans of question.answers) {
    const candidates = [ans.name, ...(ans.aliases || [])];
    for (const cand of candidates) {
      const normCand = normalize(cand);
      const limit = maxAllowedDistance(normCand);
      if (limit === 0) continue;
      if (Math.abs(normCand.length - normInput.length) > limit) continue;

      const dist = levenshtein(normInput, normCand);
      if (dist <= limit && dist < bestDist) {
        bestDist = dist;
        bestMatch = ans;
      }
    }
  }

  return bestMatch;
}
