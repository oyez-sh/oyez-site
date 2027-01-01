---
title: Settings
description: "oyez's settings, General, Agents, Boards and Shortcuts, are this Mac's, kept in its settings.json. A board's columns, hooks and layouts are its board.yml."
section: reference
order: 4
---

Settings (⌘,) holds what is this Mac's. What a board does (its columns, hooks and layouts) is its `board.yml`, shared with the vault: see [Boards and columns](/docs/concepts/boards).

## General

| Setting                         | Default | What it does                                                                                                                                                                                                                                         |
| ------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Check for updates automatically | on      | oyez looks for a new version 5 seconds after launch, then every hour; once a day it sends the version you run, and nothing else. Off: it does not look on its own, so you may miss a security fix; Check for updates, in the oyez menu, still looks. |
| Version                         |         | The version you run and how your copy updates (`Installed with Homebrew: updates run brew upgrade --cask oyez.`), with **check now**.                                                                                                                |

## Agents

| Setting                     | Default | What it does                                                                                                                                                                                                                                    |
| --------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A switch per agent profile  |         | On connects it: its hooks and oyez's MCP server. Off puts its files back as they were. **show details** lists what was written. See [Connecting agents](/docs/agents/connecting).                                                               |
| Agents open panes           | on      | Agents open a pane beside theirs to run a build, a server or a prompt you type into. Off: `run`, `open_pane`, `wait_for_exit` and `create_and_start_task` are not offered, and agents run commands in their own shell, from their next session. |
| Bring agents back at launch | off     | Each agent in a pane when oyez quit starts again in it at launch, its space open behind the window, waiting on you. Off: each comes back when you open its task.                                                                                |

## Boards

| Setting                                      | Default | What it does                                                                                                                     |
| -------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Show task ids on cards                       | on      | Each card's id, under its title, in grey. Off: in its tip, under the pointer and on the selected card.                           |
| Confirm before hooks run                     | on      | A move asks before each hook until you trust it. Off: they just run; a failing one still stops the rest and takes the task back. |
| Open the column's layout when a task arrives | on      | A task landing in a column with a layout (`layouts:` in `board.yml`) has its space arranged. Off: its space stays as it is.      |
| Open on what changed since you looked        | on      | The diff opens on what changed since you marked each file viewed. Off: on the whole branch. Its header switches either way.      |
| Fold tests                                   | on      | Test files come folded in the diff.                                                                                              |
| Fold generated files and lockfiles           | on      | Generated files and lockfiles come folded in the diff.                                                                           |

Show task ids on cards applies at once; the others from the next move, or the diff's next reading.

## Shortcuts

Every command with its keys. Click one to change it. See [Keyboard shortcuts](/docs/reference/shortcuts).

## Where are settings kept?

In `~/Library/Application Support/oyez/settings.json`, this Mac's only, never in a vault. It holds the switches above, the keys you chose, the vaults this Mac holds and their order, and your username:

```json
{
  "username": "xd4v"
}
```

`username`, your GitHub or GitLab username, is who a task you start is assigned to. `oyez welcome` asks it and writes it; run it again in any task's pane to change it. Without it, oyez finds you from git (see [Tasks](/docs/concepts/tasks)). A key oyez does not know, or one it cannot read, keeps its default; the file is read key by key.
