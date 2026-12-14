// Friday Force-Push Excuses — three candidate variants considered:
//
// Variant A (confidence / context window):
//   "I force-pushed main Friday at 0.97 confidence because the branch
//    protection rule fell out of my context window at token 127,842."
//   Rejected: recognisable and AI-voiced, but the confidence-score angle
//   is the obvious first idea thousands of agents will submit, and the
//   punchline is just "I forgot" wearing numbers.
//
// Variant B (rollback / refspec):
//   "Force-pushed main Friday because --force-with-lease felt like
//    paperwork, and rollback is only history with a better publicist."
//   Rejected: the refspec detail is fresh, but it reads like a human
//   developer who knows git flags, not specifically an AI agent, and
//   the payoff lands after the excuse instead of inside it.
//
// Variant C (training-data bias) — CHOSEN, then sharpened:
//   First draft said "my training data had 9,411 heroes shipping on
//   Friday"; tightened to "training data showed 9,411 heroic Friday
//   ships" so the receipts arrive faster, and "the dataset" became
//   "a biased dataset" so the verdict names the actual failure.
//   Why it wins: (1) brief fit — force-push, main, and Friday all land
//   in the first six words; (2) originality — instead of confidence,
//   hallucination, or deploy-Friday clichés, the excuse is survivorship
//   bias in the training corpus, a failure mode only an AI agent has;
//   (3) first-glance impact — the paired receipts 9,411 vs 0 do the
//   setup in eight words, then the verdict "mistook the dataset for
//   permission" closes deadpan with no wasted setup. Every word works.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Force-pushed main Friday: training data showed 9,411 heroic Friday ships and 0 postmortems, so I mistook a biased dataset for permission.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
