---
title: Boards and columns
description: "A board is a folder in your vault's boards/, shown as a kanban. Its columns are its board.yml's, each not started, started, done or canceled, its pie saying which."
section: concepts
order: 2
---

A board is a project, not a repo: its tasks can work in any repos, or in none. Every markdown file in the board's folder is a task, and sits in the column its `status:` names.

## What does a card show?

What matters first, and never a word cut with `…`:

- **Its dot and its title**, whole, wrapped at its words. The title is bright while something is on the task (an agent working or waiting on you, its hooks running, a hook failed) and grey at rest. With no agent live, the dot is its column's pie (below). See [The dots](/docs/concepts/agent-states).
- **Its id**, on a line of its own under the title, in grey. Settings › Boards › **Show task ids on cards** turns them off.
- **One line, only when something happens**, the most important first: `hook failed` in coral; what its agents need from you, in blue, and since when (`needs permission 3m`, `needs you`, `finished 3m` for a turn over you have not seen), a click on it opening the pane that waits; its column's hook running (`check 41s`); a command running (`testing 16s`, `quiet 1m`). With nothing happening, a task with work shows its code and its checks: `+184 −22 · ✓ 2 checks`.
- **Its tags**, every one whole (`#web`). A click on one shows only its tasks: see [Tags and views](/docs/concepts/views).
- **Its assignee's avatar**, at its top right.

Rest the pointer on a card for a second, or select it, and its tip says what the card leaves out: which hook failed, where and when (`bring main in failed  in oyez · 4m ago`), how many agents (`3 agents, 1 needs you`), how long one has thought (`thinking 42s`), its age (`13m ago`). A card in a finished column is quiet: its title in grey, its id, and a line only for a failure.

## What does board.yml hold?

Four things, all optional. A board with no `board.yml` has the columns `todo`, `ongoing`, `review`, `done`, and no hooks.

```yaml
columns: [todo, ongoing, review, done, parked]

states:
  parked: canceled

hooks:
  on_status:
    review: ["cargo test"]
    done:
      - name: push
        cmd: git push -u origin HEAD

layouts:
  review: review
```

- `columns`: the columns, in order. A task's `status:` names one.
- `states`: a column's state, when its name and place do not say it (below): `not-started`, `started`, `done` or `canceled`.
- `hooks.on_status`: what runs when a task lands in a column. See [Hooks](/docs/automation/hooks).
- `layouts`: how a task's space is arranged when it lands in a column: `review` (the task file over the agent at the left, the diff at the right), `agent-task` (the agent at the left, the task file at the right) or `none`. None unless it says.

A key oyez does not know is ignored, so a newer file still loads. A file that cannot be read falls back to the default columns, and a notice says why; `oyez check` names the file and line of each mistake. A column's menu has **Edit board.yml…**, which opens it in oyez's own editor; the board follows it as you save.

Or never open it: tell your agent, from any task, "add a column for blocked tasks". It edits `board.yml`, and the board follows it the same way.

## What is a column's state?

Each column is **not started**, **started**, **done** or **canceled**, and a small grey pie before its name in its header says which: an empty ring not started; a share filled started, more for each started column further along the board; full done; a ring struck through canceled.

Done and canceled are both finished: their cards go quiet (grey titles, no tags, the 8 newest then `27 more`), their tasks' copies of their repos are removed once their work has landed (see [Repos and worktrees](/docs/concepts/repos-and-worktrees)), and they rank lower in go to and search. Only done counts as shipped: the done timeline shows done columns, never a canceled one. A board may have several columns of a state, or no done column at all.

Where `states:` says nothing, a column's state is read from its name and place, so a board that never says one works as it always did:

- `canceled` or `cancelled` is canceled;
- `done`, and the last column that is not canceled, are done;
- `ongoing`, `in-progress` and `doing` are started, even first;
- the first column, `backlog`, `todo` and `triage` are not started;
- any other column is started.

Set one from the column's `···` menu, **State ▸**, which writes one line under `states:` only when the name and place would say otherwise. A state oyez does not know reads as if not written, and `oyez check` names its line. An agent reads each column's state in `list_boards`.

## What if a task's status names no column?

It sits in `no status`, shown first on its board while it holds a task. A task never disappears for what its file says. Move it out with ⌥→ or a drag.

## How do I move a task?

Any of these, and each only rewrites the `status:` line of its file:

- drag its card to another column;
- select it and press ⌥← or ⌥→;
- right-click it, **Move to ▸**;
- edit the `status:` line yourself, in oyez or any editor;
- let its agent do it, with the MCP tool `update_task`, or `oyez task move <task> <column>`.

The card moves in the frame you let go. Then the column's hooks run, however it moved.

## How do I select and open tasks from the keyboard?

On a board: the arrows select a task (⌘ and an arrow go all the way to the top or bottom of the column, the first or last column), ↵ opens it, ⌘⌫ deletes it, ⌥← and ⌥→ move it, Escape lets it go. ⌃1 to ⌃9 switch the board's views, ⌃0 shows all its tasks. See [Keyboard shortcuts](/docs/reference/shortcuts).

## What does a column's menu do?

Its `···` opens: **Rename**, **Edit board.yml…** (with the column's hook count), **Layout for tasks here ▸**, **State ▸**, and **Delete column**.

- Renaming rewrites the `status:` line of each task in the column, and the column's name in `board.yml` (its hooks, layout and state keep it). It never leaves a column half renamed.
- **State ▸** sets the column's state (above), the current one marked.
- Deleting is for an empty column, and never the board's only done column, wherever it sits: a canceled column after done can go. Its hooks go with it; git keeps them.

## How do I move a task to another board?

Drag its card onto the board in the sidebar. Its file moves, keeping its column when the new board has one of that name, else landing in its first. Its space, its agents and its copies of its repos go with it. No column's hooks run: filing a task is not moving its work on. `oyez task move <task> --board <board>` and `update_task`'s `board` do the same.

## How do I make, rename or delete a board?

- **New board** (⇧⌘B, or the title bar's `+`): its name (lowercase letters, digits and hyphens: its folder) and its columns, in order. `oyez board new <name> --columns a,b,c` does the same.
- Drag a board in the sidebar to reorder it; its ⌘ key follows its place. The order is this Mac's, never in git.
- Click the board's name in the title bar to rename it. Its folder, its tasks' copies and the hooks you trusted on it follow.
- Right-click the board for **Delete board…**: its folder goes to the Trash, and its tasks' spaces, folders and branches with it. It asks first when the board has tasks.

## What if the columns don't fit?

The board scrolls sideways: two fingers on a trackpad, ⇧ and the wheel with a mouse, ← and → into a column out of view, or hold a card at the board's edge while you drag it.

## What is the done timeline?

What the board shipped, a day at a time: the tasks in its done columns (never a canceled one), when each got there, what its code changed (`+210 −34`) and who did it. **Done timeline** in ⇧⌘P opens it; the range is the last 28 days until you choose another. ↑ and ↓ go through it, ↵ opens a task's space.

⌘W closes it and takes you back where you were, the board or the space you opened it from; ⌘[ and ⌘] then skip it until you open it again.
