// What is coming, by hand, for /roadmap: each line a name and what you will feel, its `code` as
// code. No dates, no order, no statuses. A line that ships comes off (the release notes say it
// then); nothing internal or security-related goes on. The `roadmap` task (landing-page board)
// replaces this file with one read from the oyez board's up-next column, the page kept as it is.
// Checked against the oyez board's tasks, 15 December 2026.

export interface Coming {
  /** Its name, in Oyez Display capitals: a few words. */
  name: string;
  /** What you will feel, a sentence or two, in mono. */
  line: string;
}

export const coming: Coming[] = [
  {
    name: "Panes you can name",
    line: "Every terminal pane gets a short name you can say, like `tamo`, so you and your agents mean the same one. ⌘L copies it.",
  },
  {
    name: "Panes across tasks",
    line: "Ask an agent to check the server log in another task, and it reads that pane. No copying output across.",
  },
  {
    name: "Hooks you can watch",
    line: "When a task moves, its hooks run in a pane of the task: each step named, its output under it. Click the task to see where it is.",
  },
  {
    name: "Search, agents included",
    line: "⇧⌘F already finds your tasks and what your terminals show. Next, everything you and your agents said, in any task, closed sessions included. Claude Code and pi first.",
  },
  {
    name: "Your own order",
    line: "Drag a task above another, and the column keeps the order you gave it.",
  },
  {
    name: "Tags",
    line: "See a task's tags on its card, filter the board by one, find them with `#auth`.",
  },
  {
    name: "Boards in order",
    line: "Drag a board in the sidebar to where you want it. Its ⌘ key follows.",
  },
  {
    name: "Drop files on a pane",
    line: "Drag a file from Finder onto a terminal and its path is typed at the prompt. A screenshot goes straight to your agent.",
  },
  {
    name: "Links between tasks",
    line: "Write `[[fix-auth]]` in a task and it links to that task. ⌘-click to go there.",
  },
  {
    name: "Nicer markdown",
    line: "Task files that read better: headings and structure in colour as you write, and a preview set like a good page.",
  },
  {
    name: "Feedback from the app",
    line: "Tell us what is wrong, or what you want, without leaving oyez.",
  },
  {
    name: "What’s new, in a line",
    line: "After an update, one small banner says what it brought. Click it for the notes, or close it.",
  },
];
