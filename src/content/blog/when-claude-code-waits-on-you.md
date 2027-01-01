---
title: How to know when Claude Code is waiting on you
description: "Claude Code runs a command of yours when it needs you: its `Notification` and `Stop` hooks. Point them at a macOS banner and no agent waits unseen. A few lines of shell."
date: "2027-01-01"
kind: guide
---

## Why does an agent end up waiting?

Because the terminal it waits in is not the one you are looking at. You start Claude Code on a task, switch to another tab or another agent, and it stops to ask before running a command, or finishes its turn. Nothing moves until you answer, and nothing tells you it is waiting.

You have nine terminal tabs open. One of them has been asking for permission since lunch.

## Which hooks tell you?

Claude Code runs a command you name on its hook events, each handed a JSON description of what happened on its standard input. Two of them are the moments it needs you:

| Hook           | When it runs                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------- |
| `Notification` | Claude Code needs you: a permission to grant, or your next prompt after a while without one. |
| `Stop`         | It has finished its turn. Your move.                                                         |

Both go in `~/.claude/settings.json`, under `hooks`, for every project; or in a project's `.claude/settings.json`, for that one.

## How do I get a macOS banner?

`osascript` shows one with no app to install. Put the same line on both hooks:

```json
{
  "hooks": {
    "Notification": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Waiting on you\" with title \"Claude Code\"'"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Finished\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

Merge it with what your settings already hold, rather than replacing them. Start a new session so it reads them, then ask for something that needs a permission. The first banner may ask you to allow notifications from Script Editor, the app macOS shows them as: allow them in System Settings › Notifications.

## How do I know which one is waiting?

With three agents, "Claude Code is waiting" is a banner you still have to search after. The hook's input says where it ran (`cwd`), and a `Notification` says why (`message`). A small script puts both in the banner:

```sh
#!/bin/sh
# ~/.claude/notify.sh: a banner saying which project waits, and why
input=$(cat)
project=$(basename "$(printf '%s' "$input" | jq -r '.cwd')")
message=$(printf '%s' "$input" | jq -r '.message // "Finished its turn"')
osascript \
  -e 'on run argv' \
  -e 'display notification (item 1 of argv) with title (item 2 of argv)' \
  -e 'end run' \
  "$message" "Claude Code · $project"
```

It needs `jq` (`brew install jq`), and `chmod +x ~/.claude/notify.sh`. Then both hooks run the one script:

```json
{
  "hooks": {
    "Notification": [{ "hooks": [{ "type": "command", "command": "~/.claude/notify.sh" }] }],
    "Stop": [{ "hooks": [{ "type": "command", "command": "~/.claude/notify.sh" }] }]
  }
}
```

The message and title go to AppleScript as arguments, not spliced into its text, so a message with quotes in it still shows.

## Can it make a sound?

A banner is easy to miss while you read. `afplay` plays any sound macOS has, with nothing to install. Add it to the script, for the moments you want to hear:

```sh
afplay /System/Library/Sounds/Glass.aiff &
```

Keep sounds for waiting, not for finishing, or a busy afternoon becomes a lot of glass.

## What does a banner not tell you?

Where the agent is. The banner says the project; the tab it waits in is still yours to find, and with a few agents on one project, the project does not say which.

That is the part oyez does. oyez is a Mac terminal for running coding agents in parallel, and connecting Claude Code, in Settings › Agents, adds hooks like these for you, backed up first and taken out on Disconnect. Then every task has the agent dot, blue when its agent waits on you, on its card, its tab and the line at the bottom of the window:

```text
2 agents working · 1 waiting on you
```

⇧⌘U goes to the agent that has waited longest, its pane focused. Banners come only when something waits on you, and the Dock badge counts them. It works the same for Codex, pi and any CLI agent that can run a command.

It is open source, under MIT. If one agent at a time is how you work, the script above is all you need. How oyez connects agents: [Connecting agents](/docs/agents/connecting).
