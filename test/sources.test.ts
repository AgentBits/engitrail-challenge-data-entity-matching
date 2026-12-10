import { expect, it } from "vitest";
import { billing, crm, doNotMerge, keyOf, support } from "../src/sources";

it("holds the three systems' records, each with a unique key", () => {
  const all = [...crm, ...billing, ...support];
  expect([crm.length, billing.length, support.length]).toEqual([6, 5, 6]);
  const keys = all.map(keyOf);
  expect(new Set(keys).size).toBe(keys.length);
  expect(keyOf(crm[0])).toBe("crm:c1");
});

it("names only known records in the do-not-merge pairs", () => {
  const keys = new Set([...crm, ...billing, ...support].map(keyOf));
  for (const pair of doNotMerge) for (const key of pair) expect(keys.has(key)).toBe(true);
});

it("uses only made-up example.com email addresses", () => {
  for (const { email } of [...crm, ...billing, ...support])
    expect(email.trim().toLowerCase()).toMatch(/@example\.com$/);
});
