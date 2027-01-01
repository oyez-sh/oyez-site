# The loop: its script

A 30-second loop of the real app, the hero's picture (`src/components/Loop.astro`,
`landing-page/video-host-landing`). Recorded by the agent in a second oyez with a home of its own,
on a made-up vault, so nothing of David's shows. Every screen is the app as it draws itself, in
real time; what is staged is the project and what the agents say.

## The 0.7 take: proposed (1 January 2027, `loop-catches-up`)

For David to read before anything is recorded. The take on the page (below, from "The vault")
is of 0.1's rows; this one is of the board as oyez 0.7.0 draws it (`decisions.md` §6 A card, §4
column states), the same thirty seconds and the same loop: an agent waits, you answer, one moves
its own task to review, it moves to done while its hooks run.

### What 0.7 changes on screen, and what it changes in the take

- **A card says something only when something happens** (`core::card`). Its title whole, its id
  on a line of its own, then a line only for a failure, a need (`finished 0s`, `needs permission
3s`, in blue), a hook running (`typecheck 1s`) or a command (`testing 19s`, `running 8s`); at
  rest, its code and checks (`+24 −3 · ✓ 2 checks`). An agent thinking has no line: its dot says
  it. So the old opening, "meta lines ticking" on all five, becomes three lines ticking and two
  cards that are their title and id.
- **A finished column's card says only a failure.** In done, a hook running shows as the violet
  dot alone, never `test · 1 of 3` as the old take had it. So the words of a hook running, and
  code and checks, have to happen in review: **review gets hooks of its own** (typecheck and the
  e2e spec, the checks), and done keeps push and open PR (shipping it). The flaky test's own move
  to review then runs its checks on the card, and we come back to it at rest on its code and
  checks.
- **Each column's pie**: todo an empty ring, ongoing a third, review two thirds, done full. **A
  quiet card takes its column's pie**: todo's rings and done's solid grey read as before; the new
  one is review's, two thirds, on Empty state for new projects from the start, and on the flaky
  test once its finish is seen.
- **The space's title says its column**: `web / Move users to UUID keys · ongoing`, then
  `web / Fix the flaky checkout test · review`, the second one moved there by its agent.
- **`needs permission`**: Rate-limit /api/login's Claude Code (a stand-in, never opened) asks
  for a permission while we are in the flaky test's space, so we come back to the board on it
  blue, `needs permission 3s`, and the loop ends on an agent waiting on you, which is where it
  begins. Not earlier: ⇧⌘U goes to the longest waiting, so it must wait less long than the two
  the take opens.
- **Tags** on six cards (`#auth`, `#billing`, `#db`, `#ci`, `#ui`), beside a card's line where
  they fit, as a team's board has them. Done's cards show none, as the app draws them.
- **The board's title**: with a `views.yml` in the vault (`mine`, `billing`), it reads `web /
all tasks ▾  24 tasks`, a board with views and none shown. A quiet hint that views exist, at
  no cost in time. David's call: without it, the title reads `web  24 tasks`, as today.

### The beats

| Time         | On screen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Caption                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| 0.0 to 5.0   | The board `web`, a pie before each column's name. Five lime dots in ongoing, titles bright: `testing 19s  #ci` on the flaky test, `running 16s  #auth` on Rate-limit /api/login, `running 8s` on React 19's build; Move users to UUID keys and Dark mode thinking: their title, their id, their tag on a line of its own. In review, Empty state for new projects at rest: grey title, review's pie as its dot, `+24 −3 · ✓ 2 checks`. Done quiet, its 8 newest then `6 more`. Sidebar `web ●●●●●`, status bar `● 5 agents working`. |                                        |
| 5.0          | Move users to UUID keys turns blue, `finished 0s  #db` in blue: its pi asks before running the migration, its turn over. Status bar: `● 4 agents working · ● 1 waiting on you`.                                                                                                                                                                                                                                                                                                                                                      |                                        |
| 6.5          | Its space opens on the waiting pane, its title `web / Move users to UUID keys · ongoing`: pi's plan and its question, the task file beside it.                                                                                                                                                                                                                                                                                                                                                                                       | `⇧⌘U` jump to the agent waiting on you |
| 7.7 to 8.5   | `yes` typed, then sent. The dot goes lime, `pnpm db:migrate` streams.                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `↵` answer it                          |
| 10.0         | Back on the board: five lime, UUID's card `running 1s`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `⌘[` back to the board                 |
| 10.9         | Fix the flaky checkout test, its 50 runs passed and committed, moves its own task to review (`oyez task move`): at the top of review, lime, review's hooks running on it, `typecheck 0s`.                                                                                                                                                                                                                                                                                                                                            |                                        |
| 11.2         | It says so: blue, `finished 0s · typecheck 1s`, then `finished 1s · e2e 0s`.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |                                        |
| 13.5         | Its space opens, its title `web / Fix the flaky checkout test · review`: pi's summary in its pane, and beside it `review hooks`, the checks as they end (`▍ 1 of 2 · typecheck`, `▍ 2 of 2 · e2e`, `12 passed`, in violet). The dot quiets.                                                                                                                                                                                                                                                                                          | `⇧⌘U` see what it finished             |
| 16.0         | In its status bar, Rate-limit /api/login's Claude Code asks for a permission: `● 3 agents working · ● 1 waiting on you`.                                                                                                                                                                                                                                                                                                                                                                                                             |                                        |
| 19.0         | Back on the board: the flaky test at rest in review, grey, review's pie as its dot, `+9 −4 · ✓ 2 checks` (as git counts it); Rate-limit /api/login blue, `needs permission 3s`. The pointer (never seen) rests on the flaky test.                                                                                                                                                                                                                                                                                                    | `⌘[` back to the board                 |
| 20.0         | It moves to done: at the top of done, quiet (grey title, its id, no line), its dot breathing violet while done's hooks push and open its PR.                                                                                                                                                                                                                                                                                                                                                                                         | `⌥→` move it to done: its hooks run    |
| 23.0 to 30.0 | Its hooks done, its dot done's pie; `done's hooks ran`. Three lime in ongoing, one blue, `needs permission` ticking. Then a cut back to the start.                                                                                                                                                                                                                                                                                                                                                                                   |                                        |

Left out: the diff and ⌘L (as before, `docs/positioning.md` §9, item 8); a card's tip (it
needs the pointer resting a second on a card, and says only what the card leaves out, here its
age); a canceled column (a fifth column does not fit 1280 points beside the sidebar: the board
would scroll, and the pies show three of the four states without it); a view beat (choosing a
view or filtering by a tag is a second loop, not this one: the title hints it, above).

### What the world needs

- `world.py`, `board.yml`: review's hooks, `typecheck` (`pnpm typecheck`) and `e2e` (`pnpm e2e`);
  done's, `push` and `open PR` (`test` moves to review). No `states:`: the names give the four
  states.
- `world.py`, the tasks: `tags:` on Rate-limit /api/login and Invite teammates by link (`auth`),
  Retry Stripe webhooks and CSV export (`billing`), Move users to UUID keys (`db`), the flaky
  test (`ci`), Dark mode and Empty state (`ui`).
- `world.py`, Empty state for new projects: its copy made as oyez makes it (a worktree of
  `task/empty-state` under `acme/work/web/empty-state/web`), so its card has code, and its
  review checks passed two hours ago (`.oyez/checks/empty-state.json`), so it has checks.
- `world.py`, `views.yml` at the vault's root (`mine: @me`, `billing: #billing`), if David keeps
  the title.
- `standin.py`: `pnpm typecheck` and `pnpm e2e` as review's hooks run them, a second or so each,
  ending before 13.5; Rate-limit /api/login's Claude Code asking at 16.0 (`oyez status waiting`
  with Claude Code's own words, `Claude needs your permission to use Bash`) and waiting from then.
- `beats.py`: `RATE_LIMIT_ASKS = 16.0`, and done's caption.
- `take.py`: where the pointer rests (`POINT_X`, `POINT_Y`): cards are taller now (the id's own
  line), so it is measured again in a rehearsal.
- To settle in the rehearsal: where review's hooks pane lands in the flaky test's space (beside
  pi, or as a tab over the task file: the summary pi wrote in `## Implementation` could be behind
  it), and that its checks end before the space opens, or while it is on screen.

## The vault

`acme`, one product most developers know: a TypeScript web app (Next.js, Postgres, Stripe), one
real repo, `github.com/acme/web` (local only: its pushes go to a bare repo beside it). Its board,
`web`:

| Column  | Tasks                                                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| todo    | Invite teammates by link · Retry Stripe webhooks on 5xx · CSV export for invoices · Search in the docs sidebar                                                           |
| ongoing | Rate-limit /api/login · Fix the flaky checkout test · Upgrade to React 19 · Move users to UUID keys · Dark mode on the settings page                                     |
| review  | Empty state for new projects                                                                                                                                             |
| done    | a week of work: Session cookies to SameSite=Lax · Drop the old /v1 routes · Upload Sentry source maps · Paginate the audit log · Faster cold starts on /api · and 9 more |

Two more boards in the sidebar, `api` and `docs`, quiet. David's tasks are assigned to `xd4v`, with
his avatar as his oyez keeps it; the team's faces are made up.

The five in ongoing each have an agent: three pi, two Claude Code. **The pi agents are real pi**
(1.8), its own TUI and tools on the task's copy of the repo, and oyez hears them through its own
pi extension, as Settings › Agents writes it; only the model is scripted
(`scripts/video/model.py`, Anthropic's Messages API on this Mac, no tokens spent). The two Claude
Code agents are never opened on camera: stand-ins that report through `oyez status`, as Claude
Code's hooks do. `pnpm`, `psql` and `gh` are stand-ins too (`scripts/video/standin.py`). The two
tasks the take opens are pi's.

## The take

The window is 1280 × 800 points at the screen's top right, recorded at 2x (2560 × 1600, 60 fps,
ProRes), without the pointer. Each beat is in `scripts/video/beats.py`, the one source for the
model, the stand-ins, the keys and the captions.

| Time         | On screen                                                                                                                                                                         | Caption                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 0.0 to 5.0   | The board `web`. Five lime dots in ongoing, their meta lines ticking (`testing 19s`, `running 16s`, `thinking 22s`). The sidebar's `web ●●●●●`. Status bar: `● 5 agents working`. |                                        |
| 5.0          | Move users to UUID keys turns blue, `done`: its pi asks before running the migration, its turn over. Status bar: `● 4 agents working · ● 1 waiting on you`.                       |                                        |
| 6.5          | Its space opens on the waiting pane: pi's plan and its question, the task file beside it.                                                                                         | `⇧⌘U` jump to the agent waiting on you |
| 7.7 to 8.5   | `yes` typed, then sent. The dot goes lime, `pnpm db:migrate` streams.                                                                                                             | `↵` answer it                          |
| 10.0         | Back on the board: five lime.                                                                                                                                                     | `⌘[` back to the board                 |
| 10.9 to 11.5 | Fix the flaky checkout test, its 50 runs passed and committed, moves its own task to review (`oyez task move`), then says so: blue, `done`.                                       |                                        |
| 13.5         | Its space opens: pi's summary in its pane, and beside it the task file, its `## Implementation` written by pi. The dot quiets.                                                    | `⇧⌘U` see what it finished             |
| 19.0         | Back on the board, the card under the pointer (never seen).                                                                                                                       | `⌘[` back to the board                 |
| 20.0         | It moves to done; its dot breathes violet while the column's hooks run, `test · 1 of 3`, then `push`, `open PR`.                                                                  | `⌥→` move it to done: its checks run   |
| 25.0 to 30.0 | `done's hooks ran`; the task quiet at the top of done, four lime above. Then a cut back to the start.                                                                             |                                        |

Left out: the diff and ⌘L (`docs/positioning.md` §9, item 8: the diff leads the video once it is
where David reviews; until then, the checks do), and the macOS banner (oyez banners what waits on
you while you are away from the window; on camera, the window is in front).

## Making it again

```sh
python3 scripts/video/take.py --rehearse   # the agents alone, no recording, no keys
python3 scripts/video/take.py              # a take: about 75 seconds, hands off the Mac
python3 scripts/video/cut.py               # the take into src/assets/video
```

`take.py` makes the world afresh at `~/oyez-video` (`world.py`), starts the model and a second oyez
with the world's `HOME` and `ZDOTDIR`, opens the five tasks' spaces through its socket, and lets
the agents settle for 40 seconds. Then `OyezTake.app` (`scripts/video/take/`, built to
`~/Applications`) places the window, records it and presses the keys; before each key it checks
the demo is the focused app, and stops the take if not, so a key never lands anywhere else. It
needs macOS's Accessibility and Screen Recording, granted to it alone; a new build of it asks
again.

## The files

`cut.py` takes 30 seconds from T0, at 30 fps and 1920 wide, paints out macOS's recording dot,
lays a 96 px band of the page's night under the window and the captions in it (drawn by
`captions.swift` in JetBrains Mono, keys in a chip as the site's `Keys` draws one), and encodes,
with no sound track:

- AV1 in MP4, the first source: 0.79 MB.
- H.264 in MP4, for the browsers without AV1: 0.63 MB.
- The poster, the first frame, which Astro makes AVIF (41 KB): the hero reads complete before
  the video and without it, and a reader who asked for reduced motion gets it with the controls.

On the page it plays while on screen and pauses off it (`Loop.astro`'s script), served from the
site itself under a hashed name, cached for a year (the CSP stays self only).
