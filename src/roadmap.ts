// What is coming, by hand, for /roadmap: each line a name and what you will feel, its `code` as
// code. No dates, no order. A line that ships stays, with the release it shipped in, so the page
// shows we ship (David, 28 December 2026: "something subtle"); its words then say what it does
// now. Nothing internal or security-related goes on. The `roadmap` task (landing-page board)
// replaces this file with one read from the oyez board's up-next column, the page kept as it is.
// Checked against the oyez board's tasks, and what shipped against the oyez repo's tags and this
// repo's release notes, 1 January 2027 (0.7.0).

export interface Coming {
  /** Its name, in Oyez Display capitals: a few words. */
  name: string;
  /** What you will feel, a sentence or two, in mono. */
  line: string;
  /** The release it shipped in (`0.3.0`), whose notes the page links to; none while it is coming. */
  shipped?: string;
}

export const coming: Coming[] = [
  {
    name: "Panes you can name",
    line: "Every terminal pane has a short name you can say, like `tamo`, so you and your agents mean the same one. ⌘L copies it.",
    shipped: "0.3.0",
  },
  {
    name: "Panes across tasks",
    line: "Ask an agent to check the server log in another task, and it reads that pane. No copying output across.",
  },
  {
    name: "Hooks you can watch",
    line: "When a task moves, its hooks run in a pane of the task: each step named, its output under it. Click the task to see where it is.",
    shipped: "0.3.0",
  },
  {
    name: "Search, agents included",
    line: "⇧⌘F finds what your terminals showed, what you and your agents said included, even lines an agent has since drawn over, in any task, closed ones too.",
    shipped: "0.3.0",
  },
  {
    name: "Your own order",
    line: "Drag a task above another, and the column keeps the order you gave it.",
  },
  {
    name: "Tags",
    line: "See a task's tags on its card, and click one to show only its tasks. `#auth` finds them in go to and search.",
    shipped: "0.6.0",
  },
  {
    name: "Boards in order",
    line: "Drag a board in the sidebar to where you want it. Its ⌘ key follows.",
    shipped: "0.3.0",
  },
  {
    name: "Drop files on a pane",
    line: "Drag a file from Finder onto a terminal and its path is typed at the prompt, so a screenshot dropped on your agent's pane gives it the path.",
    shipped: "0.5.0",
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
    line: "Send feedback from the ? beside settings: it opens a GitHub issue with your oyez, macOS and Mac filled in, sent only when you submit it.",
    shipped: "0.5.0",
  },
  {
    name: "What’s new, in a line",
    line: "After an update, the status bar says `new in 0.7 ↗`. Click it for the notes, or let it go.",
    shipped: "0.6.0",
  },
  {
    name: "Sideways scrolling",
    line: "Boards wider than the window scroll sideways: trackpad, ⇧ + wheel, arrow keys, or drag a card to the edge.",
    shipped: "0.4.0",
  },
  {
    name: "Hooks stop on failure",
    line: "A hook stops at the first line that fails and shows which one.",
    shipped: "0.4.0",
  },
  {
    name: "One dot per agent",
    line: "Cards show a dot for each agent on the task, up to 3, waiting on you first. Blue is waiting on you, lime is working.",
    shipped: "0.5.0",
  },
  {
    name: "Cards, every word whole",
    line: "A card says what needs you first, `needs permission 3m` in blue, its title whole and its id under it. Nothing is cut with `…`.",
    shipped: "0.7.0",
  },
  {
    name: "Views of a board",
    line: "Save a board seen your way, `mine` or `#web`, in `views.yml`, the same for everyone who opens it. ⌃1 to ⌃9 switch.",
    shipped: "0.7.0",
  },
  {
    name: "Columns with a state",
    line: "Each column is not started, started, done or canceled, and a small pie before its name says which. Only done counts as shipped.",
    shipped: "0.7.0",
  },
  {
    name: "Light theme",
    line: "Light, dark, or follow macOS. Plus larger text sizes.",
  },
  {
    name: "Images in tasks",
    line: "Paste an image into a task file. It is saved next to the file and shown in the preview.",
  },
  {
    name: "Hook examples",
    line: "Ready-made hooks to copy into a column: open a PR, run tests, send a notification.",
  },
];
