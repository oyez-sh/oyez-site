// A board's card and a column's pie, as the app draws them since 0.7.0 (oyez repo, decisions.md
// §6 "A card" and §4 column states; mockups/oyez-card.html and oyez-board.html; board.rs and
// pie.rs), as HTML, so every drawing of a board draws the same card: the problem's board on the
// server (Problem.astro) and the hero's board, which plays in the browser (hero-board.ts). Its
// parts are styled in drawing.css.
//
// A card says what matters first and never cuts a word: its dot, its title whole, its id on a line
// of its own, then one line only when something is happening (what its agents need from you, in
// blue; a command running), else at rest its code and checks; then its tags, every one whole. A
// card with no agent live takes its column's pie as its dot.

/** A column's state (decisions.md §4): done and canceled are both finished. */
export type ColumnState = "not-started" | "started" | "done" | "canceled";

/** A column's pie: its state and, started, how full it is. */
export interface Pie {
  state: ColumnState;
  /** A started column's share, 0 to 1. */
  share: number;
}

/**
 * Each column with its pie (board.rs `Pie`): a started column is filled by its place among the
 * board's started columns, the kth of n `k / (n + 1)`, so each step is the same share and none is
 * full.
 */
export function pies<Column extends { state: ColumnState }>(
  columns: Column[],
): (Column & { pie: Pie })[] {
  const started = columns.filter(({ state }) => state === "started").length;
  let k = 0;
  return columns.map((column) => {
    if (column.state !== "started") return { ...column, pie: { state: column.state, share: 0 } };
    k += 1;
    return { ...column, pie: { state: column.state, share: k / (started + 1) } };
  });
}

const at = (n: number) => Math.round(n * 100) / 100;

/**
 * A pie, `size` across, in the current colour (pie.rs): a hairline ring not started; a wedge from
 * the top, clockwise, started; a disc done; the ring struck through corner to corner canceled.
 */
export function pie({ state, share }: Pie, size: number): string {
  const c = size / 2;
  // The ring's centre line, so a wedge meets it with no seam.
  const r = c - 0.5;
  const ring = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-width="1"></circle>`;
  let drawn = ring;
  if (state === "done") {
    drawn = `<circle cx="${c}" cy="${c}" r="${c}" fill="currentColor"></circle>`;
  } else if (state === "started") {
    const angle = share * 2 * Math.PI;
    const x = at(c + r * Math.sin(angle));
    const y = at(c - r * Math.cos(angle));
    const long = share > 0.5 ? 1 : 0;
    drawn += `<path d="M${c} ${c}L${c} ${at(c - r)}A${r} ${r} 0 ${long} 1 ${x} ${y}Z" fill="currentColor"></path>`;
  } else if (state === "canceled") {
    const d = r * Math.SQRT1_2;
    drawn += `<path d="M${at(c - d)} ${at(c + d)}L${at(c + d)} ${at(c - d)}" stroke="currentColor" stroke-width="1"></path>`;
  }
  return `<svg class="pie" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${drawn}</svg>`;
}

/** A column's header: its pie before its name, in the header's grey, then how many it holds. */
export function header(name: string, state: Pie, count: number): string {
  return `<div class="ch">${pie(state, 7)}${escape(name)}<span>${count}</span></div>`;
}

/** One thing a card's line says, whole (core::card `Part`). */
export type Part =
  /** What its agents need from you (`needs permission`, `needs you`, `finished`), in blue, and since when. */
  | { need: string; since: string }
  /** A hook or a command running (`testing`, `running`), its word in the primary tone, and for how long. */
  | { doing: string; time: string }
  /** At rest: what its code changed and its checks (`+184 −22 · ✓ 2 checks`). */
  | { work: string };

export interface Card {
  id: string;
  /** What a drawing that plays finds it by (`data-id`); its id when none. */
  key?: string;
  title: string;
  /** Its agents live, a dot each, waiting on you first, 3 at most; none, and its dot is its column's pie. */
  agents?: ("working" | "waiting")[];
  /** Its column's hooks running, with no agent live: its dot breathes violet (decisions.md §9). */
  hooks?: boolean;
  /** Its line's parts, the most important first; none when nothing is happening and it has no work. */
  line?: Part[];
  tags?: string[];
}

/** Between two parts of the line (core::card `SEPARATOR`). */
const separator = " · ";
/** Between the line's words and its tags, and between two tags, in characters (`TAGS_GAP`). */
const gap = "  ";

function text(part: Part): string {
  if ("need" in part) return `${part.need} ${part.since}`;
  if ("doing" in part) return `${part.doing} ${part.time}`;
  return part.work;
}

function drawn(part: Part): string {
  if ("need" in part) return `<span class="need">${escape(part.need)}</span> ${escape(part.since)}`;
  if ("doing" in part)
    return `<span class="doing">${escape(part.doing)}</span> ${escape(part.time)}`;
  return escape(part.work);
}

/**
 * A card in a column `chars` characters wide (its width less its dot and the gap after it, over
 * the mono's 7.2 px advance: 28 at the least width, 220 px), in a column whose pie is `column`.
 * Its tags go beside its line's words when all of them fit there, else on lines of their own,
 * every one whole (core::card `tags`). A finished column's card is quiet: its title secondary and
 * regular, its id, nothing else.
 */
export function card(task: Card, column: Pie, chars = 28): string {
  const finished = column.state === "done" || column.state === "canceled";
  const agents = task.agents ?? [];
  const lit = agents.length > 0 || task.hooks === true;
  let dot: string;
  if (agents.length > 1) {
    dot = `<span class="stack">${agents.map((agent) => `<i class="dot ${agent}"></i>`).join("")}</span>`;
  } else if (agents[0]) {
    dot = `<i class="dot ${agents[0]}"></i>`;
  } else if (task.hooks) {
    dot = `<i class="dot automating"></i>`;
  } else {
    // No agent live: its column's pie at the dot's size, in the idle ring's grey, the quiet grey
    // once its column is finished.
    dot = `<span class="cp${finished ? " quiet" : ""}">${pie(column, 6)}</span>`;
  }
  const tone = finished ? " done" : lit ? "" : " rest";
  let html = `<div class="card${finished ? " quiet" : ""}" data-id="${escape(task.key ?? task.id)}">${dot}`;
  html += `<span class="ct${tone}">${escape(task.title)}</span>`;
  html += `<span class="cid">${escape(task.id)}</span>`;
  if (finished) return `${html}</div>`;

  const parts = task.line ?? [];
  const said = parts.map(text).join(separator);
  const tags = (task.tags ?? []).map((tag) => `#${tag}`);
  const beside = tags.length > 0 && said.length + gap.length + tags.join(gap).length <= chars;
  const tagged = (list: string[]) => `<span class="tg">${list.map(escape).join(gap)}</span>`;
  if (parts.length > 0) {
    html += `<span class="cl">${parts.map(drawn).join(separator)}`;
    html += beside ? `${gap}${tagged(tags)}</span>` : "</span>";
  }
  if (!beside || parts.length === 0) {
    // Lines of their own, as many tags on each as fit whole.
    const lines: string[][] = [];
    for (const tag of tags) {
      const last = lines.at(-1);
      if (last && last.join(gap).length + gap.length + tag.length <= chars) last.push(tag);
      else lines.push([tag]);
    }
    html += lines.map((line) => `<span class="cl">${tagged(line)}</span>`).join("");
  }
  return `${html}</div>`;
}

function escape(words: string): string {
  return words
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
