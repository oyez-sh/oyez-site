# oyez: the landing page's copy

What the page says, section by section, and the calls it waits on before it ships. Only that.

What oyez is, who it is for and not, the positioning statement, the pillars, the voice and its
words, the brand and the story's four feelings live in one place, read first: `positioning.md` at
the root of the oyez repo (`github.com/xd4v/oyez`, on `main`; on this Mac,
`~/oyez/positioning.md`). It cites `decisions.md`'s sections as `§` alone, as this file does.
This file follows it: a line it retires (its §11) comes off the page, and nothing here outruns it.
Items marked **confirm** need David's call before the page ships.

**The product is oyez** (David, 11 December 2026), and the page says it at full volume
(`positioning.md` §8, Volume; `landing-page/site-goes-loud`): the same claims in the same order, in
the brand's type. It was built from the design system's extract (`brand/oyez`) before the studio's
(`brand/studio-brief.md`, Part B), so the studio's changes land as a token pass.

Sections 1 to 6 moved there on 11 December 2026; the numbers below are kept so the references to
§7 to §9 in the page's code still hold.

---

## 7. The page, top to bottom

The page is the loudest surface the brand has: a loud brand around a quiet tool (`positioning.md`
§8). Night ground, bone type; each section opened by a bone rule, no label over its title (David,
11 December 2026); every headline, one size for every section, in Oyez Display (the brand's own face), in capitals, ending with a full stop; every
other word in JetBrains Mono. The box in the nav and the wordmark across the foot. Beside each
headline and its words, or under them when it needs the width, the product as it is, silent: drawn in HTML at its own size and scaled to fit, its own
mono, hairlines and dots, live where it moves. The page itself cuts, it does not animate. **And it
obeys the app's colour rules:** lime only where an agent is working (the breathing dots in the
hero), blue only where you can act (the download button, the page's only solid blue; inside a
drawing of the app, where the app draws it), coral only for failure. The page itself teaches the
language of the dot before anyone installs.

**The arc: anxiety, relief, confidence.** The page is one story, told in three feelings, then
the close. Anxiety: nine tabs, an agent stuck since lunch (the problem). Relief: one dot tells you
where you are needed (the problem's answer, the space). Confidence: you are sure of the work
before the PR exists (the checks). Pride, a week of finished work laid out by day, is cut from the
page with what you shipped (12); the close is the release. Every section belongs to one of the
feelings; a section that belongs to none is cut.

**Shorter** (`oyez-site/a-shorter-clearer-landing-page`, 28 December 2026: "shorter and clear,
with a clear value prop"): six sections, about half the page's length. The hero says what oyez is
and what it does for you in two sentences; the story is three sections; the facts are one band;
what the docs say better (the space's notes, the FAQ) is left to them.

**The order:** 1 (the hero), 2 (the problem and its answer, one section), 4 (the space), 5 (the
checks); then one band of four quarters: 7 (your agents), 6 (plain files), 9 (what it doesn't do,
speed in a line of it) and 10 (the price); then the close (13). 3, 8, 11 and 12 are off the page.
The numbers below keep the sections' old places.

### 1. Hero

- **Headline:** **Never leave an agent waiting.**
- **Sub:** oyez is a native Mac workspace for running coding agents side by side. Every task gets
  its own terminals and branch, and **one dot tells you which agent is waiting on you.** (the last
  clause in the primary tone)
- **Button (the one solid blue):** Download for Mac, in the nav, beside a text link (How it works)
  and across from the box, as the brand draws a hero. Beside the sub, `brew install --cask oyez-sh/tap/oyez`
  with a copy button; under it, quiet: `MACOS · FREE FOR INDIVIDUALS`, then Claude Code, Codex, pi
  and any CLI agent. The button gets the latest release's DMG and the cask is in oyez's own tap
  (L0 call 2, made: David, 13 December 2026); **confirm** the price line (L0 call 3).
- **Visual** (David, 12 December 2026): the loop, thirty seconds of the app recorded as it runs
  (`docs/video/script.md`): five agents at work; one asks before a migration, ⇧⌘U, `yes`, it
  carries on; another fixes its test, writes its summary and moves its own task to review; it is
  opened, then moved to done while its checks run. The shortcuts are captioned under the window.
  No laptop frame, no gradient. The board drawn live it replaced (`HeroBoard`: three agents
  breathe lime, one turns blue, ⇧⌘U, a task slides into review on its own) stays for reuse.

**Proposed** (28 December 2026, drawn on the page as drafts; the oyez repo's `positioning.md`
changed first, `oyez/positioning-the-juggling`: running agents in parallel leaves the juggling to
you, a copy of the code for each agent, a terminal for each task, noticing which one waits):

- **Headline:** **Your agents work in parallel. The juggling is still yours.** (David, 28
  December 2026), two sentences, at the act's size (display-l), so the loop still starts in the
  first screen. Read with the sub's first sentence, which says what oyez is. "Never leave an agent
  waiting." stays the mantra, in the app (`--help`, About), not on the page.
- **Sub:** oyez is a Mac terminal for running coding agents in parallel. Every task gets its own
  copy of each repo it touches, set up and ready, and **a status light on every task tells you
  which agent is waiting on you.** (David, 28 December 2026: "a dot isn't clear": a status light,
  never a dot, in what a person reads.)
- Drawn before it and dropped: "Tasks. Not tabs." (the solution, which the loop shows), "Five
  agents. Nine tabs. One needs you." (too long), "Which tab was it?" (the tabs alone, without the
  copies; back as the problem's title), "Your agents work in parallel. Your terminal can’t."
  (sharper, but it names the tool, not the pain).

Headline alternatives, in order of preference: "Run five agents. Miss none." / "See every agent.
Answer the one that needs you."

### 2. The problem

Anxiety, then the turn to relief, in one section (David, 11 December 2026: "working in a
typical terminal with tabs is a pain; we built a board with lights"; it absorbed the dot's own
section). Plain words at the top of the page; keys and how it works come further down.

- **Heading:** Which tab was it?
- **Body** (David, 12 December 2026, cheekier; 28 December 2026, the juggling building up, as a
  draft): The second agent needs its own copy of the code: a worktree, its dependencies, its
  `.env` again. The third makes nine tabs, four of them called zsh. And the one that needs you has
  been begging for permission since lunch. `:this-is-fine:` (the Slack reaction, in the
  paragraph's grey). The statement, "Terminals have no idea what they are for.", is cut: the hero
  calls oyez a Mac terminal. Then the answer: In oyez every task is a
  card, and every agent on it has a light: lime while it works, blue when it needs you. **You see
  where you are needed at a glance.**
- **Visual:** the answer only, beside the words: three agents on a board, each with its light (one
  working, lime; one waiting on you, blue; one finished, in review; its blue card says
  `done · 12m`, a finished turn not yet seen, §7), the status bar under it. No caption (David,
  28 December 2026).
- **Cut** (28 December 2026): the terminal with nine tabs, the page's only "before" image (the
  words say it), and the answer's own heading, "Every agent. One glance." (`positioning.md` §9
  still titles the act with it).

### 3. The dot (Pillar 1)

Merged into 2 (David, 11 December 2026): a section of the dot's five states read as a brief, not
a page. Its point, where you are needed at a glance, is the problem's answer.

### 4. The space (Pillar 2)

- **Heading:** Every task gets its own space. (David, 28 December 2026; it was "its own desk")
- **Body** (28 December 2026, a draft: the other half of the juggling): Open a task and its space
  opens: its terminals, its markdown file, and its own copy of each repo it touches, on its own
  branch, set up before your shell starts. Git worktrees, if you know them, made and cleaned up for
  you. **Five features on one codebase at once, and nothing to juggle.** (It was: its terminals,
  its own branch, its markdown file; type `claude`, `codex` or `pi` as you always do; quit,
  reboot, come back Monday.)
- **Visual:** a task's space, drawn as the app is since its pane handles (`decisions.md` §6, the
  oyez repo's `mockups/oyez-pane-names`): at the left, `tamo claude` thinking, its tests run in a
  pane of their own (`oyez run`, `fabu, beside this one`), and `zofi pi` under it, `needs you`
  with a question; at the right, the task file, then `fabu cargo` running `cargo test · 16s`; the
  status bar under them (`1 agent working · 1 waiting on you`). No source file (David, 28
  December 2026: "I don't write code, I write prompts").
- **Cut** (28 December 2026): the four notes under it (long commands get their own pane, every
  task gets its own branch, nothing is lost, ⌘-click everything). The docs say them.

### 5. The checks (Pillar 3)

- **Heading:** Push without the flinch.
- **Body:** Your agent moves its task to review on its own and writes what it did in the task
  file. When it is right, move it on: **the task moves at once, and your board's checks run after
  it**: tests, push, the pull request. One that fails takes the task back, and shows you why.

  The diff and `⌘L` paragraph is cut (28 December 2026): the checks are the point, and the diff is
  not yet where David reviews (§9 here, item 8).

- **Visual:** the checks lead (Pillar 3's **confirm**), drawn: `on move to done · from board.yml`,
  `cargo test` failed (`6.2s`), `git push` and `gh pr create` not run, the test's output, then
  `Not moved to done: step failed · back in review · send to Claude Code ⌘L`;
  under it, one round later, `✓ cargo test · 41 passed  ✓ git push  ✓ gh pr create`.
  `oyez-review` (the diff) takes the lead once it is where David reviews.
- **Under it:** Your agent says it's done. Your tests get a vote.

### 6. Plain files (Foundation A)

A quarter of the facts' band since 28 December 2026, beside your agents.

- **Heading:** Your board is a folder.
- **Body:** Every task is a markdown file in your git repository. Moving one rewrites a line, and oyez
  commits it. Read your tasks on GitHub, edit them in vim. There is no database to lock you in.
- **Visual:** the one-line `git diff`, in the app's type: `boards/payments/stripe-retries.md`,
  `-status: review` `+status: done`, committed by oyez, 17:52. The task file and the `board.yml`
  beside it are cut.

### 7. Your agents (Foundation B)

- **Heading:** Bring your own agent.
- **Body:** Claude Code, Codex and pi connect in one click. Any other reports with one line.
  Switch tomorrow; the board does not care. Above it, the names as one piece of word art:
  `CLAUDE CODE/CODEX/PI/ANY CLI AGENT`.
- **Visual:** the agent names in display capitals, no logos (**confirm** logo use, L0 call 6).
  The `oyez status working | waiting | done` lines and what each lights are cut (28 December
  2026): the docs show them.

### 8. Speed (Foundation C)

Not a quarter of its own since 28 December 2026: a line of what it doesn't do (9), without numbers
(David, 26 December 2026: "take the benchmark off the site; just say it's fast"). The hero says
native.

### 9. What oyez is not

- **Heading:** What it doesn't do.
- **Body**, a plain list, each line then, quieter, why:
  - It doesn't run agents in the cloud. They run on your Mac, where you can see them.
  - It doesn't start or prompt your agents. You do.
  - It has no AI of its own. No model, no tokens, no bill from us.
  - It doesn't need an account. Open it and point it at a folder.
  - It isn't a website in a trench coat. Rust, drawn on the GPU with GPUI, the framework behind
    Zed.
- **Cut** (28 December 2026): It doesn't impose a process. No plugins, no git panel, no browser.

### 10. Pricing

- **Heading:** Free for individuals.
- **Beside it**, a line each (David, 11 December 2026: the price said once): Every feature in the
  app. Sync through your own git remote. Any number of boards and agents. No account, no credit
  card. We don't want your email either. Nothing about teams (nothing is said until there is something to say; a paid plan may
  come with a feature that needs one). **confirm** the exact words (L0 call 3).

### 11. FAQ

Off the page since 28 December 2026: each answer is said in a section above it, and the docs'
FAQ (`/docs/help/faq`) has the rest; the foot's FAQ link goes there. What it said, for the docs:

- **Heading:** Questions? Answers.

Short answers, the questions people will actually ask (David, 11 December 2026: the config and
cloud-agent questions are cut; how Connect handles an agent's config belongs to docs, later):

- **How is this different from tmux or a terminal with tabs?** A tab doesn't know what it's for.
  In oyez every terminal belongs to a task, and every task knows whether its agent needs you.
- **Which agents work?** You bring your own agent. Any CLI agent with hooks works; Claude Code,
  Codex and pi connect in one click.
- **Do I have to change how my team reviews?** No. Pull requests stay where your team reads
  them; a column's hook opens them. oyez is where you are sure of the work before the PR
  exists.
- **Where is my data?** In markdown files on your disk, synced through your own git remote. No
  tracking, no telemetry: oyez sends nothing anywhere else.
- **Linux? Windows?** Mac first. Linux later.
- **Is it open source?** Not on the page until L0 call 4 answers it.

How to say the name is not a question (David: "we're too cool"): the foot's address says
it, `oyez.sh – Oh, Yeah.`

### 12. What you shipped (pride)

Off the page since 28 December 2026, for a shorter page: the close is the release. What it said:

- **Heading:** Look at what you shipped.
- **Body:** Every task you finished, a day at a time: when it landed, what it changed, who did
  it. **Not a report for anyone else. Yours.**
- **Visual:** the done timeline (`oyez-done-timeline`), a real week of it: `today · sun 6 dec`,
  the quiet dots down the day's rail, `+210 −34`, the avatars. Nothing on it moves or glows: the
  title is loud, and the work, finished, stays quiet under it.
- Not a pillar: it is not part of the loop, it is what the loop gives you. It sits last, just
  before the close, as the story's last feeling.

### 13. Close

**Proposed** (David, 28 December 2026, a draft on the page): the mantra as the close, **Never
leave an agent waiting.**, so the line oyez signs with is on the page, where people first meet
it. Kept, "Your agents work. You decide." leaves the page (still the banner's second line), and
the oyez repo's `positioning.md` §7 names the mantra the close too.

- **Line:** Your agents work. You decide. (David, 11 December 2026; "You sign off" was the
  first brief's Sign off button), in night on a bone band across the whole width, the page's one
  bright moment (David, 12 December 2026).
- **Button:** Download for Mac, large, and the install command beside it (the page's only other
  blue).
- **Footer:** the wordmark, `OYEZ.`, across the whole width; under a bone rule, the page's
  sections; GitHub, Changelog, @oyez (pending L0 calls 1 and 4, L9); oyez.sh,
  Made in Saint-Ouen, bisous. © 2026. No tagline. The address reads `oyez.sh – Oh, Yeah.`

---

## 8. Around the page

- **Title tag:** oyez, a Mac terminal for running coding agents in parallel (`positioning.md` §3,
  in one line, since 28 December 2026)
- **Meta description:** Run Claude Code, Codex and pi in parallel. Every task gets its own copy
  of your code, set up and ready, and a status light on every task tells you which agent is
  waiting on you.
- **What's coming** (`/roadmap`, David, 15 December 2026): "What’s coming." with an asterisk,
  "What we'll build next. No dates and no order.", then the fine print, ad-style: "\*Subject to
  change without notice. Features may ship smaller, later or better than described. Agents sold
  separately." (true: oyez brings no agent). The list is `src/roadmap.ts`, each line what you will
  feel, checked against the oyez board; linked from the header, the foot and each release's notes.
  What shipped is listed first, newest release first (David, 28 December 2026). A line
  that shipped stays, its words saying what it does now, with a quiet "Done in 0.3.0 →" to that
  release's notes (David, 28 December 2026: "something subtle but that shows we're shipping").
- **Favicon:** the bone `O.`, the app icon drawn for 16 px (`brand/oyez`, B2-Applied).
- **Show HN title:** Show HN: oyez, a native Mac workspace for running coding agents in parallel
- **The short post** (launch, social): "I kept losing agents in terminal tabs. One would sit for
  twenty minutes waiting for a permission I never saw. So I built oyez: every task gets its own
  space, and one dot tells you, everywhere, which agent needs you. Native, Rust, plain markdown
  files in git. Free for individuals."
- **The 30-second video:** the hero's loop (1), as `docs/video/script.md` says it: the app recorded as
  it runs, five agents on a made-up project, the shortcuts captioned under the window. No
  voice-over, no music bed; the app's own sounds, which is to say none. The diff and ⌘L wait for
  item 8 of §9 here.

---

## 9. Before it ships: confirm

1. ~~The name and the domain~~ **Answered (David, 11 December 2026): the name is oyez**, written
   `oyez` as a word and OYEZ at full volume (the oyez repo's `positioning.md` §7 rule 9 and §8).
   The domain is `oyez.sh`, **bought** by David at OVH on 12 December 2026; the site is served
   from it, and `www.oyez.sh` and `oyez.baussart.me` redirect to it (308). The trademark search
   (classes 9 and 42) is a lawyer's, before the launch. Atelier was dropped for its namesakes in
   the category (`atelier.so`, `atelier.dev`, `bipa-app/atelier`) and its taken domains. The page
   says oyez (`landing-page/site-goes-loud`) and lives at `oyez.sh`; the cask waits on item 3.
2. Price words: "free for individuals" as a promise or a direction.
3. ~~Download path~~: made (David, 13 December 2026). The signed DMG of the latest GitHub Release
   (`releases/latest/download/oyez.dmg`), and `brew install --cask oyez-sh/tap/oyez` until
   Homebrew's main list takes the cask. The page links to it through `oyez.sh/download`, a
   redirect Vercel counts (David, 16 December 2026).
4. Each performance number, measured on the release build on a stated Mac.
5. Whether to name competitors anywhere, and each claim about them checked.
6. Agent logos (trademark use) or names in type only. Recommendation: type only.
7. Open source or not, for the FAQ.
8. The in-app diff in real use (Pillar 3): once it is where David reviews before a PR, it leads
   Pillar 3's section and the video; until then, the checks do.
