---
title: Environment
description: "Every pane, hook and setup command oyez runs knows its task through environment variables, TASK_ID, TASK_FILE, TASK_BRANCH and the rest."
section: agents
order: 4
---

So a script, a hook or an agent always knows where it is, without being told: `oyez task path` uses `TASK_ID`, and so can you.

## What does every pane get?

| Variable      | What it is                                                                                                     | Example                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `TASK_ID`     | The task's id.                                                                                                 | `fix-auth`                                     |
| `TASK_FILE`   | Its file.                                                                                                      | `~/oyez/boards/web/fix-auth.md`                |
| `TASK_DIR`    | Its folder, where its copies of its repos are.                                                                 | `~/oyez/work/web/fix-auth`                     |
| `TASK_BRANCH` | Its branch, in each repo.                                                                                      | `task/fix-auth`                                |
| `BOARD`       | Its board.                                                                                                     | `web`                                          |
| `OYEZ_PANE`   | The pane (the tab), by its number, as `oyez status` reports it. You and agents name it by its handle (`fabu`). | `3`                                            |
| `OYEZ_SECRET` | What proves to the app that a request comes from this pane, which the app keeps in memory only.                | 128 random bits                                |
| `OYEZ_SOCKET` | The socket of the app that owns the pane.                                                                      | `~/Library/Application Support/oyez/oyez.sock` |
| `OYEZ_VAULT`  | The pane's vault.                                                                                              | `~/oyez`                                       |

And `oyez` on its `PATH`: the one inside the app.

## What does a hook get?

A column's hook runs in zsh with your login shell's environment (so your `PATH`), once per repo of the task, in its copy. It gets the task's `TASK_ID`, `TASK_FILE`, `TASK_DIR`, `TASK_BRANCH`, `BOARD` and `OYEZ_VAULT`, the app's `OYEZ_SOCKET`, a secret of its own in `OYEZ_SECRET` and `oyez` on its `PATH` (so `oyez send` works from a hook), never a pane's `OYEZ_PANE`, and:

| Variable | What it is                                                    |
| -------- | ------------------------------------------------------------- |
| `REPO`   | The repo's name, as its folder in the task's folder is named. |

A task with no repo runs its hooks once, in its folder, with no `REPO`.

## What does a setup command get?

A `repos.yml` setup command runs in the repo's fresh copy, as a hook runs (zsh, your login shell's environment, stopping at its first failed line), with:

| Variable        | What it is                                                          |
| --------------- | ------------------------------------------------------------------- |
| `MAIN_CHECKOUT` | This Mac's clone of the repo, the checkout your copy was made from. |
| `REPO`          | The repo's name.                                                    |

## What can I set?

| Variable     | What it does                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `OYEZ_VAULT` | The vault the app and `oyez` use, instead of the one remembered or `~/oyez`. A leading `~/` is your home folder. |
| `OYEZ_WORK`  | Where task folders go, instead of `work/` in the vault.                                                          |

## Does Codex see them?

Only if its config passes them: Codex starts MCP servers with a filtered environment. Connecting Codex writes `env_vars = ["TASK_ID", "OYEZ_VAULT", "OYEZ_PANE", "OYEZ_SOCKET", "OYEZ_SECRET"]` into its `[mcp_servers.oyez]` table for you, and oyez brings an older table up to date at launch.
