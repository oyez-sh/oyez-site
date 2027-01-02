# The loop: its script

A 30-second loop of the real app, the hero's picture (`src/components/Loop.astro`,
`landing-page/video-host-landing`). Recorded by the agent in a second oyez with a home of its own,
on a made-up vault, so nothing of David's shows. Every screen is the app as it draws itself, in
real time; what is staged is the project and what the agents say.

The take on the page is of oyez 0.7.0 as released (`loop-catches-up`, 2 January 2027): the board
as cards (`decisions.md` §6 A card), each column's pie (§4 column states), a space's title
saying its column. It replaced the take of 0.1's rows.

## The vault

`acme`, one product most developers know: a TypeScript web app (Next.js, Postgres, Stripe), one
real repo, `github.com/acme/web` (local only: its pushes go to a bare repo beside it). Its board,
`web`, with a `views.yml` at the vault's root (`mine`, `billing`), so its title reads
`web / all tasks ▾  24 tasks`:

| Column  | Tasks                                                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| todo    | Invite teammates by link `#auth` · Retry Stripe webhooks on 5xx `#billing` · CSV export for invoices `#billing` · Search in the docs sidebar                             |
| ongoing | Rate-limit /api/login `#auth` · Fix the flaky checkout test `#ci` · Upgrade to React 19 · Move users to UUID keys `#db` · Dark mode on the settings page `#ui`           |
| review  | Empty state for new projects `#ui`: its copy made, its checks passed two hours ago                                                                                       |
| done    | a week of work: Session cookies to SameSite=Lax · Drop the old /v1 routes · Upload Sentry source maps · Paginate the audit log · Faster cold starts on /api · and 9 more |

Review's hooks are the checks (`typecheck`, `e2e`); done's ship it (`push`, `open PR`). A card in
a finished column says only a failure, so a hook running and a task's code and checks are said in
words only in review: done's hooks show as its violet dot. Two more boards in the sidebar, `api`
and `docs`, quiet. David's tasks are assigned to `xd4v`, with his avatar as his oyez keeps it; the
team's faces are made up.

The five in ongoing each have an agent: three pi, two Claude Code. **The pi agents are real pi**
(1.8), its own TUI and tools on the task's copy of the repo, and oyez hears them through its own
pi extension, as Settings › Agents writes it; only the model is scripted
(`scripts/video/model.py`, Anthropic's Messages API on this Mac, no tokens spent). The two Claude
Code agents are never opened on camera: stand-ins that report through `oyez status`, as Claude
Code's hooks do, and print only the commands they stand for. `pnpm`, `psql` and `gh` are stand-ins
too (`scripts/video/standin.py`). The two tasks the take opens are pi's.

## The take

The window is 1280 × 800 points at the screen's top right, recorded at 2x (2560 × 1600, 60 fps,
ProRes), without the pointer. Each beat is in `scripts/video/beats.py`, the one source for the
model, the stand-ins, the keys and the captions.

| Time         | On screen                                                                                                                                                                                                                                                                                                                                                                        | Caption                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 0.0 to 5.0   | The board `web`, a pie before each column's name. Five lime dots in ongoing: `testing 18s  #auth`, `testing 9s  #ci`, `running 16s`, UUID keys at rest on its code (`+16 −1  #db`), Dark mode `running 0s  #ui`. In review, Empty state for new projects: grey title, review's pie as its dot, `+25 −1 · ✓ 2 checks`. Done quiet, its 8 newest. Status bar `● 5 agents working`. |                                        |
| 5.0          | Move users to UUID keys turns blue, `finished 0s  #db`: its pi asks before running the migration, its turn over. Status bar: `● 4 agents working · ● 1 waiting on you`.                                                                                                                                                                                                          |                                        |
| 6.5          | Its space opens on the waiting pane, its title `web / Move users to UUID keys · ongoing`: pi's plan and its question, the task file beside it.                                                                                                                                                                                                                                   | `⇧⌘U` jump to the agent waiting on you |
| 7.7 to 8.5   | `yes` typed, then sent. The dot goes lime, `pnpm db:migrate` streams.                                                                                                                                                                                                                                                                                                            | `↵` answer it                          |
| 10.0         | Back on the board: five lime, UUID keys `running 0s`.                                                                                                                                                                                                                                                                                                                            | `⌘[` back to the board                 |
| 10.9         | Fix the flaky checkout test, its 50 runs passed and committed, moves its own task to review (`oyez task move`): at the top of review, lime, `typecheck 0s`; the status bar `flaky-checkout · typecheck · 1 of 2`.                                                                                                                                                                |                                        |
| 12.5         | It says so: blue, `finished 0s · e2e 0s`.                                                                                                                                                                                                                                                                                                                                        |                                        |
| 13.5         | Its space opens, its title `web / Fix the flaky checkout test · review`: pi's summary in its pane, and beside it `review hooks`, both checks passed in violet, `in review · all 2 passed`. The dot quiets.                                                                                                                                                                       | `⇧⌘U` see what it finished             |
| 16.0         | In its status bar, Rate-limit /api/login's Claude Code asks for a permission: `● 3 agents working · ● 1 waiting on you`.                                                                                                                                                                                                                                                         |                                        |
| 19.0         | Back on the board: the flaky test at rest in review, review's pie as its dot, `+8 −4 · ✓ 2 checks`; Rate-limit /api/login blue, `needs permission`. The pointer (never seen) rests on the flaky test.                                                                                                                                                                            | `⌘[` back to the board                 |
| 20.0         | It moves to done: at the top of done, quiet (grey title, its id, no line), its dot breathing violet while done's hooks push and open its PR (`open PR · 2 of 2`).                                                                                                                                                                                                                | `⌥→` move it to done: its hooks run    |
| 23.0 to 30.0 | `done's hooks ran`, its dot done's pie. Three lime in ongoing, one blue. Then a cut back to the start.                                                                                                                                                                                                                                                                           |                                        |

Left out: the diff and ⌘L (`docs/positioning.md` §9, item 8: the diff leads the video once it is
where David reviews; until then, the checks do); the macOS banner (oyez banners what waits on you
while you are away from the window; on camera, the window is in front); a card's tip (it needs the
pointer resting a second, and says only what the card leaves out); a canceled column (a fifth does
not fit 1280 points beside the sidebar); a view beat (the title hints views; choosing one is a
loop of its own).

## Making it again

```sh
python3 scripts/video/take.py --rehearse   # the agents alone, no recording, no keys
python3 scripts/video/take.py              # a take: about 75 seconds, hands off the Mac
python3 scripts/video/cut.py               # the take into src/assets/video
```

`take.py` records oyez as released, `/Applications/oyez.app` (`world.RELEASE`), and refuses any
other: a build of the repo there is signed ad hoc as `local.oyez.dev`, and `take.py` says so and
stops. It makes the world afresh at `~/oyez-video` (`world.py`): the demo's oyez starts as if it
had launched this version before (`updates.json`) and checks for no update, so no `new since`
card or update line shows. It starts the model and the second oyez with the world's `HOME` and
`ZDOTDIR`. The window opens on a todo task's space, a shell at its prompt, whose pane hands the
take its secret: the app's socket starts a space only for one of its panes
(`decisions.md` §10). The take opens the five agents' spaces with it and lets the agents settle for
40 seconds. Then `OyezTake.app` (`scripts/video/take/`, built to `~/Applications`) places the
window, goes to the board (⌘3, before T0), records it and presses the keys; before each key it
checks the demo is the app in front, and stops the take if not, so a key never lands anywhere
else.

OyezTake needs two grants, to it alone, and macOS keys them to its build (signed ad hoc), so a new
build asks again, and `build.sh` only builds when `main.swift` changed:

- **Screen & System Audio Recording.**
- **System & App Protection Override** (macOS 27's name for Accessibility), **Control your entire
  Mac and all apps**. Choose Apps › oyez, the narrower grant, was refused by macOS on this Mac
  (its log: `AccessibilityPerTarget`, a service policy, 2 January 2027). It is granted for
  a take and revoked after it (`tccutil reset Accessibility sh.oyez.take`, and `PostEvent`,
  `AccessibilityPerTarget`).

## The files

`cut.py` takes 30 seconds from T0, at 30 fps and 1920 wide, paints out macOS's recording dot,
lays a 96 px band of the page's night under the window and the captions in it (drawn by
`captions.swift` in JetBrains Mono, keys in a chip as the site's `Keys` draws one), and encodes,
with no sound track:

- AV1 in MP4, the first source: 0.81 MB.
- H.264 in MP4, for the browsers without AV1: 0.65 MB.
- The poster, the first frame, which Astro makes AVIF: the hero reads complete before the video
  and without it, and a reader who asked for reduced motion gets it with the controls.

On the page it plays while on screen and pauses off it (`Loop.astro`'s script), served from the
site itself under a hashed name, cached for a year (the CSP stays self only).
