---
title: Set up with an agent
description: "Your first task can be setting oyez up: your agent asks how you work, writes your boards, hooks and repo setup, tries each command, and you read what it wrote."
section: start
order: 3
---

Your first task in oyez is oyez. Your agent asks how you work, writes the files that fit oyez to it, and tries every setup command before it keeps one. No settings page to learn: you answer five questions, then read what it wrote.

## How do I start it?

The first time you open oyez, choose where your vault goes (`~/oyez` unless you choose another) and click **Set up with an agent** (⌘↵). oyez makes the vault, puts one task in it, `set-up-oyez` on the `tasks` board, and opens its space. Its shell greets you (`oyez welcome`):

1. **Your GitHub or GitLab username**, filled in when oyez can tell. Tasks you start are assigned to it.
2. **The agents on this Mac** (Claude Code, Codex, pi), each profile with its folder and version. Tick the ones to connect (↑ ↓, space, ↵). It is the same as Settings › Agents: the config is backed up first, and Settings takes it out again exactly.
3. **The agent to start**, with the prompt it starts with shown first:

```text
Help me setup oyez. See ~/oyez/boards/tasks/set-up-oyez.md: read the brief, ask me what the brief asks, and follow it.
```

The pane becomes that agent's, and the brief opens beside it. Esc at any step leaves you at your prompt, to start an agent yourself. `oyez welcome` runs it all again.

## What will it ask me?

First it reads what answers itself: each repo's README, its package files, its CI. Then it asks the rest, one question at a time:

1. Which repos the work happens in, and where each is checked out.
2. How finished work lands: a pull request, a merge into main, or neither.
3. What must pass before it does: tests, a lint, a build.
4. Whether work stops in review for you to read before it lands.
5. Which boards: one per project or side of your life, or one for everything.

## What does it write?

Plain files in your vault, and nothing outside it:

| File                       | What it holds                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| `boards/<board>/board.yml` | Each board's columns, and the hooks that run as a task lands in one: tests, a push, a pull request.  |
| `repos.yml`                | How a task's fresh copy of each repo gets ready before your shell starts: `npm ci`, a linked `.env`. |
| `template.md`              | What a new task holds, only if yours should hold more than the default.                              |

It tries each setup command in a scratch clone (`.oyez/scratch/`, in the vault) and keeps only what passes. It never runs a hook to try it: each hook asks you before its first run anyway. It finishes with `oyez check`, which names any line oyez would misread, until every file reads as written.

Without a yes from you, it never changes your repos, their `CLAUDE.md` or `AGENTS.md`, or your config, never pushes or adds a remote, and never turns your work into tasks. Your existing issues (GitHub, Linear, a `TODO.md`) become tasks if you ask.

## How do I check what it wrote?

It moves the task to review with a line per file it wrote, and what it could not try. Read them, change what you like (⇧⌘P opens each file), and move the task to done. The vault commits every version of its files as it goes, so there is nothing to merge.

Your next task runs on what it wrote: [Your first task](/docs/first-task). When the way you work changes, change it the same way: tell the agent in any task what you want ("run the tests when a task reaches review"), and it edits the file.

## What if I have no agent yet?

The welcome says so. Install Claude Code, Codex or pi, then run `oyez welcome` in the task's pane. Until one is connected, the space's status bar says `connect an agent first · connect`.

Or click **Create empty**: the vault without the task, its files yours to write. See [Boards and columns](/docs/concepts/boards) and [Repos and worktrees](/docs/concepts/repos-and-worktrees). Joining a team instead? Clone its vault: its files come with it.

## I am the agent. What is asked of me?

The brief in your task file (`$TASK_FILE`, or `oyez task show`) is what you follow; it ships with the app and is tested against the formats it teaches. In short:

- Ask the five questions above, one at a time, after reading what answers itself.
- Write in `$OYEZ_VAULT` only. Make boards with `oyez board new <name> --columns todo,ongoing,review,done`.
- Try each setup command before you write it: `git clone --local <checkout>` into `.oyez/scratch/<name>`, `MAIN_CHECKOUT` set to the checkout, run there with the `run` tool so the person sees it. Delete the clone after.
- Never run a hook to try it.
- Run `oyez check` until it says `every file reads as written`.
- Move the task to review. Under `## Implementation`: a line per file written, its path first, then what it does; then what you could not try.

The formats: [Files and folders](/docs/reference/files), [Hooks](/docs/automation/hooks), [For agents](/docs/agents/for-agents).
