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

**The arc: anxiety, relief, confidence, pride.** The page is one story, told in four feelings,
then the close. Anxiety: the juggling, an agent stuck since lunch (the problem). Relief: the agent
dot tells you where you are needed, and every task has its own copy of the code (the problem's
answer, the space). Confidence: a few more tricks, the hooks on every column first. Pride: a week
of finished work, laid out by day (what you shipped, 12: cut for a shorter page, then back, David,
28 December 2026), just before the mantra. Every section belongs to one of the feelings; a
section that belongs to none is cut.

**Shorter** (`oyez-site/a-shorter-clearer-landing-page`, 28 December 2026: "shorter and clear,
with a clear value prop"): six sections, about half the page's length. The hero says the
juggling, what oyez is and how it does the juggling; the story is two sections (the problem and
its answer, the space); the rest of oyez is one grid, each cell opening its docs page; what the
docs say better (the space's notes, the FAQ) is left to them.

**The order:** 1 (the hero), 2 (the problem and its answer, one section), 4 (the space); then 6
(change oyez by asking your agent, a section again since 1 January 2027); then
**a few more tricks**, a grid of eight cells (5, 14, 15, 16, 7, 17, 6, 8; six until 1 January 2027); then what it doesn't do (9) and
the price (10), side by side; then what you shipped (12); then the close (13), the mantra. 3 and
11 are off the page. The
numbers below keep the sections' old places.

**A few more tricks** (David, 28 December 2026: "oyez is also: hooks, diffs, cmd clicks, fast,
and it'd open to other pages with more info"): the heading **A few more tricks.** (David,
28 December 2026; it was "What else it does.", flat; the name is never in display capitals, so
not "oyez is also"), then two columns of cells, a hairline
over each row, each a title in display capitals, one line, and its docs page:

| Cell                                                                                                                                                                                                                                                                                                                                                                 | Docs page           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| **Hooks on every column.** Land a task in a column and its hooks run, one line of YAML each: your tests, a push, the pull request, a deploy, a ping to your chat. Each runs in a pane of the task, where you watch. One that fails takes the task back. (5; David, 28 December 2026: "not really checks, it's any script"; where they run, Pillar 3, 1 January 2027) | Hooks →             |
| **A diff of each round.** Only what changed since you last looked. Select lines, press ⌘L, and your note goes to the agent. (14)                                                                                                                                                                                                                                     | Review →            |
| **⌘-click everything.** A path, a URL, a task's id, a pane's name: whatever a terminal prints takes you there. (15)                                                                                                                                                                                                                                                  | Spaces and panes →  |
| **Find what scrolled by.** ⇧⌘F finds what any task's terminals printed, even lines an agent has since drawn over, closed spaces included. (16; Pillar 2, David, 1 January 2027)                                                                                                                                                                                      | Spaces and panes →  |
| **Bring your own agent.** Claude Code, Codex and pi connect in one click; any other CLI agent with one line. Switch tomorrow; the board does not care. (7)                                                                                                                                                                                                           | Connecting agents → |
| **Your board, seen your way.** Tag tasks, then save views of a board, mine or #web, in one file, the same for everyone who opens it. (17; David, 1 January 2027; the oyez repo's `positioning.md` Foundation A, tags and `views.yml`, `oyez-app/positioning-views-tags-states`)                                                                                      | Boards →            |
| **Your board is a folder.** Every task is a markdown file in your git repository. Read it on GitHub, edit it in vim. No database to lock you in. (6)                                                                                                                                                                                                                 | Boards →            |
| **Native, and fast.** Rust, drawn on the GPU with GPUI, the framework behind Zed. Not a website in a trench coat. (8)                                                                                                                                                                                                                                                | none yet            |

### 1. Hero

- **Headline** (David, 28 December 2026; the oyez repo's `positioning.md` §1 and §7,
  `oyez/positioning-the-juggling`): **Your agents work in parallel. The juggling is still
  yours.** Two sentences, each balanced on its own lines, at the act's size (display-l), so the
  loop still starts in the first screen. Read with the sub's first sentence, which says what oyez
  is. "Never leave an agent waiting." is the mantra, the close's line (13).
- **Sub:** oyez is a Mac terminal for running coding agents in parallel. Every task gets its own
  copy of each repo it touches, set up and ready, and **an agent dot on every task tells you which
  one is waiting on you.** (the last clause in the primary tone; the agent dot, David, 28 December
  2026: more concise than the "status light" it was for a day, and it echoes the dot of `OYEZ.`)
- **Button (the one solid blue):** Download for Mac, in the nav, beside a text link (How it works)
  and across from the box, as the brand draws a hero. Beside the sub, `brew install --cask oyez-sh/tap/oyez`
  with a copy button; under it, quiet: `MACOS · FREE FOR INDIVIDUALS`, then Claude Code, Codex, pi
  and any CLI agent. The button gets the latest release's DMG and the cask is in oyez's own tap
  (L0 call 2, made: David, 13 December 2026); **confirm** the price line (L0 call 3).
- **Visual** (David, 12 December 2026): the loop, thirty seconds of the app recorded as it runs
  (`docs/video/script.md`): five agents at work; one asks before a migration, ⇧⌘U, `yes`, it
  carries on; another fixes its test, writes its summary and moves its own task to review, where
  its checks run on its card; it is opened, then moved to done while its hooks push it and open its
  PR, and a third agent asks for a permission. The board is 0.7's: cards, each column's pie
  (`loop-catches-up`, 2 January 2027). The shortcuts are captioned under the window.
  No laptop frame, no gradient. The board drawn live it replaced (`HeroBoard`: three agents
  breathe lime, one turns blue, ⇧⌘U, a task slides into review on its own) stays for reuse,
  redrawn with 0.7.0's cards and pies.
- **The releases** (David, 1 January 2027, `oyez-site/latest-release-indicator`): under the loop,
  the window's whole width, every release going slowly left, newest first, each its version, day and
  headline, opening its notes. The newest says what the app's status bar says of it,
  `oyez 0.7 is out ↗ · 1 Jan`, where it rests for a reader who turned motion off. Read from the
  release notes as the page is built, never typed: it says oyez is alive, and ships often.

Drawn before it and dropped (28 December 2026): "Tasks. Not tabs." (the solution, which the
loop shows), "Five agents. Nine tabs. One needs you." (too long), "Which tab was it?" (the tabs
alone, without the copies; the problem's title), "Your agents work in parallel. Your terminal
can’t." (sharper, but it names the tool, not the pain).

Older headline alternatives: "Run five agents. Miss none." / "See every agent.
Answer the one that needs you."

### 2. The problem

Anxiety, then the turn to relief, in one section (David, 11 December 2026: "working in a
typical terminal with tabs is a pain; we built a board with lights"; it absorbed the dot's own
section). Plain words at the top of the page; keys and how it works come further down.

- **Heading:** Which tab was it?
- **Body** (David, 12 December 2026, cheekier; 28 December 2026, the juggling in numbers, the
  copies one clause, as the picture answers the tabs and the waiting): Three agents,
  three copies of the code, nine tabs, four of them called zsh. The one that needs you has been
  begging for permission since lunch. `:this-is-fine:` (the Slack reaction, in the
  paragraph's grey). The statement, "Terminals have no idea what they are for.", is cut: the hero
  calls oyez a Mac terminal. Then the answer: In oyez every task is a
  card, and every agent on it has a dot: lime while it works, blue when it needs you. **You see
  where you are needed at a glance.**
- **Visual:** the answer only, beside the words: three agents on a board, drawn as the app draws
  it since 0.7.0 (`decisions.md` §6 "A card", §4 column states): each column's pie before its
  name; a card with two agents, a dot each, the one asking permission first, blue, its card saying
  `needs permission 12m` in blue; a card whose agent runs its tests, lime, `testing 16s`; a task
  in review with no agent left, `+126 −1 · ✓ 2 checks`, and two not started, each taking its
  column's pie as its dot; the status bar under it, `2 agents working · 1 waiting on you`. No
  caption (David, 28 December 2026). It was three rows, one meta line each (`rename · done · 12m`),
  until 0.7.0's cards.
- **Cut** (28 December 2026): the terminal with nine tabs, the page's only "before" image (the
  words say it), and the answer's own heading, "Every agent. One glance." (`positioning.md` §9
  still titles the act with it).

### 3. The dot (Pillar 1)

Merged into 2 (David, 11 December 2026): a section of the dot's five states read as a brief, not
a page. Its point, where you are needed at a glance, is the problem's answer.

### 4. The space (Pillar 2)

- **Heading:** Every task gets its own space. (David, 28 December 2026; it was "its own desk")
- **Body** (David, 28 December 2026: the other half of the juggling): Open a task and its space
  opens: its terminals, its markdown file, and its own copy of each repo it touches, on its own
  branch, set up before your shell starts. Git worktrees, if you know them, made and cleaned up for
  you. **Five features on one codebase at once, and nothing to juggle.** (It was: its terminals,
  its own branch, its markdown file; type `claude`, `codex` or `pi` as you always do; quit,
  reboot, come back Monday.)
- **Visual:** a task's space, drawn as the app is since its pane handles (`decisions.md` §6, the
  oyez repo's `mockups/oyez-pane-names`), its title bar saying the task's column,
  `app / Drag tasks between columns · ongoing` (since 0.5.0): at the left, `tamo claude` thinking, its tests run in a
  pane of their own (`oyez run`, `fabu, beside this one`), and `zofi pi` under it, `needs you`
  with a question; at the right, the task file, then `fabu cargo` running `cargo test · 16s`; the
  status bar under them (`1 agent working · 1 waiting on you`). No source file (David, 28
  December 2026: "I don't write code, I write prompts").
- **Cut** (28 December 2026): the four notes under it (long commands get their own pane, every
  task gets its own branch, nothing is lost, ⌘-click everything). The docs say them.

### 5. The checks (Pillar 3)

A cell of a few more tricks since 28 December 2026 (David: it was the one section a newcomer
could not tie to the headline). What the section said, for when it comes back:

- **Heading:** Push without the flinch.
- **Body:** Your agent moves its task to review on its own and writes what it did in the task
  file. When it is right, move it on: **the task moves at once, and your board's checks run after
  it**: tests, push, the pull request. One that fails takes the task back, and shows you why.
- **Visual:** the checks, drawn: `on move to done · from board.yml`, `cargo test` failed
  (`6.2s`), `git push` and `gh pr create` not run, the test's output, then
  `Not moved to done: step failed · back in review · send to Claude Code ⌘L`; under it, one round
  later, `✓ cargo test · 41 passed  ✓ git push  ✓ gh pr create`.
- **Under it:** Your agent says it's done. Your tests get a vote.

### 6. Plain files (Foundation A)

A section again since 1 January 2027 (the oyez repo's `positioning.md` Foundation A, "Change oyez
by asking your agent", David; `oyez-web/site-change-by-asking`), after the space and before a few
more tricks: confidence, oyez keeping up with you.

- **Heading:** Change it by asking your agent. Positioning's line without the name (David, 2
  January 2027: `CHANGE oyez BY ASKING YOUR AGENT.` "feels broken"; in capitals the name would be
  OYEZ without its full stop, voice rule 9). The paragraph under it says what it is.
- **Body**, the three paragraphs as positioning says them: Your boards, their columns, the hooks
  that run your tests or open a pull request when a task moves on, how each task's copy of the
  code gets ready: it's all a few plain files in your vault. / You never have to open them. Tell
  your agent what you want, from any task: "add a column for blocked tasks", "run the tests when
  a task reaches review", "show me only my tasks". It edits the files, and oyez changes
  on the spot. / That's how you get started: on day one, an agent sets oyez up for you. It's also
  how oyez keeps up with you after that. **The way you work changes; oyez changes with it.** No
  settings screen to hunt through.
- **Layout:** the heading at the left, its three paragraphs at the right from its top, on the
  page's 5 to 7 grid.
- **Visual:** no window (David, 2 January 2027: a third window of the app was "a lot"; "a good
  idea to show examples"; "look at the whole website"). Under the words, three asks across the
  width, as the brand's boards set columns, each on a hairline, going from plain to technical as
  it goes down, their rows lined up: the ask as a prompt you sent, not a title (David's note),
  your words as typed, lowercase, in mono, in a prompt's frame, `›` before and `↵` after, quiet;
  the file and the lines it wrote, in mono; and a piece of the app as it then is, in its frame, no
  window around it. No agent or task named over them (David: noise).
  - `add a column for blocked tasks`: `boards/web/board.yml`, the board with `blocked 0` between
    ongoing and review.
  - `run the tests when a task reaches review`: `boards/web/board.yml`, a card in review, "Drag
    tasks", its dot violet, `npm test 4s`.
  - `show me only my tasks`: `views.yml`, the board in the view, `web / mine ▾  2 of 9 tasks`. It
    replaced `link my .env in every new copy` (David: "hard to understand on the landing", a pain
    that is clear for worktrees); the words above say it too, as positioning does since the same day.
    Stacked on a tablet or a phone.
- **Never** that the agent changes this Mac's Settings, until `oyez-app/agent-settings` ships.

The cell stays: Your board is a folder (no lock-in, said as worth). Its one-line `git diff`
(`-status: review` `+status: done`, committed by oyez, 17:52) is cut with the quarter.

### 7. Your agents (Foundation B)

A cell of a few more tricks since 28 December 2026: Bring your own agent. The names as word art
(`CLAUDE CODE/CODEX/PI/ANY CLI AGENT`) are cut with the quarter; names in type only, no logos
(L0 call 6).

### 8. Speed (Foundation C)

A cell of a few more tricks since 28 December 2026, without numbers (David, 26 December 2026:
"take the benchmark off the site; just say it's fast"): Native, and fast.

### 9. What oyez is not

- **Heading:** What it doesn't do.
- **Body**, a plain list, each line then, quieter, why:
  - It doesn't run agents in the cloud. They run on your Mac, where you can see them.
  - It doesn't start or prompt your agents. You do.
  - It has no AI of its own. No model, no tokens, no bill from us.
  - It doesn't need an account. Open it and point it at a folder.
- **Cut** (28 December 2026): It doesn't impose a process. No plugins, no git panel, no browser.
  The trench coat went to the speed cell (8).

### 10. Pricing

- **Heading:** Free for individuals.
- **Beside it**, a line each (David, 11 December 2026: the price said once): Every feature in the
  app. Sync through your own git remote. Any number of boards and agents. Open source, MIT (the oyez repo's
  `positioning.md` §6; on the page since 1 January 2027). No account, no credit card. We don't want your email either. Nothing about teams (nothing is said until there is something to say; a paid plan may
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
  tracking: the one thing oyez sends is its version, once a day, with the update check.
- **Linux? Windows?** Mac first. Linux later.
- **Is it open source?** Yes, under MIT, since 0.4.0 (the oyez repo's `positioning.md` §6, David,
  29 December 2026: said as "open source, MIT", never as a promise about what stays free).

How to say the name is not a question (David: "we're too cool"): the foot's address says
it, `oyez.sh – Oh, Yeah.`

### 12. What you shipped (pride)

Cut for a shorter page, then back the same day (David, 28 December 2026: "bring back 'look at
what you shipped' right before the mantra"; the drawing as it was), between the price and the
close:

- **Heading:** Look at what you shipped.
- **Body** (David, 28 December 2026: "simplify, too cheesy; pride is not cringe"): Your board's
  done column, a day at a time: when each task landed, what it changed, who did it. (It was:
  Every task you finished, a day at a time ... Not a report for anyone else. Yours.)
- **Visual:** the done timeline (`oyez-done-timeline`), a real week of it: `today · sun 6 dec`,
  the quiet dots down the day's rail, `+210 −34`, the avatars. Nothing on it moves or glows: the
  title is loud, and the work, finished, stays quiet under it.
- Not a pillar: it is not part of the loop, it is what the loop gives you. It sits last, just
  before the close, as the story's last feeling.

### 14. The diff, and 15. ⌘-click

Cells of a few more tricks (28 December 2026), each a line and its docs page; no section of their
own. The diff's line is true of the app (`decisions.md` §9); it leads nothing until it is where
David reviews (§9 here, item 8).

### 13. Close

- **Line:** **Never leave an agent waiting.**, the mantra (David, 28 December 2026), so the line
  oyez signs with is on the page, where people first meet it, and the story ends on what you get
  once oyez does the juggling; in night on a bone band across the whole width, the page's one
  bright moment (David, 12 December 2026). It was "Your agents work. You decide." (David, 11
  December 2026), which stays the banner's second line, under the mantra.
- **Button:** Download for Mac, large, and the install command beside it (the page's only other
  blue).
- **Footer:** the wordmark, `OYEZ.`, across the whole width; under a bone rule, the page's
  sections; elsewhere, GitHub (the app's repo, `github.com/oyez-sh/oyez`, public under MIT since
  0.4.0) and Releases (its releases on GitHub), no social handle until there is one (David, 29
  December 2026; `src/site.ts`); oyez.sh, Made in Saint-Ouen, bisous. © 2026. No tagline. The
  address reads `oyez.sh – Oh, Yeah.`

---

## 8. Around the page

- **Title tag:** oyez, a Mac terminal for running coding agents in parallel (`positioning.md` §3,
  in one line, since 28 December 2026)
- **Meta description:** Run Claude Code, Codex and pi in parallel. Every task gets its own copy
  of your code, set up and ready, and an agent dot on every task tells you which one is
  waiting on you.
- **What's coming** (`/roadmap`, David, 15 December 2026): "What’s coming." with an asterisk,
  "What we'll build next. No dates and no order.", then the fine print, ad-style: "\*Subject to
  change without notice. Features may ship smaller, later or better than described. Agents sold
  separately." (true: oyez brings no agent). The list is `src/roadmap.ts`, each line what you will
  feel, checked against the oyez board; linked from the header, the foot and each release's notes.
  What shipped is listed first, newest release first (David, 28 December 2026). A line
  that shipped stays, its words saying what it does now, with a quiet "Done in 0.3.0 →" to that
  release's notes (David, 28 December 2026: "something subtle but that shows we're shipping").
  Under the list, what shipped (David, 1 January 2027): the releases counted, "8 releases in 19
  days.", then "65 improvements since 0.1.0" (as of 0.7.0, 1 January 2027; one line of a release's notes,
  one improvement), the releases by day as the app's done dots, and each release newest first, its
  day, headline and how many improvements it brought. Every number is counted from the notes as the
  page is built; "What already shipped ↓", under the fine print, goes down to it.
- **The font** (`/font`, David, 28 December 2026): Oyez Display's specimen, as
  `docs/mockups/font-specimen.html` draws it. "Oyez Display", in its own case; what the face is
  ("One weight, free, under the SIL Open Font License."), then Archivo named once, how it was made.
  Then the craft, drawn from the outlines as built: "Every stroke is 26.", "Round dots, level
  cuts.", "Lowercase."; a tester ("Try it.", size, tracking and leading); "Every character."; and the
  bone band, "It’s free.", with the download (`/font/download`, a zip of the otf, the woff2 and
  `OFL.txt` on the oyez repo's `font-1.0` release) and the licence in plain words. Linked from the
  foot only. Every claim is the oyez repo's `brand/oyez/font/README.md` or measured from the build
  (`scripts/font.mjs`).
- **Favicon:** the bone `O.`, the app icon drawn for 16 px (`brand/oyez`, B2-Applied).
- **Show HN title:** Show HN: oyez, a Mac terminal for running coding agents in parallel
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
4. ~~Each performance number~~: made (David, 26 December 2026: "take the benchmark off the site;
   just say it's fast"). The page says native and fast, with no number and no Mac to confirm.
5. Whether to name competitors anywhere, and each claim about them checked.
6. Agent logos (trademark use) or names in type only. Recommendation: type only.
7. ~~Open source or not, for the FAQ~~: answered (the oyez repo's `positioning.md` §6, David, 29
   December 2026): open source, under MIT, at `github.com/oyez-sh/oyez` since 0.4.0. The page says
   it in the price's list, "Open source, MIT." (David, 1 January 2027).
8. The in-app diff in real use (Pillar 3): once it is where David reviews before a PR, it leads
   Pillar 3's section and the video; until then, the checks do.
9. ~~The name in a display heading~~: answered (David, 2 January 2027): never. The lowercase
   name in capitals "feels broken", so section 6's heading is "Change it by asking your agent."
