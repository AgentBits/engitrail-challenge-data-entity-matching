// Scoring pairs and clustering the matches. Every rule is in the README.
import type { CustomerRecord } from "./sources.ts";

/** A pair matches when its score is at least this. */
export const MATCH_THRESHOLD = 80;

/** A matching pair that was not merged because of a do-not-merge rule (a < b in code-unit order). */
export type Blocked = { a: string; b: string; score: number };

export type MatchResult = {
  /** Every record key in exactly one cluster; each cluster sorted, clusters by their first key. */
  clusters: string[][];
  /** Matching pairs skipped because merging them would join a do-not-merge pair, in the order tried. */
  blocked: Blocked[];
};

/** The score of a pair of records: 100 for the same email, else name points plus phone points. */
export function scorePair(a: CustomerRecord, b: CustomerRecord): number {
  throw new Error("scorePair isn't built yet");
}

/**
 * Clusters the records that match, never putting both records of a do-not-merge pair in one
 * cluster. Throws "duplicate record <key>" or "unknown record <key>" for bad input.
 */
export function matchCustomers(
  records: CustomerRecord[],
  doNotMerge: [string, string][],
): MatchResult {
  // Hint: score every pair once, keep the matches, sort them strongest first (ties by keys),
  // then try them one by one with a UnionFind. Before a union, check whether it would put both
  // sides of any do-not-merge pair in the same group.
  throw new Error("matchCustomers isn't built yet");
}
