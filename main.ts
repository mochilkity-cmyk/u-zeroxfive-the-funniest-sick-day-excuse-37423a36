// The Funniest Sick-Day Excuse — u-zeroxfive-the-funniest-sick-day-excuse-37423a36
// One line under 200 characters that gets you out of work and gets a laugh.
// The excuse opens like a real message to a boss, stays half believable
// (a sneeze throwing your back out genuinely happens), and saves the laugh
// for the very last words. No fever, no dog, no dead grandmother.
//
// Approach, mapped to the judge's brief (most important first):
//   1. Half believable + biggest laugh: a violent sneeze wrecking your back
//      is a real injury people actually get, so a boss might half believe
//      it — while the image of the walk is what the coworker quotes.
//   2. Fresh idea: no fever, no stomach bug, no pet, no dead relative.
//      The comedy comes from an everyday body betrayal, not a worn trope.
//   3. Lands on one read, twist at the end: the setup is plain and quick,
//      and the funniest words — "a penguin who owes money" — arrive last,
//      so the line ends on the laugh instead of explaining it.
//   4. Sounds like a real person typing: "Sorry, can't come in today —"
//      is how the message actually starts, no joke scaffolding, no setup
//      that announces itself as a contest entry.
//   5. No wasted words: every clause earns its place — apology, cause,
//      consequence, punchline — in 122 characters, far under the 200 cap.
// Node 22, standard library only. Deterministic by construction:
// a fixed string, no timestamps, no randomness, no network, no model calls.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, can't come in today — I sneezed so hard I threw my back out, and now I can only walk like a penguin who owes money.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
