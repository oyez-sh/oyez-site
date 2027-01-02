---
title: Hooks
description: "A column's hooks are shell commands in its board.yml that run when a task lands in it, the tests, a push, a pull request, one line of YAML each."
section: automation
order: 1
---

The loop is oyez's; the rest is your hooks. Anything you do your own way (opening pull requests, a commit trailer, a message to your chat, a deploy) is one line in `board.yml`, never a feature to wait for.

## How do I write one?

Under `hooks.on_status`, the column's name, then its commands in order:

```yaml
hooks:
  on_status:
    review: ["cargo test"]
    done:
      - git push -u origin HEAD
      - name: open the pull request
        cmd: gh pr create --fill
```

A hook is a command as text, or a `name` and its `cmd`. Its name is how it is said on one line: in the checks, the status bar and an agent's answer. Without one, its command's first line is.

Open a board's file with a column's `···` menu, **Edit board.yml…**, or **Edit board.yml** in ⇧⌘P.

Or tell your agent, from any task: "run the tests when a task reaches review". It writes the hook in `board.yml`; like any hook, it asks you before it first runs.

## When does a hook run?

When a task lands in its column, whoever moved it (you, an agent, `oyez`, an editor, a pull), after the move is written: the card is in its new column at once, its dot breathing violet while its hooks run, its card saying which one and for how long (`merge into main 4s`).

- In order, hook by hook. The first that fails stops the rest.
- Once per repo of the task, in its copy (made first if it is not there yet), with `REPO` set; once in the task's folder when it has no repo. A hook can say otherwise (below).
- In zsh, macOS's own, whatever your shell: a board's hooks mean the same on every Mac. With your login shell's environment, so your `PATH`, and the task's (see [Environment](/docs/agents/environment)).
- Each stops at its first failed line, and fails (below).
- Each stopped, and failed, after 10 minutes: a hook is a command that finishes. A server belongs in a pane.
- Only the last 40 lines of its output are kept as text, for the checks and the agent; its pane shows all of it as it runs.

A task moved to another board runs no column's hooks: filing a task is not moving its work on.

## Where, and for which tasks, does a hook run?

Where it says, with three keys, each optional:

- `in:` a repo, or a list of them, by address as `repos.yml` writes it: only in those repos' copies. A task in none of them skips the hook.
- `once: true`: one time, in the task's folder (`TASK_DIR`), with no `REPO`, whatever repos the task has, none included. For what is about the task, not its code: a message, a question to the agent.
- `tags:` a list: only for tasks with one of those tags, in any case. It says whether the hook runs; `in:` or `once:` say where.

```yaml
done:
  - name: check
    in: github.com/acme/api # only in this repo's copy
    cmd: cargo test
  - name: build the site
    in: [github.com/acme/site]
    cmd: pnpm build
  - name: land on main # none of the keys: every repo
    cmd: git -C "$(git worktree list | head -1 | cut -d' ' -f1)" merge --ff-only "$TASK_BRANCH"
  - name: publish
    tags: [release] # only for tasks tagged release
    in: github.com/acme/api
    cmd: cargo publish
  - name: tell my phone # last: said only once it all passed
    once: true
    cmd: curl -fsS -d "$TASK_ID is done" "ntfy.sh/$NTFY_TOPIC"
```

For one move of a task:

| The hook says             | Task in api + site | Task in site only |
| ------------------------- | ------------------ | ----------------- |
| nothing                   | 2 times            | 1 time            |
| `in: github.com/acme/api` | 1 time             | skipped           |
| `once: true`              | 1 time             | 1 time            |

Write tags without `#`: in YAML, `tags: #release` is a comment. oyez says so rather than run the hook for every task.

A hook a task skips is not a failure. Its run's pane says it in its place, `▍ publish · skipped: not tagged release`, and an agent's answer to its move names it; nothing shows in the status bar.

Once is once per move, not once ever: a task that lands in the column again runs its hooks again. So put a hook that tells something last. The first failure stops the rest, so it is said only when everything before it passed.

The order stays hook by hook, each in all its places before the next: every repo's check runs before any repo lands. `in:` and `once:` together is one or the other; `oyez check` says it, and any `in:` naming a repo `repos.yml` does not list, with its line. An oyez from before these keys leaves a hook that uses one out, and says so: a board that uses them wants every Mac that shares it up to date.

## Where do I watch them run?

In a pane of the task, beside the agent, its tab named for the column (`done hooks`), opened without taking your keyboard. Each hook's heading (`▍ 2 of 3 · check`) and its command, then its output as it comes, in colour, then its end (`▍ ✓ check · 41s`). Its foot says where the task is going and what is left: `moving to done · 2 more: push, install`. A run that passed stays (`in done · all 3 passed · 2m 37s`) until you close it or the task moves again. Opening a task whose hooks run brings their pane to the front.

A hook has no input: one that asks for any fails rather than waits. `PAGER` and `GIT_PAGER` are `cat`.

## Can a hook be several lines?

Yes: a YAML literal block, `|`, run by the shell as one script, so its variables, `cd` and `exit` carry from line to line.

```yaml
done:
  - name: land on main
    cmd: |
      main="$(git worktree list | head -1 | cut -d' ' -f1)"
      git -C "$main" merge --ff-only -q "$TASK_BRANCH"
      git -C "$main" push
```

`>` (folded) is refused, never misread.

## What if a line fails?

The hook stops there and fails, one line or a block, as GitHub Actions runs `run: |`: the push above never runs if the merge is refused. A pipeline fails when any of its commands does. oyez says the line, in the checks, the hooks' pane, the notice and an agent's answer:

```text
land on main failed at line 2: git -C "$main" merge --ff-only -q "$TASK_BRANCH"
```

A hook of one line needs no number: `push failed: git push`.

To go on past a failure, say so where you want it: `git fetch || true`. A command you test (`if`, `while`, the left of `&&` or `||`) stops nothing. Keep `||` for what only you know: undoing (`|| git merge --abort`) and what to do next. A hook that ends itself with `exit 1` says why in its own output.

Hooks are zsh, whatever your login shell (fish too). One that needs another shell says so: `bash -c '…'`, or a script in the repo with its own first line (`./scripts/land.sh`).

## Will a hook run without asking me?

Not the first time. Before a hook runs, oyez asks: the move (`Moved to done`), the task, `hook 2 of 3 · from board.yml`, the hook's name and its whole command as code, and what a failure would do (`If it fails, the task goes back to review and the rest don't run.`). **Run** (⌘↵), **Cancel**, or **Don't ask again for this hook**.

Trust is per hook: its board, its column and the hook exactly, its command and where and for which tasks it runs (`in:`, `once:`, `tags:`, said after `from board.yml`), kept on this Mac. A hook whose command or keys change, or one a pull brings, asks again. Settings › Boards › Confirm before hooks run, off, lets them all run without asking.

Cancel leaves the task where it moved, the rest not run: `1 of 2 checks ran`. A confirmation for a move an agent made comes up without taking your keyboard, so an Enter meant for a terminal never answers it.

## What happens when one fails?

The task goes back to the column it came from, its card saying `hook failed` in coral there (hover it for which hook, where and when), and the rest do not run. A notice at the window's bottom right says it:

```text
Not moved to done: cargo test failed
back in review · nothing else ran
Try again ⌘↵   Move anyway   Show output
```

The hooks' pane becomes the failure's: `▍ × cargo test failed · exit 101 · 53s` in coral, what did not run, and three links at its foot:

- `send to <agent> ⌘L` types what failed, that the task went back, and the output into the agent's pane, once: the link then says `sent to Claude Code`. When that agent's pane has closed, it says whose, `Claude Code's pane is gone`, and the next agent you start in the space can get it.
- `copy` copies the hook's name, its command and its output as one block.
- `retry ⌘↵`, as the notice's **Try again**, moves it again and runs on from the hook that failed: those before it ran, so a push does not run twice.

**Move anyway** puts the task where it was moved, the rest not run. **Show output** brings the hooks' pane to the front, focused at its last line. Hooks that ran before the failure are not undone: a push that passed stays pushed. If the task was moved again meanwhile, that later move wins and nothing is put back. A task moved on, back and on again while its hooks still run is a move again: its hooks run again, and its agent is told where it ended.

A failed run, or one that quitting cut short, comes back with oyez, ready to retry from where it stopped. One that no longer matters, because its work landed anyway, is your agent's to clear when you ask (`clear_checks`).

## Can I have hooks for every board?

Yes, this Mac's defaults: `~/Library/Application Support/oyez/hooks.yml`, the same `hooks:` block as a board's, written by hand. A board that says nothing for a column uses them; `[]` under a column says none.

## Does an agent know what its move set off?

Yes. Moving a task with the MCP tool `update_task` or `oyez task move` answers with the new column's hooks, in order, and whether they run now or wait for you: `done's hooks run now, in order: bring main in, check, push; if one fails, the task goes back to review. How they end reaches your next turn.` How they end reaches the agent as its next turn starts. See [MCP server](/docs/agents/mcp).
