---
title: Git worktrees for coding agents, in practice
description: "Give each coding agent its own git worktree: a second checkout of the same repo, on its own branch. It takes a second; the rest is dependencies, `.env`, ports, cleanup."
date: "2027-01-01"
kind: guide
---

## Why does each agent need its own copy of the code?

Two agents in one checkout share one set of files. One runs the tests while the other is halfway through a file they both touch. One switches branch, and the other's files change under it. Stashing does not fix it: there is still one folder, and two writers.

A second clone works, and costs a second download and a second history to keep in sync. A worktree costs neither.

## What is a git worktree?

A second working folder attached to the same repository. It shares your clone's history and objects, so it is made in a second and fetches nothing. Each worktree has its own branch checked out, and a branch can be out in only one worktree at a time: try a second and git refuses, saying which folder has it.

```sh
# from your clone, ~/code/app
git worktree add ../app-fix-auth -b task/fix-auth
cd ../app-fix-auth
claude
```

`git worktree list` shows every worktree of the repo and the branch each has out. Commits made in any of them are in the one repository, so the branch is there to push, merge or review from your clone as soon as the agent commits.

## What does a new worktree not have?

Only what git tracks is there. Everything your `.gitignore` names stays behind in your clone, and that is usually what the project needs to run.

| Missing                | Why                       | What to do                                                                                                                 |
| ---------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `node_modules/`        | ignored, never committed  | Install again. pnpm links files from one store on disk, so it downloads nothing it already has; npm copies them all again. |
| `.env`, `.env.local`   | ignored, it holds secrets | Link it to your clone's, so there is one to keep current.                                                                  |
| `target/`, `.next/`    | build output              | Build again. The first build in a new worktree is a cold one.                                                              |
| submodules             | not checked out by `add`  | `git submodule update --init` in the new worktree.                                                                         |
| your editor's settings | ignored, yours            | Copy them if you miss them.                                                                                                |

A short script makes it the same every time:

```sh
#!/bin/sh
# new-task.sh fix-auth: a worktree for one agent, ready to run
set -e
repo="$PWD"
dir="$repo-$1"
git worktree add "$dir" -b "task/$1"
ln -sf "$repo/.env" "$dir/.env"
cd "$dir" && pnpm install --frozen-lockfile
```

A link, not a copy: change a key in your clone's `.env` and every worktree has it.

## What breaks when two worktrees run at once?

Anything that wants the same thing on the machine. Two dev servers both reach for port 3000, and the second fails or takes another port without saying so. Give each worktree its own, in its `.env.local` or on the command line:

```sh
PORT=3001 pnpm dev
```

The same goes for a local database both point at. Two agents running migrations against one database is the one-checkout problem again, one level down. A database per worktree, or a schema per branch, keeps them apart.

## How do I clean up once the branch is merged?

Remove the worktree, then its branch. `git worktree remove` refuses while the folder holds changes not committed, which is the check you want.

```sh
git worktree remove ../app-fix-auth
git branch -d task/fix-auth
# a folder you deleted by hand: forget it
git worktree prune
```

If your team squashes pull requests, the branch's commits never reach main as they are, so `git branch -d` refuses: git cannot tell the work landed. Check the pull request was merged, then `git branch -D`.

Worktrees are quick to make and easy to forget. Each keeps its own `node_modules` and build folders, so a few weeks of merged tasks can hold tens of gigabytes. `git worktree list` is where to look.

## What about a task that spans several repos?

One worktree per repo, all on the same branch, side by side in one folder for the task. Start the agent in that folder and it sees both.

```text
~/tasks/fix-auth/
  api/    worktree of ~/code/api, on task/fix-auth
  web/    worktree of ~/code/web, on task/fix-auth
```

The same branch name in each makes the pull requests easy to find, and to merge together.

## Or let oyez do the juggling

All of the above, for every task, is what oyez does when you open one. oyez is a Mac terminal for running coding agents in parallel: each task gets a worktree of each repo it touches, on `task/<id>`, set up as your `repos.yml` says before your shell starts.

```yaml
github.com/acme/web:
  setup:
    - ln -sf "$MAIN_CHECKOUT/.env" .env
    - pnpm install
```

Once a task's work is on the default branch, merged, rebased or squashed, its copy is removed, unless anything in it is not committed. The status bar says what that freed.

It is open source, under MIT. If you would rather keep the script, the script works. How oyez makes a task's copies: [Repos and worktrees](/docs/concepts/repos-and-worktrees).
