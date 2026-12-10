# EngiTrail data challenge: Entity matching

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

A subscription company keeps customers in three systems: the CRM, billing and the support desk.
Nobody can answer "how many customers do we have?", because the same person shows up as
`Ana Lima` in the CRM, `LIMA, Ana` with a `+invoices` email in billing, and with a phone number
written three different ways. Worse, an earlier script merged two different people called Sam
Taylor, and one of them got the other's invoices. Support now keeps a list of pairs that must
**never** be merged.

The three lists and the do-not-merge pairs are in `src/sources.ts`. A record's key is
`<source>:<id>`, for example `crm:c1` (`keyOf(record)`). Build:

| Module              | What you build                                                          |
| ------------------- | ----------------------------------------------------------------------- |
| `src/normalise.ts`  | `normaliseName`, `normaliseEmail`, `normalisePhone` and `editDistance`. |
| `src/union-find.ts` | `UnionFind`: `new UnionFind(keys)`, `find(key)` and `union(a, b)`.      |
| `src/match.ts`      | `scorePair(a, b)` and `matchCustomers(records, doNotMerge)`.            |

### Normalising

- **Name:** decompose accents (`normalize("NFD")`) and remove the combining marks (`\p{M}`), so
  `é` becomes `e`. Lower-case. Remove apostrophes (`'` and `’`), so `O'Neill` is `oneill`. Every
  run of other characters that aren't a letter or digit (`\p{L}`, `\p{N}`) becomes one space. Split
  into words and **sort the words** (plain code-unit order, `<`), so `LIMA, Ana` and `Ana Lima` are
  both `ana lima`. Join with single spaces. No words: `""`.
- **Email:** trim and lower-case. Valid only with exactly one `@`, no whitespace, and a domain with
  at least one dot and no empty part. Then drop everything from the first `+` in the part before the
  `@` (`ana.lima+invoices@example.com` is `ana.lima@example.com`). If nothing is left before the
  `@`, or it isn't valid, the result is `null`.
- **Phone:** remove spaces, hyphens, dots and brackets. Take off `+44` or `0044`, or nothing if the
  number starts with `0` (anything else: `null`), then one leading `0` if there is one. What's left
  must be exactly 10 digits that don't start with `0`. The result is `+44` and those digits, else
  `null`. An empty phone is `null`.
- **editDistance(a, b):** the Levenshtein distance, counting characters (code points): the fewest
  single-character inserts, deletes and substitutions that turn `a` into `b`.

### Scoring a pair

`scorePair(a, b)` normalises both records, then:

1. If both emails are not `null` and are equal, the score is **100**. Stop.
2. Otherwise, name points: if both names are non-empty, take `d = editDistance(nameA, nameB)` on the
   normalised names. `d = 0` gives **60**, `d = 1` gives **50**, `d = 2` gives **40**, more gives 0.
3. Plus phone points: **40** if both phones are not `null` and are equal.

A pair **matches** when its score is at least `MATCH_THRESHOLD` (**80**). So the same email
matches; a close name with the same phone matches; a name alone (at most 60) or a phone alone (40)
doesn't. Different emails cost nothing: people use work and home addresses.

### Clustering

`matchCustomers(records, doNotMerge)` returns `{ clusters, blocked }`:

1. Throw `duplicate record <key>` if two records have the same key, and `unknown record <key>` if a
   do-not-merge pair names a key that isn't in `records`.
2. Score every pair of records once (records from the same system can match too) and keep the
   matches. Write each match as `{ a, b, score }` with `a < b` (code-unit order).
3. Sort the matches: **highest score first**; equal scores by `a`, then by `b`. Stronger evidence
   is tried first.
4. Start every record in a group of its own (`UnionFind`) and try the matches in that order. If the
   two records are already in the same group, skip it. If joining their two groups would put both
   records of **any** do-not-merge pair in one group, don't join: add the match to `blocked`. This
   holds even when the two records of the pair never matched each other directly (A matches B, B
   matches C, and A/C must not merge: whichever link comes later in the order is blocked).
   Otherwise, join the groups.
5. `clusters` lists every record's key in exactly one cluster (a record that matched nothing is a
   cluster of one). Sort the keys inside each cluster, then sort the clusters by their first key,
   both in code-unit order. The result doesn't depend on the order of `records`.

Comparing every pair is fine for these list sizes. For millions of records you'd add **blocking**
(only compare records that share a key, such as the phone or the first letters of the name); it's an
optional improvement here, not a requirement.

## Constraints

- Work in `src/normalise.ts`, `src/union-find.ts` and `src/match.ts`. Don't change
  `src/sources.ts` or the exported names and types.
- Use the exact scoring, threshold and ordering above: two people building this must get the same
  clusters.
- Never put both records of a do-not-merge pair in one cluster, directly or through other records.
- Plain TypeScript and Node: no extra packages, no randomness.
- Don't write answers in for particular records: EngiTrail checks the rules with other records.

## Done means

- Names, emails and phones are normalised exactly as stated, and editDistance is the Levenshtein
  distance.
- Pairs score as stated, and clusters join every match transitively.
- No cluster ever holds both records of a do-not-merge pair; the conflicting link is the one tried
  later, and it's listed in `blocked`.
- Clusters are complete and deterministically ordered, whatever the input order.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the matcher
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
