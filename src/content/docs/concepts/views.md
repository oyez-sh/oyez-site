---
title: Tags and views
description: "Tags are words on a task, found by #tag. A view shows a board by #tags and @people, saved by name in the vault's views.yml, the same for everyone."
section: concepts
order: 3.5
---

A board shows every task until you say otherwise: a click on a tag, **Filter ▸**, or a view you saved. What a board shows is never what it holds: nothing moves, and the status bar still counts every agent.

## How do I tag a task?

In the new task sheet (⌘N), by spaces or commas: as you type, the vault's tags that start with what you typed are offered, the most used first, with how many tasks have each. On a board, right-click a card, **Tags…**. In the file, `tags: [web, auth]` (see [Tasks](/docs/concepts/tasks)). An agent sets them with `create_task` and `update_task`'s `tags`, and `oyez task new` takes `--tag`, as often as needed.

A tag is a word, matched in any case and kept as first written. Every tag shows whole on its card, `#web`, in grey: tags are not state, so they never take a colour.

## How do I find the tasks with a tag?

- **On a board**, click a tag on a card: each column keeps its place, with only that tag's tasks, its count theirs. The title says it, `oyez / #web ▾  5 of 23 tasks  save as view…  clear`; **clear** or Escape shows every task again.
- **In go to (⌘P) and search (⇧⌘F)**, type `#web`: the tasks tagged so. `#web drag` narrows them by title in go to, by the phrase in search. A tag half typed already finds (`#we`), and several must all be there.
- **From the command line or an agent**: `oyez task list '#web'`, or `list_tasks`'s `query`. See [The command line](/docs/agents/cli).

## How do I see only my tasks?

**Filter ▸**: in a card's menu, in the board title's `▾`, or on a right-click of the board's ground. It offers **assignee** (me, the board's people the most assigned first, no one) then **tags** (the board's, the most used first). A tick filters at once, and the menu stays open for the next. Then **save as view…** in the title names it, to keep.

## What is a view?

A name and what it shows: `#tags` and `@people`, the words `oyez task list` reads. A view shows the tasks that have every tag it names and are assigned to any person it names. `@me` is whoever is looking, `@none` no one, `@marie` Marie.

The board's title says which view it shows, `oyez / mine ▾  7 of 23 tasks`, and its `▾` lists the board's views, each with what it shows and its key: ⌃1 to ⌃9 switch between them, ⌃0 shows all tasks. The cards leave unsaid what the view says of all of them: its tags, and the assignee when it names one person.

A board opens in the view you left it in, after a relaunch too; this is kept on this Mac, in `.oyez/board-views.json`. ⌘[ goes back through places, not views.

## Where are views kept?

In `views.yml` at the vault's root, beside `repos.yml`, committed with the vault, so a view is the same for everyone who opens it. There are no personal views: `@me` is what makes a shared view yours.

```yaml
views:
  - name: mine
    show: "@me"
  - name: phase 5
    show: "#phase-5"
    boards: [oyez]
```

- `name`: what the title and the `▾` say.
- `show`: its `#tags` and `@people`, quoted, since `#` starts a comment in YAML. Without it, a view shows every task.
- `boards`: the boards it shows on; without it, every board.

**save as view…** writes it for you: a name, and **every board** switched on or off (off: this board's alone). Saved under a name it has already, that view shows the new filter. **Edit views.yml…** in the `▾`, and **Edit views.yml** in ⇧⌘P, open the file in oyez's own editor; a view you change there shows its new filter at once. `oyez check` names the line of a view with no name, a key a view does not have, or a board the vault lacks.

Or tell your agent, from any task: "save a view of my tasks tagged web". It writes the view in `views.yml`, and the board's `▾` lists it.
