---
title: The command line
description: "`oyez` manages boards and tasks from any terminal, prints JSON for scripts with --json, and from a task's pane sends to its agent, opens files and sets up its copies."
section: agents
order: 3
---

The app and the command are both `oyez`, one binary inside the app (see [Install](/docs/install)). Its task and board commands act on the vault's files directly, so they work with the app closed; the MCP server runs the same code, so an agent and a script get the same answers.

## Which vault does it use?

`--vault <path>`, else `OYEZ_VAULT`, else `~/oyez`. In a pane of oyez, `OYEZ_VAULT` is the pane's own vault.

## How do I name a task?

By its id (`fix-auth`), by `board/id` (`web/fix-auth`) when two boards have the same name, or by its branch (`task/fix-auth`). With no task named, `oyez task show`, `path` and `section` use the pane's own (`TASK_ID`), else the task whose branch is checked out where you run it.

## What can it do?

```sh
oyez board list
oyez board new web --columns todo,ongoing,review,done

oyez task new "Fix token refresh race" --board web --spec "Two tabs refresh at once." --tag auth
oyez task list --board web --status review
oyez task list '@me #auth'
oyez task show fix-auth
oyez task move fix-auth review
oyez task move fix-auth --board ideas
oyez task edit fix-auth --title "Fix the token refresh race" --set tags=auth
```

Every command, as `oyez help` lists it: [CLI commands](/docs/reference/cli).

## How do I find tasks?

`oyez task list` takes a query, the words a board's views read (see [Tags and views](/docs/concepts/views)):

- `#web`: a tag the task has. Several must all be there.
- `@me`: tasks assigned to you; `@marie` to Marie, `@none` to no one. Several are any of them.
- any other word: in the task's title or id, in any case and any order.

```sh
oyez task list '@me'
oyez task list '#web @me pricing' --board web
```

Quote it: `#` starts a comment in the shell. An agent asks the same with `list_tasks`'s `query`.

## How do I script it?

`--json` prints what it did as JSON, the same JSON the MCP tools answer with:

```sh
oyez --json task show fix-auth | jq -r .status
```

```json
{
  "id": "fix-auth",
  "board": "web",
  "path": "~/oyez/boards/web/fix-auth.md",
  "title": "Fix token refresh race",
  "status": "review",
  "assignee": "xd4v",
  "tags": ["auth"],
  "repos": ["github.com/acme/api"],
  "branch": "task/fix-auth",
  "created": "2026-12-01",
  "sections": { "Spec": "…", "Implementation": "…", "Open questions": "" }
}
```

`oyez task path` prints only the file's path, and `oyez task section <name>` one section as written, which suits a hook or an agent's first prompt:

```sh
claude "$(oyez task path)"
gh pr create --title "$TASK_ID" --body "$(oyez task section Implementation)"
```

A section the file lacks is an error naming the file, never empty output.

## How do I know oyez reads my files as meant?

`oyez check` says what of the vault's `board.yml`, `repos.yml` and `views.yml` files oyez cannot use as written, each with its file and line: a hook named with no `cmd`, hooks for a column the board lacks, a column state that is none of the four, a `repos.yml` key that names no repo, commands not under `setup:`, a view with no name or on a board the vault lacks. It exits 1 while there is any, and says `every file reads as written` when there is none; `--json` gives them as a list of `file` and `problem`. Run it after editing one, by hand or by an agent.

## What does a move say?

What it sets off. Moving a task to a column with hooks says them, in order, and whether they run now or wait for you to confirm them in oyez; a column without says `no hooks run for review`. It never waits for them. See [Hooks](/docs/automation/hooks).

## What works only in a task's pane?

These act in the running app, on the pane's task, so they need `TASK_ID` and the app's `OYEZ_SOCKET`, as every pane and every hook has:

- `oyez send <text>` types a message into the task's agent and sends it, as ⌘L does: to the agent that last said something in its space. oyez only types, so any agent takes it, a slash command too (`oyez send /quality-check`). It says where it went (below).
- `oyez welcome` shows the banner, asks your GitHub or GitLab username, connects the agents you tick, and starts one on this task, its prompt shown first. The first task's shell runs it; run it again to change your username or connect an agent.
- `oyez open <file> [--line <n>]` shows a file in a tab beside the pane, the keyboard left where it was.
- `oyez setup` sets the task's copies of its repos up again, as `repos.yml` says.
- `oyez link <file>` links a file of your checkout into this copy, and into every task's from now on (`oyez link .env`).
- `oyez status working | waiting | done` reports an agent's state, from its hooks. See [Connecting agents](/docs/agents/connecting).

`oyez mcp` serves the MCP server on stdin and stdout, for an agent's MCP config to run.

## What does `oyez send` say?

One line, naming the agent by its tab's name, the task and the pane:

```text
$ oyez send /quality-check
sent to Claude Code in fix-auth · pane 3
```

With `--json`:

```text
$ oyez --json send /quality-check
{"sent":true,"agent":"Claude Code","task":"fix-auth","pane":3}
```

The task is `TASK_ID`, so in a pane or a hook it is that task's agent. To send to another task's agent, name it: `TASK_ID=<id> oyez send ...`. In a column's hook, the line goes to the hook's output, and the hook passes as before.

It fails, so a hook goes coral, and says what to do next:

| When                         | It says                                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| the task's space is not open | ``the space of `fix-auth` is not open in oyez, so no agent is there: open it with ⌘P (or open_space), start an agent in it, then send it again`` |
| no agent is in it            | ``no agent works in the space of `fix-auth`: start one in a pane, then ask again``                                                               |
| outside a task               | `oyez send types into a task's agent: run it in a task's pane or hook in oyez, or name the task, TASK_ID=<id> oyez send ...`                     |
| the app is not running       | `oyez is not running: open it, then run this again.`                                                                                             |
