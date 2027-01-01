// A title said loud, as a headline outside is (oyez repo, positioning.md §7, rules 10 and 11): it
// ends with a full stop, unless it asks, and its apostrophes are the typographer's (’), the face's
// round full stop with a tail (CLAUDE.md, Design). The title as written stays plain, for a tab, a
// search result and the feed.
export const loud = (title: string): string =>
  `${title.replace(/'/g, "’")}${/[.?]$/.test(title) ? "" : "."}`;
