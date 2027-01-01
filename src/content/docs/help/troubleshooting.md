---
title: Troubleshooting
description: "When a dot does not move, a tool says no, a hook does not run or the status bar says something is off, what it means and what to do."
section: help
order: 2
---

oyez says what is wrong where you look: in a notice at the window's bottom right, on the card, in the pane, or in the tool's answer. A notice goes once what it says is fixed, or with its ×. These are the messages, and what to do about them.

## The status bar says `no agents connected · connect`

No agent's profile on this Mac has oyez's hooks yet. Click **connect**, or open Settings › Agents, and connect yours. See [Connecting agents](/docs/agents/connecting).

## An agent's dot never changes

- **It was started outside oyez.** Its hooks report only from a pane of oyez, where `TASK_ID` and `OYEZ_PANE` say which task and pane. Elsewhere `oyez status` does nothing, on purpose: the hooks are global.
- **Its profile is not connected.** Each profile has its own switch in Settings › Agents (`~/.claude`, `~/.claude-work`…). Turn on the one the agent runs in.
- **Codex has not trusted them yet.** Codex asks once, the next time it starts.

## A tool says `the live tools work from an oyez pane`

`run`, `wait_for_exit`, `read_pane`, `open_pane`, `close_pane`, `open_space`, `open_file`, `create_and_start_task` and `clear_checks` act in the agent's own task space. Start the agent in a task's pane in oyez, with the app running. The file tools work from anywhere.

## A tool says `refused: oyez cannot tell this agent is in one of its panes`

The agent was started before its connection passed the pane's secret, `OYEZ_SECRET`. oyez brings connections up to date at launch; start the agent again in its pane. If it still says so, turn its profile off and on in Settings › Agents, then start it again.

## The agent has no `run` tool

Settings › Agents › Agents open panes is off: agents run commands in their own shell. Turned back on, it applies from the agent's next session.

## Codex does not see its task

Codex starts MCP servers with a filtered environment. Its `[mcp_servers.oyez]` table must pass `env_vars = ["TASK_ID", "OYEZ_VAULT", "OYEZ_PANE", "OYEZ_SOCKET", "OYEZ_SECRET"]`, as connecting writes it. Turn Codex off and on in Settings › Agents if the table was edited.

## `oyez status` says `the vault at … is not open in this oyez`

The pane's vault is not one this oyez has open. Open it in the app (the switcher's **Open a folder…**), or check `OYEZ_VAULT`.

## A move says `no assignee set`

oyez does not know your GitHub or GitLab username, so a task you start is not assigned to you. Run `oyez welcome` in a task's pane: its first question is your username. It is kept in `~/Library/Application Support/oyez/settings.json`:

```json
{ "username": "your-username" }
```

## `oyez send` says the space is not open

It types into an agent in the task's space, so the space must be open with an agent in it. Open the task with ⌘P (an agent can call `open_space`), start an agent in its pane, then send again. See [The command line](/docs/agents/cli).

## A hook did not run

- **It is waiting for you.** A hook asks before it runs until you trust it. Its confirmation comes up in the vault it belongs to, when that vault is shown.
- **The task went to another board.** That runs no column's hooks.
- **The column has none.** A board that says nothing for a column uses `hooks.yml` in oyez's folder; `[]` says none.
- **`board.yml` cannot be read.** `oyez check` says which file and line, and why.

## The task went back to review, in coral

One of the new column's hooks failed, so the task went back where it came from. Its card says `hook failed` in coral; hover it for which hook, where and when. A notice says it too (`Not moved to done: cargo test failed`), with **Try again** (⌘↵), **Move anyway**, which puts the task where you moved it, and **Show output**. The hooks' pane of the task shows the output, the line that failed, and `send to <agent> ⌘L`, `copy` and `retry ⌘↵`.

A failure that no longer matters (its work landed on main anyway) can be cleared: ask your agent to clear the task's checks (`clear_checks`).

## A notice says `its tasks are as last read`

A file or folder under `boards/` is not readable now (`boards/core: its folder could not be read (Too many open files): its tasks are as last read`). Its cards stay as they were last read, and oyez reads it again when it next changes, or soon on its own when the system ran short of open files.

## A notice says `The vault is not synced`

It says why and what to do, in a sentence (`its remote did not let this Mac in. Check that git reaches it (git pull in the vault).`), with **Copy output** for what git printed. The vault's commits wait locally; work goes on. `3 changes not pushed · offline`, in the status bar, is only the network, and clears on its own. **Sync now** in ⇧⌘P tries at once.

## A notice says the remote has `.oyez/` in git

`.oyez/` holds each Mac's own state: the hooks you trusted, each space's saved layout. oyez never takes it from git, where a pull could change what runs on your Mac, so it does not sync the vault until it is removed there: `git rm -rf .oyez`, then commit and push.

## A pane does not show its command or its time

oyez's shell integration is for zsh and bash. Another shell works as a terminal, without command tracking. If the status bar says `shell integration off`, it says why.

## Banners never come

oyez posts banners only for what waits on you, only from the vault shown, and none while you look at the task. Check that macOS lets oyez notify, in System Settings › Notifications.

## macOS asks whether oyez can access your Desktop, Photos or Music

A program in a pane asked, not oyez: macOS asks about the app it runs in. Refuse what your work does not need; the agent carries on. See [the FAQ](/docs/help/faq#why-does-macos-ask-whether-oyez-can-access-my-desktop-photos-or-music).

## A notice says `oyez hit a bug last time`

oyez panicked, and left a report: **Show report** opens it in Finder, **Report it** opens a GitHub issue with the report in it, your home folder written `~`. Nothing is sent until you submit the issue there.

## How do I send feedback?

The **?** beside Settings, at the sidebar's foot, has **Send feedback** and **Read the docs**; Send feedback is also in ⇧⌘P and the Help menu. It opens a new GitHub issue with your oyez, macOS and Mac filled in, sent only when you submit it.
