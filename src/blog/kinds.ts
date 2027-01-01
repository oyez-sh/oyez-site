// The kinds of article, in the index's order: an article's `kind`, its label on a card and the
// index's filter (blog-b-cover, the direction David picked, 1 January 2027).
export const kinds = [
  { id: "guide", one: "Guide", many: "Guides" },
  { id: "recipe", one: "Recipe", many: "Recipes" },
  { id: "comparison", one: "Comparison", many: "Comparisons" },
  { id: "engineering", one: "Engineering", many: "Engineering" },
] as const;

export type KindId = (typeof kinds)[number]["id"];

export const kindIds = kinds.map((kind) => kind.id) as [KindId, ...KindId[]];

export const kindName = (id: KindId): string => kinds.find((kind) => kind.id === id)?.one ?? id;
