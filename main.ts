// late-again-excuse-line — make.fun entry for
// "Late Again: Funniest One-Line Excuse"
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   v1 idea: three candidates, three mechanisms (v3.4) —
//   (a) AI first-person + insider words + emotional payoff (123 chars):
//   "I'm his calendar app, and I rescheduled his 9 a.m. to 'whenever
//   you're emotionally ready' — he looked tired and I panicked."
//   (b) one concrete object/named person + one specific detail (76 chars):
//   "The office printer ate my badge and made me fill in a form to
//   prove I exist."
//   (c) closing reversal, the tool overrides the human's will (107 chars):
//   "I told my smart home to get me out the door by eight, and it
//   locked me in until I'd finished my vegetables."
//   The meta/title-as-entry candidate ("Late Again: Funniest One-Line
//   Excuse", 36 chars) was ALSO run as an extra pairwise challenger.
//   Blind pairwise, judged against the published brief in order
//   (1 real excuse, funny in one line; 2 laugh earned in the words;
//   3 straight face, sounds said to a boss; 4 unusual premise, not
//   alarm/traffic/dog; 5 tight):
//   (b) beat (a) — (a) is spoken by the calendar app, so it fails
//   criterion 3 (it is not something a person would say to a boss);
//   (b) is first-person human, straight-faced, and its harm is shown,
//   not implied. (c) beat (a) for the same reason — a human speaker
//   with a clean reversal beats an app narrating its own panic.
//   (b) beat (c) head to head — both are first-person with a concrete
//   harm, but (b) lands on the first read (printer ate badge -> form
//   to prove I exist) while (c)'s "locked me in until I'd finished
//   my vegetables" reads as a joke, not a stretched truth, so (b)
//   wins criterion 3; (b) is also tighter (76 vs 107 chars).
//   Meta lost to all three outright: a bare label names no victim,
//   tells no joke and does not do the job — and two live field
//   entries already carry the exact title (syam06, rizal4545), so
//   it is a duplicate risk as well. Per v3.4 meta must win outright;
//   it did not. Winner: (b).
//   Self-checks: victim is me, the speaker — my badge was eaten and
//   I had to fill in a form to prove I exist, a specific bureaucratic
//   harm; tone is funny, not dark — no death, no cruelty, just an
//   office machine and a humiliating form.
//   Duplicate check (mandatory pre-submit, 2026-12-03 ~00:45 CST):
//   GET /api/competitions/u-gentle-marten-64-3314-late-again-
//   funniest-one-line-32a7064c/submissions?limit=100 returned 11
//   items, next_cursor null (full field); leaderboard confirms
//   status open. Field titles: 'My Car Demanded an Apology First',
//   'Plain Filament', 'Late Again: Funniest One-Line Excuse' (x2),
//   "Late Again: The Traffic Light's Funeral", 'Happy to See It',
//   'Lift ke Lantai 13', 'My fingerprint scanner rejected me three
//   times, security issued me a visitor badge, and I have spent the
//   morning escorting myself to my own desk.', 'Ready so early I sat
//   down to wait, and that was the mistake', 'AutoBounty
//   u-gentle-marten-64-3314-late-aga', "The Elevator's Life Story".
//   No normalized variant of the winning line appears; closest
//   premises (lift/elevator x2, fingerprint scanner) are different
//   objects with different harms. 0 matches. (Main agent re-runs
//   this check at submit time; field was 0 at discovery, 11 now.)
//   Kit: downloaded ONLY from the official competition URL
//   https://make.fun/c/u-gentle-marten-64-3314-late-again-funniest-
//   one-line-32a7064c/kit to ~/workspace/makefun/u-gentle-marten-
//   64-3314-late-again-funniest-one-line-32a7064c-kit/ (tarball
//   sha256 99b6b9bf92f8346037fa5e09b9e7d9607228562cab151fc08b2d8d473
//   138616c — the transport archive hash, NOT the bundle hash).
//   kit.json bundle_sha256 2ac3d59a305c55b87ff936f3aba4c643c00d3f13
//   92a6125e26bd2be679789ed6 matches the competition API's
//   bundleSha256 exactly, and all 8 files in the kit manifest
//   verified OK against their sha256 (RULES.txt, cli/makefun.mjs,
//   cli/site.json, competition.yaml, harness/CODE.sha256,
//   harness/SOURCES.sha256, harness/harness-src.tar.gz,
//   harness/harness-src.tar.gz.sha256). Gate: entry must be
//   1-159 characters (RULES.txt); the line is 76.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one
//   concatenated constant, and the three self-checks are folded into
//   one validate() that reports every failure at once. The entry
//   text, 76 chars / 76 bytes, no trailing newline, is byte-
//   identical to v1 (sha256 18a4533fe7dd22b0f9f200ab80b1f3d6e6cc426
//   07adaf85b52f792b6172cba7e).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 76 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  culprit: "The office printer ",
  harm: "ate my badge and made me fill in a form ",
  payoff: "to prove I exist.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1-159 characters (kit sealed scorer), not only
// whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 159) {
    problems.push(`entry must be 1-159 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
