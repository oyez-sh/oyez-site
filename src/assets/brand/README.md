# Brand files for the site

Copies of the oyez repo's brand files, so Vercel builds them without it. **The oyez repo is the
source** (`brand/`, mapped in its `brand/README.md`; on this Mac `~/oyez`): a file changes there
first, then is copied here, never redrawn or edited here. Nothing here ships until a page imports
it (Astro bundles only what is imported), so a file can wait here unused.

| Folder      | What it is                                                                   | From the oyez repo                        |
| ----------- | ---------------------------------------------------------------------------- | ----------------------------------------- |
| `app-icon/` | the app icon, the flag with `OYEZ.` on it, light (bone) and dark (`-dark-`)  | `brand/oyez/assets/Logos/oyez-app-icon-*` |
| `flag/`     | the same flag, waving: animated SVG, stills, video, GIF, `embed.html`        | `brand/oyez/assets/Flag/`                 |
| `art/`      | posters, stickers, tape: not used anywhere yet (its README lists each piece) | `brand/art/`                              |

The box, the wordmark and Oyez Display are not here: the page draws the box itself, and the face
is in `../fonts/`.

## app-icon/

- `oyez-app-icon-1024.svg` (bone body, the default) and `oyez-app-icon-dark-1024.svg` (night
  body), on Apple's macOS grid, with 1024 px PNGs.
- `oyez-app-icon-64.svg`, `-32`, `-16`, and their `-dark-`: each drawn on its own pixel grid, the
  32 and 16 the flag alone, its letters gone. Use the one drawn for the size shown; never scale the
  1024 down to 16.
- Used by `favicon-is-the-flag` (the 16 is the favicon: it is copied to `public/favicon.svg`,
  which needs a fixed address) and `hero-shows-the-icon-in-a-dock` (the 64, at 80 px, at the
  right of the hero's install command).

## flag/

| File                                                    | What it is                                                     |
| ------------------------------------------------------- | -------------------------------------------------------------- |
| `oyez-flag-bone.svg`, `oyez-flag-night.svg`             | waving, SVG `<animate>`, a 1.6 s loop, about 96 KB, no script  |
| `oyez-flag-bone-still.svg`, `oyez-flag-night-still.svg` | still: for `prefers-reduced-motion: reduce`                    |
| `oyez-flag-on-night.mp4`, `oyez-flag-on-bone.mp4`       | on a ground, 1080 × 1080, 9.6 s: social posts, never the page  |
| `oyez-flag-on-night.gif`, `oyez-flag-on-bone.gif`       | 720 × 560: where neither SVG nor video plays (a README, email) |
| `embed.html`                                            | the pattern: a `<picture>` giving the still to reduced motion  |

- Bone (`oyez-flag-bone`) on the page's night ground. Its colour is the SVG's `color`; never lime
  or a meaning colour.
- Used by `hero-shows-the-icon-in-a-dock` (under What you shipped's timeline, at 80 px) and
  `site-waving-flag`.

## Rules

- **The site's rules hold** (`CLAUDE.md`): no client JavaScript for these (the flag's motion is
  the SVG's own), no layout shift, the weight budget, bone and night only.
- **Bisous** (art 11) is undecided: never use or propose it until David says.
- **Words on any piece** follow the oyez repo's `positioning.md`, as all copy does.
- **The first drawing of the icon,** miscentred (`~/oyez-icon-windy-closer`), is superseded:
  never use it.
