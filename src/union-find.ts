// A union-find (disjoint set) over string keys. Every rule is in the README.

export class UnionFind {
  /** Starts with every item in a group of its own. */
  constructor(items: Iterable<string>) {
    // Hint: a Map from each item to its parent, where a root is its own parent.
  }

  /** The representative (root) of the item's group. Throws "unknown item <x>" for an unknown item. */
  find(item: string): string {
    throw new Error("find isn't built yet");
  }

  /** Joins the two items' groups. Returns false when they were already in the same group. */
  union(a: string, b: string): boolean {
    throw new Error("union isn't built yet");
  }
}
