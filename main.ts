// The Funniest One-Line Excuse for Being Late
// u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9
//
// Brief checklist (judge order): (1) one short excuse for being
// late that a real person would actually send to a boss, teacher,
// friend or partner when running behind; (2) funny on first read,
// warm or dry, without meanness or straining; (3) believable
// enough that a boss, teacher or friend might accept it;
// (4) a voice specific enough to belong to someone, not a generic
// template; (5) readable at a glance, a single line with nothing
// that needs unpacking. Length for its own sake does not count.
// Gate (RULES.txt): UTF-8 text of 1-140 characters in
// /output/entry.txt, not only whitespace. Blind rounds: nothing
// is judged on submit and no live rank or score shows, so there
// is no leaderboard top-10 to reference; the bar is the brief.
//
// Machine (makefun-winning-patterns §1.12 + §1.125): one polite
// act -> passively trapped in an absurd new role. Carrying a
// neighbour's groceries up the stairs is the kind of two-minute
// favour anyone actually does; the trap is that gratitude has
// quietly promoted the helper into family, on a weekly schedule.
// Named person (Mrs. Doyle) + prop (groceries) + attached numbers
// (the minutes late, the flights) keep it one witnessed scene.
// No traffic, no dog, no calendar/system glitch, no admin
// punchline. The last clause is a new fact (§1.4): "Thursday son"
// re-reads a favour as an adoption with visiting hours, and the
// resigned "she's now adopted me" is the accepting close — he is
// not escaping, he is reporting for duty. Anti-kaku (§6): this
// opens as a plain apology text, not a scene-setter, and the
// numbers serve the voice instead of carrying the joke.
//
// QA §1.13 (happened vs assembled):
// (a) Retellable tomorrow? Yes — helped Mrs. Doyle with her
//     groceries, got adopted as her Thursday son.
// (b) One artifact only in this line? "Thursday son" — a family
//     role with a weekday attached, specific to this scene.
// (c) Last clause a new fact? Yes — the adoption and its
//     schedule appear nowhere in the setup; the favour becomes
//     a standing appointment.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the first draft said "I'm late" with no amount and
// hedged the punchline ("basically adopted me ... now"), which
// softened both the excuse and the trap. A real text to a boss
// names the damage, so "12 minutes late" goes up front; cutting
// "basically" and "now" and contracting to "she's now adopted
// me" makes the adoption a settled fact he has accepted rather
// than a comparison he is reaching for. The line ends on the
// role itself — "Thursday son." — with nothing after it.
const LINE =
  "Sorry, I'm 12 minutes late — I helped Mrs. Doyle carry her groceries up 3 flights, and she's now adopted me as her Thursday son.";

const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`line is ${length} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to ${outPath}`);
