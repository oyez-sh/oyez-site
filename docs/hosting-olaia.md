# Hosting: should the site move to Olaia?

**Not now. Move later, once Olaia's Pro plan is open and the questions at the end have answers.**
Olaia is in private beta, and custom domains are a Pro feature that is "Coming soon": `oyez.sh`
cannot be served from Olaia today. Its free plan may put a project to sleep, which the page, and the
app's update feed, cannot afford. Its public docs say nothing about custom headers, caching, a CDN
or which branches deploy, so none of that can be checked yet. When Pro opens, ask David's friend
the questions at the end, run the checks in "What would need to happen" against a test project, and
move if they pass: about half a day of the agent's work and half an hour of David's clicks.

The analytics David wants (flows between pages, a goal on "Download oyez") is a gap on Vercel too,
and does not wait for the move: see question 2.

Everything below was checked on 13 December 2026, from Olaia's public pages
([home](https://www.olaia.eu/), [pricing](https://www.olaia.eu/pricing),
[MCP setup](https://www.olaia.eu/mcp-docs), the only pages its sitemap lists), Vercel's docs, and
requests made from this Mac. No Olaia account was used. What David said is in the task
(`landing-page/olaia-hosting`): a friend of David's built Olaia, and EU data residency matters;
the site is on Vercel Hobby; oyez is free for now.

## What we rely on Vercel for today

| Need                                                                                  | Where it is set today                                                         |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Production builds from `main`; `task/*` branches do not deploy                        | Vercel's Git integration; `vercel.json` `git.deploymentEnabled`               |
| `pnpm` 12.28.0, Node `^22.23.4`, `astro build`, static output                         | `package.json` (`packageManager`, `engines`), `.nvmrc`                        |
| `frame-ancestors 'none'`, `Referrer-Policy`, `X-Content-Type-Options`                 | `vercel.json` `headers` (the CSP itself is a `<meta>` in each page)           |
| `immutable`, one-year caching on `/_astro/*`                                          | `vercel.json` `headers`                                                       |
| `/docs/*.md` as `text/markdown`; `llms.txt`, `llms-full.txt`, `robots.txt` as text    | `vercel.json` `headers`                                                       |
| Clean URLs, no trailing slash (`/docs/install`, not `.html` nor `/`)                  | `vercel.json` `cleanUrls`, `trailingSlash`; `astro.config.mjs` `build`        |
| A 404 page, `sitemap.xml`                                                             | Astro's output; Vercel serves `404.html`                                      |
| `oyez.sh` on HTTPS; `www.oyez.sh` and `oyez.baussart.me` redirect to it (308)         | Vercel's domains; DNS at OVH (`oyez.sh` A `76.76.21.21`, www CNAME, TTL 3600) |
| Web Analytics, cookieless, served from `/_vercel/insights/`, production only          | `@vercel/analytics`, `src/layouts/Layout.astro`, `VERCEL_ENV`                 |
| The app's update feed, `/releases/latest.txt`                                         | `public/releases/`: the host's uptime is the app's update channel too         |
| A CDN: from this Mac, `oyez.sh` answers from Paris (`x-vercel-id: cdg1`), cache `HIT` | Vercel's edge network                                                         |

## 1. Can Olaia build and deploy from `main`?

**Partly known.** Olaia deploys "from your AI agent using the Olaia MCP", by a push "to an Olaia git
remote", or by uploading a ZIP; it detects the framework and runs the build. It lists Astro and
static sites among what it supports, and says it uses "GitHub for repo access"
([home, FAQ](https://www.olaia.eu/)). It also says "AI ships to staging freely. Promoting to
production needs your approval."

**Not found:** whether a push to `main` on GitHub deploys to production on its own (or waits for
that approval), whether other branches can be kept from deploying, which Node and `pnpm` versions it
builds with, and whether it reads `packageManager`. If GitHub builds are not offered, a GitHub
Actions workflow could build and push to the Olaia git remote; what credential that needs is not
documented.

## 2. Analytics

**Olaia has no analytics that its pages mention.** Its plans list logs (7 days on Free, 14 on Pro,
30 on Business: [pricing](https://www.olaia.eu/pricing)), without saying whether request logs are
among them or can be exported.

**Vercel does not give David what is wanted either, on Hobby:**

- **No goal on the download button.** Custom events (`track()`) are "available on Enterprise and
  Pro plans" ([custom events](https://vercel.com/docs/analytics/custom-events)); Hobby has none
  ([limits and pricing](https://vercel.com/docs/analytics/limits-and-pricing)).
- **No flows.** The dashboard has panels (pages, referrers, countries, devices) and filters across
  them; its Referrer panel shows "all external pages that link directly to the filtered page"
  ([filtering](https://vercel.com/docs/analytics/filtering)). Nothing shows a path from page to
  page.
- **One month of data**, 50,000 events a month, and collection pauses past them on Hobby
  ([limits and pricing](https://vercel.com/docs/analytics/limits-and-pricing)).

So moving loses little: Vercel's dashboard (countries, browsers, systems) and one month of history.

**What would meet the need, on either host, within the site's rules** (no third-party scripts, CSP
`self`, no cookie):

- **The download through our own address.** `/download` redirects to the release
  (`github.com/xd4v/oyez/releases/latest/download/oyez.dmg`, `src/site.ts`). A click becomes a
  request the host sees, with the page it came from as its referrer, and needs no script. On Vercel
  Hobby that request is not counted anywhere David can read; on Olaia it could be, if request logs
  are kept, or if `/download` is a function (Compute, 100K requests a month on Free).
- **A counter of our own.** A small script sends each page view (its path, and the referrer, which
  for an internal one is the previous page: the flow) to an endpoint on the site's own domain. The
  endpoint stores a count and a visitor hash that changes daily, the way Vercel's does ("a hash
  created from the incoming request ... valid for a single day":
  [Web Analytics](https://vercel.com/docs/analytics)), never an IP or a cookie. On Olaia it would
  be a function and its Postgres, both on every plan ([pricing](https://www.olaia.eu/pricing)).
  It needs Olaia to serve a function under the site's domain (`oyez.sh/api/...`): not documented.
  The script is page JavaScript, so CLAUDE.md ("Weight and speed") would name it beside the hero's
  loop, the copy buttons and the search, as it names Vercel's today.
- **Consent.** Built as Vercel's is (no cookie, nothing stored on the device, a daily hash, no IP
  kept), the counter is in the same position as what the site runs today without a banner. That is
  a reading of the design, not legal advice.

## 3. Everything else in the inventory

| Need                                       | On Olaia                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Custom domain, HTTPS                       | Pro and above only; Pro is "Coming soon", with "Get Pro early access" ([pricing](https://www.olaia.eu/pricing)). HTTPS is not mentioned.                                                                                                                                                                                                         |
| Redirects (`www`, `oyez.baussart.me`, 308) | Not found.                                                                                                                                                                                                                                                                                                                                       |
| Custom headers                             | Not found.                                                                                                                                                                                                                                                                                                                                       |
| `immutable` caching on `/_astro/*`         | Not found.                                                                                                                                                                                                                                                                                                                                       |
| Content types (`.md`, `.txt`)              | Not found.                                                                                                                                                                                                                                                                                                                                       |
| Clean URLs, no trailing slash, 404         | Not found. Olaia's own site answers an unknown path with `200` and its home page (an app's fallback), which says nothing either way about a static project.                                                                                                                                                                                      |
| CDN and edges                              | None mentioned. Olaia's own site (`www.olaia.eu`, a CNAME to `olaia-landing.olaia.eu`, an Olaia project's address) and its app resolve to one IPv4 address, `5.75.128.89`, Hetzner's Nuremberg cloud (`whois`), with no IPv6. From this Mac: 117 ms to first byte, against 46 ms for `oyez.sh` from Vercel's Paris edge (mean of five requests). |
| Sleeping                                   | "Inactivity sleeping: Possible" on Free; "No" on paid plans ([pricing](https://www.olaia.eu/pricing)).                                                                                                                                                                                                                                           |
| Build limits and minutes                   | Not found.                                                                                                                                                                                                                                                                                                                                       |
| Bandwidth                                  | 10 GB a month on Free, 250 GB on Pro ([pricing](https://www.olaia.eu/pricing)). A first visit to the page is about 0.86 MB (its HTML, CSS and fonts, about 70 KB, and one of the hero's two videos, 0.79 MB or 0.63 MB), so Pro holds about 290,000 first visits a month; the DMG is on GitHub and costs nothing here.                           |
| Status page, SLA                           | The footer's "Status" link goes nowhere, and `status.olaia.eu` has no valid certificate. An SLA is on Scale only ([pricing](https://www.olaia.eu/pricing)).                                                                                                                                                                                      |

The one address the pages document, the MCP server (`https://app.olaia.eu/mcp`, "Bearer token: Not
required"), answered a JSON-RPC `initialize` with `405 Not Allowed` from nginx, so its tools could
not be listed without an account.

## 4. Pros and cons against Vercel

**For Olaia**

- **EU jurisdiction, not only EU residency.** Projects, logs and build artifacts run "on EU-based
  cloud providers ... operated by EU-incorporated entities", "not AWS, Azure, or GCP", and so not
  under the US CLOUD Act; a GDPR DPA comes with every paid plan
  ([home](https://www.olaia.eu/)). For this site that covers the visitors' IPs in logs and
  whatever analytics we keep. Vercel is a US company.
- **Functions and Postgres on every plan**, which is what a counter of our own needs.
- **A friend's platform**: support from the person who built it, and a say in what it does next.
- **Priced in euros** ([home](https://www.olaia.eu/)).

**Against Olaia, today**

- **No custom domain until Pro opens**, and no published date.
- **Private beta**: no status page, no SLA below Scale, usage past Pro's limits "Planned", its price
  unpublished ([pricing](https://www.olaia.eu/pricing)).
- **No CDN that its pages mention**, and one origin in Nuremberg, where `oyez.sh` is served from an
  edge near each visitor. Europe would barely notice; a developer in San Francisco or Tokyo would
  wait a round trip to Germany on each uncached request. The site sells speed.
- **Undocumented**: headers, caching, content types, redirects, branches. Each needs a test.
- **Cost**: €25 a month for Pro, against $0 on Vercel Hobby.

**Price**

- **Vercel Hobby, $0**, while oyez stays free: Hobby is "for your personal or non-commercial use"
  ([terms](https://vercel.com/legal/terms)). Its 100 GB of data transfer a month
  ([Hobby](https://vercel.com/docs/plans/hobby)) holds about 115,000 first visits. Once oyez makes
  money, Vercel Pro is $20 a month a developer seat, and custom events come with it.
- **Olaia Pro, €25 a month** (VAT on top where it applies), needed for the domain, 250 GB of
  bandwidth.

**Lock-in, either way: low.** The site is static files. Vercel holds it by `vercel.json` and
`@vercel/analytics`; Olaia would hold it by its own configuration and, if built there, the
counter's function. Leaving either is a config file, a DNS change and, for analytics, its history.

## 5. What would need to happen

When Pro is open and the questions below are answered:

1. **Test project (David, then the agent).** David creates the Olaia account and a project from
   `github.com/xd4v/oyez-site` (exact clicks to follow, once the dashboard can be seen). The agent
   deploys a branch to it and checks, with `curl` against the project's `*.olaia.eu` address, every
   line of the inventory: headers, `immutable` on `/_astro/*`, content types, clean URLs, trailing
   slash, 404, `/releases/latest.txt`. Any failure stops here.
2. **Code (agent, one branch).** Replace `vercel.json` with Olaia's equivalent. Drop
   `@vercel/analytics` from `package.json`, its `<Analytics />` and comment in
   `src/layouts/Layout.astro`, `VERCEL_ENV` from `astro.config.mjs`, and the CSP comment's
   reference to `/_vercel/insights/`. Update the comments in `astro.config.mjs` that name Vercel
   (`site`, `trailingSlash`, the CSP's `frame-ancestors`). If the counter is built: its function,
   its script and `/download`.
3. **Rules (agent, same branch).** CLAUDE.md: "Review and hosting" (which branch deploys, where its
   config is), "Weight and speed" (the analytics line, the CSP note), "The docs" ("Vercel builds
   without the oyez repo"). README: its hosting paragraph.
4. **Cutover (David, with the agent).** A day ahead, lower the TTL of `oyez.sh`'s A record and
   `www`'s CNAME at OVH from 3600 to 300. Add `oyez.sh`, `www.oyez.sh` and `oyez.baussart.me` to the
   Olaia project; if Olaia can issue the certificate before DNS points at it (a TXT record), do that
   first, so HTTPS never fails. Merge to `main`; Olaia builds it. Change the records at OVH (and
   `oyez.baussart.me`'s at its own DNS host). The agent checks the live site from the inventory
   again. Vercel keeps serving anyone with an old answer cached: no downtime.
5. **Close Vercel (David), a week later.** Remove the domains from the Vercel project, then delete
   it; raise the TTLs back to 3600.

## 6. How long would it take?

- **The agent:** about half a day for steps 1 to 3 and the checks, once a test project exists.
  The counter, if built, about a day more.
- **David:** about half an hour of clicks (account, project, domains, two or three DNS records),
  spread over two days for the TTL, and a minute to delete the Vercel project a week later.
- **When:** not before Pro opens. L9 is done, so there is no domain to buy first: the move is a DNS
  change on a live domain, which step 4 makes safe at any time.

## Questions for Olaia

For David's friend, or a test once Pro is open. Each "no" weighs on the answer above.

1. When does Pro open, with custom domains? Can `oyez.sh` have early access?
2. Is there a CDN in front of projects? Where are its edges, and does it serve outside Europe?
3. Does a push to `main` on GitHub deploy to production by itself, and can other branches be kept
   from deploying?
4. Which Node and `pnpm` versions does it build with? Does it read `packageManager` and `.nvmrc`?
5. Can a project set response headers by path, and its own `Cache-Control`?
6. Does it serve `.md` as `text/markdown` and `.txt` as `text/plain`, or can it be told to?
7. Clean URLs (`/docs/install` serving `docs/install.html`), no trailing slash, and `404.html` for
   unknown paths with a `404` status?
8. Redirects: `www.oyez.sh` and `oyez.baussart.me` to `oyez.sh` with a 308?
9. Can a function answer under the project's own domain (`oyez.sh/api/hit`)?
10. Are request logs kept, and can they be read or exported?
11. Can a certificate be issued before DNS points at Olaia?
12. Is there a status page, and what uptime has the platform had?
