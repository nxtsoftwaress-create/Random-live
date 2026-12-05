/**
 * Pure matchmaking pairing logic — no I/O, fully unit-testable.
 *
 * Two modes:
 *  - deterministic (no `rng`): greedy oldest-first, best score. Used by tests.
 *  - random (`rng` supplied): every tick shuffles the queue and picks partners
 *    at random, weighted by wait time and shared interests. Two people who are
 *    both waiting should meet a random stranger, not always the same neighbour
 *    at the head of the queue — but nobody may starve, so users who have waited
 *    twice the widen window are promoted ahead of the shuffle.
 *
 * Optional filters (gender, country, topic, age range) are strict while both
 * people are still inside the widen window, then relax so a narrow filter can
 * never leave someone waiting forever in a small queue. Unknown values
 * ("any" / not set) always count as a match — we never guess.
 */

export interface Candidate {
  userId: string;
  socketId: string;
  language: string;
  interests: string[];
  joinedAt: number; // epoch ms
  /** What this user says they are. "any" = not shared. */
  gender?: string;
  /** Who this user wants to meet. "any" = no preference. */
  matchGender?: string;
  /** Where this user is from / wants to meet people from. "any" = anywhere. */
  country?: string;
  /** Topic this user wants to talk about. "any" = anything. */
  topic?: string;
  /** Self-declared age, when shared. */
  age?: number | null;
  /** Accepted partner age range (inclusive). */
  ageMin?: number;
  ageMax?: number;
}

export interface PairingContext {
  now: number;
  /** Wait time after which the language restriction widens to global. */
  widenMs: number;
  /** Returns true when the two users must NOT be matched (blocks / recent partners). */
  isExcluded?: (aUserId: string, bUserId: string) => boolean;
  /** Uniform [0,1) source. When present, pairing is randomized. */
  rng?: () => number;
}

export function waitedMs(candidate: Candidate, ctx: PairingContext): number {
  return Math.max(0, ctx.now - candidate.joinedAt);
}

/** Same language, either side opted into "any", or both waited past the widen window. */
export function languageCompatible(a: Candidate, b: Candidate, ctx: PairingContext): boolean {
  if (a.language === b.language) return true;
  if (a.language === "any" || b.language === "any") return true;
  return waitedMs(a, ctx) >= ctx.widenMs && waitedMs(b, ctx) >= ctx.widenMs;
}

/** Does `other` fit the gender `self` asked for? Unknowns never block. */
export function genderCompatible(self: Candidate, other: Candidate): boolean {
  const want = self.matchGender ?? "any";
  if (want === "any") return true;
  if (!other.gender || other.gender === "any") return true;
  return want === other.gender;
}

/** Same country, or either side chose "anywhere". */
export function countryCompatible(a: Candidate, b: Candidate): boolean {
  const aCountry = a.country ?? "any";
  const bCountry = b.country ?? "any";
  return aCountry === "any" || bCountry === "any" || aCountry === bCountry;
}

/** Same topic, or either side chose "any topic". */
export function topicCompatible(a: Candidate, b: Candidate): boolean {
  const aTopic = a.topic ?? "any";
  const bTopic = b.topic ?? "any";
  return aTopic === "any" || bTopic === "any" || aTopic === bTopic;
}

/** Is `other`'s age inside the range `self` asked for? Unknown ages pass. */
export function ageCompatible(self: Candidate, other: Candidate): boolean {
  if (other.age === null || other.age === undefined) return true;
  const min = self.ageMin ?? 18;
  const max = self.ageMax ?? 99;
  return other.age >= min && other.age <= max;
}

/** All optional filters, checked in both directions (filters are mutual). */
export function filtersCompatible(a: Candidate, b: Candidate): boolean {
  return (
    genderCompatible(a, b) &&
    genderCompatible(b, a) &&
    countryCompatible(a, b) &&
    topicCompatible(a, b) &&
    ageCompatible(a, b) &&
    ageCompatible(b, a)
  );
}

/**
 * May these two be paired right now?
 * Language and filters must pass, unless both have waited out the widen
 * window — at that point any pair beats an endless search.
 */
export function compatible(a: Candidate, b: Candidate, ctx: PairingContext): boolean {
  if (!languageCompatible(a, b, ctx)) return false;
  if (filtersCompatible(a, b)) return true;
  return waitedMs(a, ctx) >= ctx.widenMs && waitedMs(b, ctx) >= ctx.widenMs;
}

export function interestOverlap(a: Candidate, b: Candidate): number {
  if (a.interests.length === 0 || b.interests.length === 0) return 0;
  const setB = new Set(b.interests);
  let shared = 0;
  for (const tag of a.interests) if (setB.has(tag)) shared++;
  return shared;
}

function sharesTopic(a: Candidate, b: Candidate): boolean {
  const aTopic = a.topic ?? "any";
  return aTopic !== "any" && aTopic === (b.topic ?? "any");
}

function sharesCountry(a: Candidate, b: Candidate): boolean {
  const aCountry = a.country ?? "any";
  return aCountry !== "any" && aCountry === (b.country ?? "any");
}

/** Higher is better: shared interests dominate, then topic, country, wait time. */
export function pairScore(a: Candidate, b: Candidate, ctx: PairingContext): number {
  return (
    interestOverlap(a, b) * 1000 +
    (sharesTopic(a, b) ? 400 : 0) +
    (sharesCountry(a, b) ? 200 : 0) -
    (waitedMs(a, ctx) + waitedMs(b, ctx)) / 1000
  );
}

/** In-place Fisher–Yates shuffle; returns a new array. */
function shuffled<T>(items: T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

/**
 * Random option pick, weighted so people who have been waiting longer are more
 * likely to be chosen. Zero/negative weights fall back to a uniform pick.
 */
function pickWeighted(options: Candidate[], weights: number[], rng: () => number): Candidate {
  const total = weights.reduce((sum, w) => sum + (w > 0 ? w : 0), 0);
  if (total <= 0) return options[Math.floor(rng() * options.length)]!;

  let ticket = rng() * total;
  for (let i = 0; i < options.length; i++) {
    ticket -= weights[i]! > 0 ? weights[i]! : 0;
    if (ticket <= 0) return options[i]!;
  }
  return options[options.length - 1]!;
}

/**
 * Greedy pairing over the candidate order; for each unmatched user, pick a
 * partner. Deterministic mode uses the best score, random mode a weighted
 * random pick. Returns matched pairs in order.
 */
export function selectPairs(
  candidates: Candidate[],
  ctx: PairingContext,
): Array<[Candidate, Candidate]> {
  let order = [...candidates].sort((x, y) => x.joinedAt - y.joinedAt);

  if (ctx.rng) {
    // Starvation guard: the longest waiters are placed first, and only they
    // keep their wait-based priority. Everyone else is shuffled every tick so
    // the same two people don't keep meeting.
    const starvingAfter = ctx.widenMs * 2;
    const starving = order.filter((c) => waitedMs(c, ctx) >= starvingAfter);
    const rest = order.filter((c) => waitedMs(c, ctx) < starvingAfter);
    order = [...shuffled(starving, ctx.rng), ...shuffled(rest, ctx.rng)];
  }

  const used = new Set<string>();
  const pairs: Array<[Candidate, Candidate]> = [];

  for (let i = 0; i < order.length; i++) {
    const a = order[i];
    if (!a || used.has(a.userId)) continue;

    const compatibleCandidates: Candidate[] = [];
    for (let j = 0; j < order.length; j++) {
      const b = order[j];
      if (!b || b.userId === a.userId || used.has(b.userId)) continue;
      if (ctx.isExcluded?.(a.userId, b.userId) || ctx.isExcluded?.(b.userId, a.userId)) continue;
      if (!compatible(a, b, ctx)) continue;
      compatibleCandidates.push(b);
    }
    if (compatibleCandidates.length === 0) continue;

    let partner: Candidate;
    if (ctx.rng) {
      const weights = compatibleCandidates.map((b) => {
        // 1 + seconds waited + a strong nudge for shared interests/filters.
        const base = 1 + waitedMs(b, ctx) / 1000;
        const affinity = 1 + interestOverlap(a, b) * 3 + (sharesTopic(a, b) ? 2 : 0);
        return base * affinity;
      });
      partner = pickWeighted(compatibleCandidates, weights, ctx.rng);
    } else {
      partner = compatibleCandidates[0]!;
      let bestScore = -Infinity;
      for (const b of compatibleCandidates) {
        const score = pairScore(a, b, ctx);
        if (score > bestScore) {
          bestScore = score;
          partner = b;
        }
      }
    }

    used.add(a.userId);
    used.add(partner.userId);
    pairs.push([a, partner]);
  }

  return pairs;
}
