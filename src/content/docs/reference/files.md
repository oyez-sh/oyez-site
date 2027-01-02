---
title: Files and folders
description: "Every file oyez reads and writes, in your vault, shared with git, and in its folder on this Mac, never shared."
section: reference
order: 5
---

What is shared lives in the vault, versioned with git. What is this Mac's lives in the vault's `.oyez/` and in oyez's own folder, never in git.

## In the vault, shared

| Path                       | What it is                                                        |
| -------------------------- | ----------------------------------------------------------------- |
| `boards/<board>/`          | A board. Every markdown file in it is a task.                     |
| `boards/<board>/<id>.md`   | A task: frontmatter, title, spec, implementation, open questions. |
| `boards/<board>/board.yml` | The board's columns, their states, hooks and layouts.             |
| `template.md`              | What a new task looks like.                                       |
| `repos.yml`                | How a task's copy of each repo is set up.                         |
| `views.yml`                | The boards' saved views, the same for everyone.                   |

Each is yours to edit, in oyez or any editor, or your agent's: ask it, from any task, and oyez follows the file as it changes.

## In the vault, this Mac's

| Path                       | What it is                                                            |
| -------------------------- | --------------------------------------------------------------------- |
| `work/<board>/<id>/`       | A task's folder: its copies of its repos. `OYEZ_WORK` moves it.       |
| `.oyez/spaces/<id>.json`   | A task's space: its layout, each pane's folder, each agent's session. |
| `.oyez/hooks-trusted.json` | The hooks you trusted, each by board, column and command.             |
| `.oyez/checks/<id>.json`   | A task's checks, as its column's hooks last ran.                      |
| `.oyez/looked/<id>.json`   | The files you marked viewed in its diff.                              |
| `.oyez/kept/<id>.json`     | What a task's code brought, as a range of commits per repo.           |
| `.oyez/recent.json`        | The tasks you opened last, for go to.                                 |
| `.oyez/boards-order.json`  | The sidebar's order of the boards, as you dragged them.               |
| `.oyez/board-views.json`   | The view each board was last shown in, to open it there again.        |
| `.oyez/drafts/`            | Your side of a task file's clash with an agent's edit, when not kept. |
| `.oyez/windows.json`       | Where the window was.                                                 |
| `.oyez/greeted.json`       | The username your git host greeted you by.                            |

`.oyez/` carries its own `.gitignore`, so it stays out of git whatever the vault ignores.

## In oyez's folder

`~/Library/Application Support/oyez/`:

| Path             | What it is                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `settings.json`  | This Mac's settings: switches, keys, vaults, `username`.                                                                    |
| `update-checked` | The day oyez last checked for an update on its own.                                                                         |
| `update-feed`    | The last update feed that verified, so a release found is said at launch, offline too.                                      |
| `updates.json`   | The version last launched, for `new in 0.7 ↗`.                                                                              |
| `hooks.yml`      | Hooks for every board's columns that say none, written by hand.                                                             |
| `repos.json`     | The clones of your repos this Mac knows.                                                                                    |
| `oyez.sock`      | The running app's socket, which `oyez` and the MCP server talk to.                                                          |
| `backups/`       | An agent's config as it was before oyez connected it.                                                                       |
| `histories/`     | By task, readable only by you: what each pane showed, the lines it drew over, and a hooks run that failed or was cut short. |
| `drafts/`        | A file's edits not saved when oyez quit.                                                                                    |
| `avatars/`       | Assignees' GitHub avatars, fetched again after a week.                                                                      |
| `crashes/`       | A report for each of the last 10 panics. Nothing is sent anywhere.                                                          |
| `shell/`         | oyez's shell integration for zsh and bash, which panes load.                                                                |

## In your agents' folders

Only on Connect, backed up first and taken out on Disconnect: the agent's hooks and oyez's MCP server, in its own config. See [Connecting agents](/docs/agents/connecting).
