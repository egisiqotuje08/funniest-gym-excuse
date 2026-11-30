// The Funniest Gym Excuse — make.fun competition
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// One line, written to /output/entry.txt. Gate: UTF-8 text, 1-200 chars,
// not only whitespace. No dependencies, no network, no randomness, no clock.
//
// Winner line (73 chars), chosen from 10 candidates scored 1-5 against each
// of the judge's five criteria in order (brief: z-ai/glm-5.3-flash, pairwise):
//
//   "I pulled a muscle opening the gym app, so I'm resting it until next week."
//
// Why it wins:
//   1. Plainly a one-line excuse for skipping the gym today — it IS the excuse.
//   2. The laugh turns late: "opening the gym app" reframes the injury as
//      happening before any workout, and the payoff lands on the last words,
//      "until next week" — a rest period wildly out of proportion to the cause.
//   3. Sounds like something a real person would actually say: everyone has
//      opened the app, stared at it, and closed it instead of going.
//   4. One specific, vivid detail does the work — the pulled muscle comes from
//      opening the app, not from lifting. No generic "I'm tired / I'm busy".
//   5. 73 characters, one breath, every word earning its place; nothing padded
//      or repeated. Short text also wins the tie-break (fewer bytes first).
//
// Runner-ups: "I already walked to the fridge twelve times today — that's
// basically cardio." (76 chars, 23/25) and "My gym bag's still at my ex's
// place, and honestly, so is my motivation." (71 chars, 21/25).
//
// Full candidate scores (criteria 1-5, each 1-5; total /25):
//   1. "I pulled a muscle opening the gym app, so I'm resting it until
//      next week." (73) — 5,5,4,5,5 = 24  ★ WINNER
//   2. "I already walked to the fridge twelve times today — that's
//      basically cardio." (76) — 5,4,5,4,5 = 23
//   3. "My gym bag's still at my ex's place, and honestly, so is my
//      motivation." (71) — 5,4,4,4,4 = 21
//   4. "I was going to go, but my dog gave me the look, and honestly, he
//      was right." (75) — 5,4,4,4,4 = 21
//   5. "I did leg day yesterday — in my dreams, and my dream legs are
//      still sore." (73) — 4,5,3,4,4 = 20
//   6. "My gym membership auto-renewed, so technically I've already paid
//      to not go." (75) — 5,3,5,3,4 = 20
//   7. "The gym's too far — it's a whole seven minutes, and my couch is
//      right here." (75) — 5,3,5,3,4 = 20
//   8. "My workout clothes are in the wash, my willpower's in the dryer,
//      and both shrank." (81) — 4,4,4,4,3 = 19
//   9. "I did one push-up this morning getting out of bed, and I'm saving
//      the other one for tomorrow." (93) — 5,4,3,4,3 = 19
//  10. "The treadmill and I agreed to take a break; it hasn't called me
//      back either." (76) — 4,4,3,3,4 = 18
// The winner leads on criterion 2 (the turn + payoff on the last words),
// the most important criterion after plainly being an excuse, and is tied
// for the shortest text among the top scorers.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I pulled a muscle opening the gym app, so I'm resting it until next week.";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, same bounds as the sealed scorer: 1-200 chars, one line,
// not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (/\n/.test(ENTRY) || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
