// The hero's board, live, as the mockup plays it (oyez-landing, David, 10 December 2026): three
// agents work; one turns blue, asking permission, and a macOS banner comes in; ⇧⌘U is pressed and
// it works again; a task lands in review on its own; then it starts over. The page draws its
// first moment on the server and its script plays the rest from here, so both draw the same
// markup. Its cards are the app's since 0.7.0 (components/card.ts).

import { card, header, pies, type Part } from "../components/card";

type Column = "todo" | "ongoing" | "review" | "done";
type Dot = "idle" | "working" | "waiting";

// The board's columns and their pies, as the app draws them since 0.7.0 (components/card.ts).
const columns = pies<{ name: Column; state: "not-started" | "started" | "done" }>([
  { name: "todo", state: "not-started" },
  { name: "ongoing", state: "started" },
  { name: "review", state: "started" },
  { name: "done", state: "done" },
]);

const tasks: Record<string, { id: string; title: string; line?: Part[] }> = {
  m63: { id: "m6-3", title: "M6.3 Domain, landing page, brand assets" },
  m61: { id: "m6-1", title: "M6.1 Signing, notarization, DMG, Homebrew cask" },
  m62: { id: "m6-2", title: "M6.2 Auto-update" },
  m55: { id: "m5-5", title: "M5.5 Settings: shortcuts and theme" },
  m52: { id: "m5-2", title: "M5.2 Views and the filter query" },
  esc: { id: "esc-close", title: 'Replace "esc" in the new task sheet with a close button' },
  ren: { id: "rename", title: "Click the task name in the title bar to rename it" },
  drag: { id: "drag-cards", title: "Drag tasks between columns" },
  m46: { id: "m4-6", title: "M4.6 From a branch to its task", line: [{ work: "+46 −9" }] },
  m56: { id: "m5-6", title: "M5.6 Away from the window", line: [{ work: "+131 −20" }] },
  d1: { id: "m4-2", title: "M4.2 Pull, push, sync states" },
  d2: { id: "m4-4", title: "M4.4 Code state, read only" },
  d3: { id: "m5-1", title: "M5.1 Go to (⌘P) and commands (⇧⌘P)" },
  d4: { id: "m1-7", title: "M1.7 Reopen a closed pane" },
  d5: { id: "m1-8", title: "M1.8 Tabs in panes" },
  d6: { id: "m1-9", title: "M1.9 The app's icon in the Dock" },
  d7: { id: "m2-7", title: "M2.7 The task menu" },
  d8: { id: "m5-4", title: "M5.4 Column menu" },
};

// A finished column shows its 8 newest, then how many more (decisions.md §6, Calm).
const done = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];
const todo = ["m63", "m61", "m62", "m55", "m52"];

export interface Step {
  /** When it happens, in milliseconds from the start of the loop. */
  at: number;
  columns?: Record<Column, string[]>;
  dots?: Record<string, Dot>;
  /** What a card's line says, the most important first; an empty list says nothing. */
  lines?: Record<string, Part[]>;
  working?: number;
  waiting?: number;
  /** A card that just changed, lit a moment. */
  flash?: string;
  /** The banner comes in (true) or goes (false). */
  banner?: boolean;
  /** ⇧⌘U is pressed. */
  key?: boolean;
  /** The loop starts over. */
  reset?: boolean;
}

export const steps: Step[] = [
  {
    at: 0,
    columns: { todo, ongoing: ["esc", "ren", "drag"], review: ["m46", "m56"], done },
    dots: { esc: "working", ren: "working", drag: "working" },
    lines: {
      esc: [{ doing: "testing", time: "16s" }],
      drag: [{ doing: "running", time: "12m" }],
    },
    working: 3,
    waiting: 0,
  },
  {
    at: 2600,
    dots: { drag: "waiting" },
    lines: {
      drag: [{ need: "needs permission", since: "0s" }],
      esc: [{ doing: "testing", time: "19s" }],
    },
    working: 2,
    waiting: 1,
    flash: "drag",
  },
  { at: 3200, banner: true },
  { at: 6200, key: true },
  {
    at: 6700,
    banner: false,
    dots: { drag: "working" },
    lines: { drag: [{ doing: "testing", time: "0s" }] },
    working: 3,
    waiting: 0,
  },
  {
    at: 9400,
    columns: { todo, ongoing: ["ren", "drag"], review: ["esc", "m46", "m56"], done },
    dots: { esc: "idle" },
    lines: {
      esc: [{ work: "+12 −1" }],
      drag: [{ doing: "testing", time: "3s" }],
    },
    working: 2,
    waiting: 0,
    flash: "esc",
  },
  { at: 14500, reset: true },
];

export interface State {
  columns: Record<Column, string[]>;
  dots: Record<string, Dot>;
  lines: Record<string, Part[]>;
  working: number;
  waiting: number;
}

/** The board as it stands after `step`, from `state`. */
export function apply(state: State, step: Step): State {
  return {
    columns: step.columns ? structuredClone(step.columns) : state.columns,
    dots: { ...state.dots, ...step.dots },
    lines: { ...state.lines, ...step.lines },
    working: step.working ?? state.working,
    waiting: step.waiting ?? state.waiting,
  };
}

/** The board at its first moment. */
export function first(): State {
  const empty: State = {
    columns: { todo: [], ongoing: [], review: [], done: [] },
    dots: {},
    lines: {},
    working: 0,
    waiting: 0,
  };
  return apply(empty, steps[0] ?? { at: 0 });
}

/** The four columns, each card as the app draws it. */
export function board(state: State): string {
  return columns
    .map(({ name, pie }) => {
      const list = state.columns[name];
      const count = name === "done" ? 35 : list.length;
      const cards = list.map((key) => {
        const task = tasks[key];
        if (!task) return "";
        const dot = state.dots[key] ?? "idle";
        const line = state.lines[key] ?? task.line;
        const agents = dot === "idle" ? [] : [dot];
        return card({ ...task, key, agents, ...(line && { line }) }, pie);
      });
      return (
        `<section>${header(name, pie, count)}${cards.join("")}` +
        (name === "done" ? `<div class="more">${count - list.length} more</div>` : "") +
        "</section>"
      );
    })
    .join("");
}

/** Agents waiting on you on another board: one on infra, its dot blue in the sidebar. */
const elsewhere = 1;

/**
 * The status bar: agents working and waiting on you, as the app's says it (decisions.md §7), on
 * every board of the vault, not only the one shown.
 */
export function status(state: State): string {
  const { working } = state;
  const waiting = state.waiting + elsewhere;
  let line = `<span class="it"><i class="dot working"></i>${working} agent${working > 1 ? "s" : ""} working</span>`;
  if (waiting) {
    line += `<span class="sep">·</span><span class="it lk"><i class="dot waiting"></i>${waiting} waiting on you</span>`;
  }
  line += '<span class="r"><kbd class="key" id="kbd">⇧⌘U</kbd>&nbsp; next waiting</span>';
  return line;
}

/** The sidebar's dots for the board: one per live agent. */
export function sidebar(state: State): string {
  return ["esc", "ren", "drag"]
    .filter((id) => state.columns.ongoing.includes(id))
    .map((id) => state.dots[id] ?? "idle")
    .filter((dot) => dot !== "idle")
    .map((dot) => `<i class="dot ${dot}"></i>`)
    .join("");
}
