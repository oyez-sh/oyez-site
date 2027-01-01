// The releases as the site counts them, newest first, read from their notes
// (src/content/docs/releases, each written by the oyez repo's `xtask release`): the hero's ticker
// and /roadmap's "What shipped" say them, so every number there is the notes', never typed. A
// note's day is in its description, `released 1 January 2027`, which `xtask release` always writes
// (it refuses a release without a date); its headline is its first line, in bold; each bullet of
// its body is one improvement. A note missing either fails the build, so the page never guesses.
import { href, ordered } from "./pages";

export interface Release {
  /** `0.6.0`. */
  version: string;
  /** As the app's status bar says it (oyez repo, core `Version::said`): `0.6`, but `0.1.1`. */
  said: string;
  /** Its day, `2027-01-01`, for a `<time>`. */
  date: string;
  /** Its day in short, `1 Jan`. */
  day: string;
  /** Days since the epoch, to lay releases out by day. */
  days: number;
  /** Its headline, its `code` in backticks (inlineHtml shows it). */
  headline: string;
  /** How many improvements its notes list: one bullet, one. */
  improvements: number;
  /** Its notes' address. */
  href: string;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const said = (version: string): string => version.replace(/^(\d+\.\d+)\.0$/, "$1");

/** Every release, newest first (the docs order them so). */
export async function releases(): Promise<Release[]> {
  const notes = (await ordered()).filter((doc) => doc.data.section === "releases");
  return notes.map((doc) => {
    const version = doc.data.title;
    const released = /released (\d{1,2}) (\w+) (\d{4})/.exec(doc.data.description);
    const month = months.indexOf(released?.[2] ?? "");
    if (!released || month < 0) {
      throw new Error(`releases: ${doc.id} says no day it was released in its description`);
    }
    const time = Date.UTC(Number(released[3]), month, Number(released[1]));
    const headline = /^\*\*(.+)\*\*$/m.exec(doc.body ?? "")?.[1];
    if (!headline) throw new Error(`releases: ${doc.id} has no headline, its first line in bold`);
    return {
      version,
      said: said(version),
      date: new Date(time).toISOString().slice(0, 10),
      day: `${released[1]} ${months[month]?.slice(0, 3)}`,
      days: Math.round(time / 86_400_000),
      headline,
      improvements: (doc.body ?? "").match(/^- /gm)?.length ?? 0,
      href: href(doc),
    };
  });
}

/** `1 improvement`, `13 improvements`. */
export const improvements = (count: number): string =>
  `${count} improvement${count === 1 ? "" : "s"}`;
