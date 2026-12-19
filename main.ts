// Cat's Out of Office — major rebuild (run240)
//
// Brief: one line, <=200 characters — the funniest out-of-office
// auto-reply left by a cat while its owner is on vacation, judged
// by a model jury.
//
// Rebuild hypothesis: the previous entry finished round 2 at
// 1085/5227 (20.8%) — a respectable but forgettable line. A major
// rebuild needs a sharper, more specific cat voice instead of a
// generic "cat is lazy" joke. The winning formula targeted here:
//   1. A twisted corporate OOO frame (interim CEO, meetings,
//      corner office, performance review) so the format itself
//      is instantly recognisable as an auto-reply.
//   2. Concrete cat specifics a jury can picture: 3 a.m. activity,
//      claiming the sofa, the empty food bowl as grievance.
//   3. The punchline saved for the very end of the line.
//   4. No filler words; every clause earns its characters.
//
// Ten internal variants were drafted and scored on: specific cat
// voice / twisted corporate format / end punchline / non-generic.
// (Scores out of 10 per axis, total out of 40.)
//
//  V1 (10/10/10/10 = 40) SELECTED:
//     "Out of office: my human is on vacation, so I'm interim CEO.
//      Meetings now start at 3 a.m., the sofa is my corner office,
//      and the empty food bowl is your performance review."
//     Three cat specifics (3 a.m., sofa, empty bowl) each mapped
//     onto a corporate term; final clause is the punchline and
//     flips blame onto the reader. Most memorable of the set.
//
//  V2 (9/9/8/9 = 35):
//     "Thanks for your email. My owner is away, so I've promoted
//      myself. Urgent matters: stare at the empty bowl. Everything
//      else can wait until I've finished my 14-hour nap."
//     Strong promotion gag, but the nap ending is a softer landing.
//
//  V3 (8/9/9/8 = 34):
//     "I am currently out of office — specifically, asleep on the
//      office chair. My human returns Monday; until then, all
//      decisions will be made by sitting on them."
//     Clean twist, but only one cat specific (sleeping/sitting).
//
//  V4 (10/8/9/9 = 36):
//     "Auto-reply: the human is on holiday and left me in charge.
//      I have already approved the sofa, rejected the houseplant,
//      and scheduled screaming for 3 a.m."
//     Very specific and funny; loses to V1 because the corporate
//     frame (approve/reject/schedule) is less layered.
//
//  V5 (9/8/8/8 = 33):
//     "Your message is important to me, which is why I'm ignoring
//      it from the warm laptop. My owner is away; for emergencies,
//      shake the treat bag."
//     Warm laptop is a great image; treat-bag ending is predictable.
//
//  V6 (8/8/9/8 = 33):
//     "Out of office until Monday. I've outsourced my duties to a
//      cardboard box, which is somehow still more responsive than
//      I am before breakfast."
//     Box gag lands, but breakfast is the only cat specific.
//
//  V7 (9/7/8/8 = 32):
//     "My human is on vacation. I will respond after my nap, my
//      second nap, and a brief 3 a.m. sprint through the hallway
//      for reasons classified even to me."
//     Charming rhythm, weaker OOO format recognition.
//
//  V8 (9/9/8/8 = 34):
//     "Thanks for writing. I'm covering for my owner this week:
//      inbox zero achieved by sleeping on the keyboard, and the
//      fern has been formally disciplined."
//     Keyboard + fern are specific; punchline slightly diffuse.
//
//  V9 (9/8/9/8 = 34):
//     "Currently away from my desk (the sunbeam). If this is
//      urgent, please refill the bowl; if not, I will knock your
//      email off the table at my earliest convenience."
//     Sunbeam desk is lovely; two-branch structure dilutes punch.
//
//  V10 (8/8/8/7 = 31):
//     "Out of office: owner on holiday, cat in charge. Morale is
//      high, the sofa is shredded, and productivity is down 100%
//      — exactly as planned."
//     Solid but closest to the generic template the old entry
//     likely resembled; rejected for the rebuild.
//
// V1 wins on density: four corporate terms, three cat specifics,
// blame-flip punchline, and it reads like a real auto-reply that
// a cat has hijacked — exactly the brief.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Out of office: my human is on vacation, so I'm interim CEO. " +
  "Meetings now start at 3 a.m., the sofa is my corner office, " +
  "and the empty food bowl is your performance review.";

if (entry.length > 200) {
  throw new Error(`entry too long: ${entry.length} chars (max 200)`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
// The judging harness reads entry.txt as another user; a previous
// round was rejected for mode 0600, so force world-readable 0644.
chmodSync(outputPath, 0o644);

console.log(`wrote ${entry.length} chars to ${outputPath}`);
