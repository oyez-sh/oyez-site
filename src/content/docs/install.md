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

- **Start fresh**: choose a folder (`~/oyez` unless you choose another). oyez makes `boards/` with a first board, `tasks`, and runs `git init`. It only does this in a folder that is missing or empty, so it never takes over a code repo.
  - **Set up with an agent** (⌘↵): the vault's first task is fitting oyez to how you work, and your agent does it. See [Set up with an agent](/docs/set-up).
  - **Create empty**: the vault alone, and your board.
- **Or join a team**: paste the git remote of an existing vault, and Clone.

Next: [Set up with an agent](/docs/set-up), or [Your first task](/docs/first-task).

## Does oyez send anything anywhere?

One thing: the version you run, once a day, when oyez checks for updates. No account, no tracking. The check carries no ID, so two checks can't be tied to one Mac, and we keep only its time and the version number, never your IP address. It tells us how many copies are in use each day and on which versions, so we know when an old version is gone and what a change can drop. Turn it off in Settings › General: **Check for updates automatically**. Your work leaves your Mac only through your own git remote. If oyez crashes, the report stays in its folder on your Mac. The next launch offers **Show report** and **Report it**, which opens a GitHub issue with the report in it, your home folder written `~`, sent only if you submit it there.

## How do I update oyez?

When a newer oyez is out, the status bar says `oyez 0.8 is out · update`, 5 seconds after launch, then within the hour of a release; hover it for what each release since yours brings. The line stays until you run that version or a newer one: no later check, restart or answer takes it away, and it shows offline too, from the last release oyez verified.

Click **update**: with Homebrew on your Mac it runs `brew upgrade --cask oyez` (a copy you downloaded moves to Homebrew the first time); without it, oyez downloads the release, checks its checksum, Apple's signature and Gatekeeper, and puts it in place. Then `oyez 0.8 installed · restart` opens the new version, asking first while an agent works. Settings › General says how your copy updates, and has **check now**.

- An update that fails is a notice beside the line, which stays, so **update** is there to try again.
- One Homebrew refuses says why, in Homebrew's words: `Homebrew could not update oyez: your Command Line Tools are below the minimum supported version.`
- What is on disk decides: once the new version is in place, it is `installed · restart`, whatever Homebrew printed after.

## How do I know what changed?

The first launch of a new version says `new in 0.7 ↗` at the status bar's right: a click opens the release's notes on oyez.sh, the pointer on it lists each release since the one you ran before, and `×` lets it go. It lasts that launch. Each release's notes are in these docs, under Releases, and [the roadmap](/roadmap) lists them all.
