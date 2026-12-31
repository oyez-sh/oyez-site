---
title: Install
description: "oyez is a Mac app with its command, `oyez`, inside. Install it, open it, and point it at a folder: no account, no sign-in."
section: start
order: 2
---

## What do I need?

- A Mac.
- `git`, which oyez uses for your vault and your tasks' branches. It runs the `git` on your `PATH`, with your config and your SSH keys.
- zsh or bash as your shell, for oyez to see the commands that run in a pane, how long they take and how they end. Another shell works as a terminal, without that.
- The agents you use, installed as you have them now: Claude Code, Codex, pi or any other CLI agent. oyez brings none.

## How do I install it?

With Homebrew:

```sh
brew install --cask oyez-sh/tap/oyez
```

Or [download it](https://oyez.sh/download), open the disk image, and drag oyez to Applications. It is signed and notarized by Apple, built for Apple silicon and Intel Macs, and needs macOS 10.15 or later.

## Where is the `oyez` command?

Inside the app: `/Applications/oyez.app/Contents/MacOS/oyez`. Every pane oyez opens has it on its `PATH`, and so does every hook a board runs, so in oyez you type `oyez` and it is there.

Installed with Homebrew, it is on your `PATH` already. Installed from the disk image, link it into a folder on your `PATH` to use it in another terminal, here Homebrew's:

```sh
ln -s /Applications/oyez.app/Contents/MacOS/oyez /opt/homebrew/bin/oyez
```

`oyez` with no arguments prints its help. Its task and board commands work on the vault's files, so they work with the app closed. See [The command line](/docs/agents/cli).

## What happens the first time I open it?

oyez asks where your **vault** lives: the folder of boards your tasks go in, versioned with git.

- **Start fresh**: choose a folder (`~/oyez` unless you choose another), then **Set up with an agent** (⌘↵) or **Create empty**. oyez makes `boards/` with a first board, `tasks`, and runs `git init`. It only does this in a folder that is missing or empty, so it never takes over a code repo.
- **Or join a team**: paste the git remote of an existing vault, and Clone.

**Set up with an agent** makes your first task, `set-up-oyez`, and opens its space. Its shell runs `oyez welcome`: it asks your GitHub or GitLab username, connects the agents you tick, and starts the one you pick on the task, showing its prompt first. The agent reads the task's brief, asks how you work one question at a time, writes your boards' `board.yml`, `repos.yml` and `template.md`, and moves the task to review with a line per file it wrote. Press Esc at the welcome to start an agent yourself.

**Create empty** shows your board. Next: [Your first task](/docs/first-task).

## Does oyez send anything anywhere?

One thing: the version you run, once a day, when oyez checks for updates. No account, no tracking. The check carries no ID, so two checks can't be tied to one Mac, and we keep only its time and the version number, never your IP address. It tells us how many copies are in use each day and on which versions, so we know when an old version is gone and what a change can drop. Turn it off in Settings › General: **Check for updates automatically**. Your work leaves your Mac only through your own git remote. If oyez crashes, the report stays in its folder on your Mac. The next launch offers **Show report** and **Report it**, which opens a GitHub issue with the report in it, your home folder written `~`, sent only if you submit it there.

## How do I update oyez?

When a newer oyez is out, the status bar says `oyez 0.4 is out · update`; hover it for what each release since yours brings. Click **update**: with Homebrew on your Mac it runs `brew upgrade --cask oyez` (a copy you downloaded moves to Homebrew the first time); without it, oyez downloads the release, checks its checksum, Apple's signature and Gatekeeper, and puts it in place. Then `oyez 0.4 installed · restart` opens the new version, asking first while an agent works. Settings › General says how your copy updates, and has **check now**.
