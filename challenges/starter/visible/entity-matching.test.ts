import { expect, it } from "vitest";
import { matchCustomers, scorePair } from "../../../src/match";
import { normaliseName } from "../../../src/normalise";
import { billing, crm, doNotMerge, support } from "../../../src/sources";

it("normaliseName removes accents and punctuation and sorts the words", () => {
  expect(normaliseName("LIMA, Ana")).toBe("ana lima");
  expect(normaliseName("Chloé Smith-Jones")).toBe("chloe jones smith");
  expect(normaliseName("  ")).toBe("");
});

it("scorePair gives 100 for an email, else name points plus phone points", () => {
  expect(scorePair(crm[0], billing[0])).toBe(100);
  expect(scorePair(crm[1], billing[1])).toBe(90);
  expect(scorePair(crm[0], support[5])).toBe(60);
});

it("matchCustomers clusters the three systems and keeps the two Sam Taylors apart", () => {
  expect(matchCustomers([...crm, ...billing, ...support], doNotMerge)).toEqual({
    clusters: [
      ["billing:b1", "crm:c1"],
      ["billing:b2", "crm:c2"],
      ["billing:b3", "crm:c3", "support:s1"],
      ["billing:b4"],
      ["billing:b5"],
      ["crm:c4", "support:s2"],
      ["crm:c5", "support:s4"],
      ["crm:c6", "support:s3"],
      ["support:s5"],
      ["support:s6"],
    ],
    blocked: [{ a: "billing:b4", b: "support:s3", score: 90 }],
  });
});
