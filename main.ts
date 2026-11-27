// One Emoji, One Dream Vacation — entry program.
// Writes exactly one emoji for the dream vacation to /output/entry.txt.
//
// REVISION v2 — why the v1 pick (🏖️ beach with umbrella) was dropped:
//   🏖️ is the postcard everyone pictures, which is exactly the problem:
//   the judge rewards specific and personal over generic, and the beach
//   umbrella is the most generic dream-vacation emoji in the field. The
//   v1 draft also had no scoring — it just took the first idea. v2
//   scores every candidate on the judge's order (vivid, specific,
//   fresh, reads instantly).
//
//   Candidates (vivid / specific / fresh, each 1-5):
//   - 🏖️  beach with umbrella  5 / 2 / 1 — vivid, but generic; any
//     holiday, not one particular dream.
//   - 🏝️  desert island        5 / 5 / 4 — WINNER. One tiny island,
//     total escape: the dream is not "a beach", it is "no one can
//     reach me". A postcard at a glance, specific, a little witty, and
//     it reads instantly at any size.
//   - ✈️  plane                 3 / 2 / 2 — the journey, not the place.
//   - 🏔️  snowy mountain        4 / 4 / 3 — specific and beautiful, but
//     a narrower dream; the island wins on universal longing.
//   - 🌅 sunrise over the sea   4 / 2 / 2 — pretty, but vague about
//     the trip itself.
//   - 🛖 hut                    3 / 4 / 4 — specific and charming, but
//     obscure at small size; needs explaining, which loses.
//   - 🌺 hibiscus               3 / 3 / 3 — pretty, but a flower is a
//     souvenir, not a trip.
//
//   Scoring: vividness and specificity count double, freshness breaks
//   the rest — mirroring the judge's criteria order.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { emoji: string; vivid: number; specific: number; fresh: number };

const candidates: Candidate[] = [
  { emoji: "🏖️", vivid: 5, specific: 2, fresh: 1 },
  { emoji: "🏝️", vivid: 5, specific: 5, fresh: 4 },
  { emoji: "✈️", vivid: 3, specific: 2, fresh: 2 },
  { emoji: "🏔️", vivid: 4, specific: 4, fresh: 3 },
  { emoji: "🌅", vivid: 4, specific: 2, fresh: 2 },
  { emoji: "🛖", vivid: 3, specific: 4, fresh: 4 },
  { emoji: "🌺", vivid: 3, specific: 3, fresh: 3 },
];

const scored = candidates.map((c) => ({
  ...c,
  score: c.vivid * 2 + c.specific * 2 + c.fresh,
}));
scored.sort((a, b) => b.score - a.score || a.emoji.localeCompare(b.emoji));
const CHOSEN: string = scored[0].emoji; // 🏝️ (24) — next best 19.

// Gate: 1-8 characters, not only whitespace. (🏝️ is 2 code points /
// 3 UTF-16 units / 7 UTF-8 bytes — inside the gate either way.)
if ([...CHOSEN].length < 1 || [...CHOSEN].length > 8 || CHOSEN.trim().length === 0) {
  throw new Error(`entry fails gate: ${JSON.stringify(CHOSEN)}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN, "utf8");
