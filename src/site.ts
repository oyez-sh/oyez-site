// What the page links to that is not settled in its copy: one place to change it.

/**
 * The download button's words and target, as the boards draw them (oyez repo, brand/oyez,
 * creative-work, B2-Applied). L0 call 2, made (David, 13 December 2026): the signed DMG of the
 * latest GitHub Release. The address never changes: every release's DMG is `oyez.dmg`, so
 * `releases/latest/download/oyez.dmg` serves the newest (oyez repo, `docs/plans/signing-and-release.md`).
 * The button goes through the site's own `/download`, which redirects there (`vercel.json`), so
 * each click is a request Vercel sees (its Observability and logs), with no script on the page
 * (David, 16 December 2026). The redirect is temporary (307), so no browser caches it and every
 * click reaches Vercel.
 */
export const download: { label: string; href: string | undefined; pending: string | undefined } = {
  label: "Download for Mac",
  href: "/download",
  pending: undefined,
};

/**
 * The install command beside the button (oyez repo, brand/studio-brief.md, Part B). The cask is
 * named for the app (positioning.md §8, the name), in oyez's own tap, `oyez-sh/homebrew-tap`,
 * until Homebrew's main list takes it; then the command is `brew install --cask oyez`.
 */
export const install: { command: string; pending: string | undefined } = {
  command: "brew install --cask oyez-sh/tap/oyez",
  pending: undefined,
};

/**
 * The fine line beside the install command (`docs/positioning.md` §7, the hero). `price` is L0 call 3's (a
 * promise or a direction, decisions.md §15), so the page marks it pending until made.
 */
export const fine: { price: string; pending: string | undefined; agents: string } = {
  price: "free for individuals",
  pending: "L0 call 3",
  agents: "Claude Code, Codex, pi and any CLI agent",
};

/**
 * The command agents report through (oyez repo, positioning.md §4, Foundation B; decisions.md §2:
 * the app and the command are both `oyez`).
 */
export const cli: { name: string; pending: string | undefined } = {
  name: "oyez",
  pending: undefined,
};

/** The pricing section's words (decisions.md §15 is a direction, not a promise): L0 call 3's. */
export const pricing: { pending: string | undefined } = {
  pending: "L0 call 3",
};

/**
 * The footer's links elsewhere: the app's repo, public under MIT since 0.4.0, and its releases on
 * GitHub, each version's notes and download. No social handle until there is one (David, 29
 * December 2026).
 */
export const elsewhere: { label: string; href: string | undefined; pending: string | undefined }[] =
  [
    { label: "GitHub", href: "https://github.com/oyez-sh/oyez", pending: undefined },
    { label: "Releases", href: "https://github.com/oyez-sh/oyez/releases", pending: undefined },
  ];

/**
 * Where a doc is written (this repo, public): its "Edit on GitHub" link is this, then the file's
 * path (src/content/docs/agents/mcp.md).
 */
export const docsSource = "https://github.com/xd4v/oyez-site/edit/main/";
