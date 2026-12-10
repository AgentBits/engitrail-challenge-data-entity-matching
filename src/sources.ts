// The customer lists from the three systems, already exported for you. You don't need to change
// this file. Every person here is made up: emails use example.com and phone numbers come from the
// ranges Ofcom keeps for TV and radio dramas.

export type Source = "crm" | "billing" | "support";

/** One customer record exactly as its system holds it. Any text field can be messy or empty. */
export type CustomerRecord = {
  source: Source;
  /** Unique within its source. */
  id: string;
  name: string;
  email: string;
  phone: string;
};

/** A record's key across all systems, for example "crm:c1". */
export function keyOf(record: CustomerRecord): string {
  return `${record.source}:${record.id}`;
}

export const crm: CustomerRecord[] = [
  {
    source: "crm",
    id: "c1",
    name: "Ana Lima",
    email: "ana.lima@example.com",
    phone: "07700 900101",
  },
  {
    source: "crm",
    id: "c2",
    name: "Ben Carter",
    email: "ben.carter@example.com",
    phone: "07700 900102",
  },
  { source: "crm", id: "c3", name: "Chloe Smith-Jones", email: "chloe@example.com", phone: "" },
  {
    source: "crm",
    id: "c4",
    name: "Dev Patel",
    email: "dev.patel@example.com",
    phone: "07700 900104",
  },
  {
    source: "crm",
    id: "c5",
    name: "Eve Turner",
    email: "eve.t@example.com",
    phone: "07700 900105",
  },
  {
    source: "crm",
    id: "c6",
    name: "Sam Taylor",
    email: "sam.taylor@example.com",
    phone: "07700 900106",
  },
];

export const billing: CustomerRecord[] = [
  {
    source: "billing",
    id: "b1",
    name: "LIMA, Ana",
    email: " Ana.Lima+invoices@Example.com",
    phone: "+44 7700 900101",
  },
  {
    source: "billing",
    id: "b2",
    name: "Benn Carter",
    email: "accounts@example.com",
    phone: "07700-900102",
  },
  {
    source: "billing",
    id: "b3",
    name: "Chloé Smith Jones",
    email: "c.smithjones@example.com",
    phone: "020 7946 0103",
  },
  {
    source: "billing",
    id: "b4",
    name: "Sam Taylor",
    email: "sam.t@example.com",
    phone: "07700 900199",
  },
  {
    source: "billing",
    id: "b5",
    name: "Grace Hall",
    email: "grace.hall@example.com",
    phone: "07700 900107",
  },
];

export const support: CustomerRecord[] = [
  {
    source: "support",
    id: "s1",
    name: "chloe smith-jones",
    email: "CHLOE@example.com",
    phone: "(020) 7946 0103",
  },
  { source: "support", id: "s2", name: "Dev Patel", email: "dev.patel@example.com", phone: "" },
  {
    source: "support",
    id: "s3",
    name: "Sam Tayler",
    email: "sam.taylor@example.com",
    phone: "0044 7700 900199",
  },
  {
    source: "support",
    id: "s4",
    name: "Eve Turner",
    email: "eve.turner@example.com",
    phone: "07700900105",
  },
  {
    source: "support",
    id: "s5",
    name: "Hugo Martin",
    email: "hugo@example.com",
    phone: "07700 900110",
  },
  {
    source: "support",
    id: "s6",
    name: "Ana Lima",
    email: "ana@example.com",
    phone: "07700 900111",
  },
];

/**
 * Pairs the support team has confirmed are different people. Two records in such a pair must
 * never end up in the same cluster, directly or through other records.
 */
export const doNotMerge: [string, string][] = [["crm:c6", "billing:b4"]];
