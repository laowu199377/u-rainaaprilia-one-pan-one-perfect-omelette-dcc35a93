// One Pan, One Perfect Omelette — entry program.
//
// Writes one complete omelette recipe as plain text, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same recipe is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe. It is complete by the judge's order: exact amounts for
// the eggs, the fillings and the extras; step-by-step cooking with
// times and heat; two variation ideas; three tips for a fluffy,
// golden omelette that never turns rubbery. The technique is the
// classic French-style one — underbeat the eggs so streaks of white
// stay, stir briefly, then leave the pan still — and the tips all
// teach the same lesson: take it off the heat before it looks done.
// Both variations stay one-pan: the mushrooms reuse the same butter,
// the salmon swaps the cheese.
// 828 characters, inside the 1-1000 gate.
const LINE =
  "One-Pan Omelette — 2 eggs, 1 tbsp butter, 2 tbsp grated Gruyère, 1 tbsp chopped chives, salt and pepper. 1. Beat the eggs with a pinch of salt for 20 seconds, leaving a few streaks of white. 2. Melt the butter in an 8-inch nonstick pan over medium heat until it foams, about 1 minute. 3. Pour in the eggs and stir slowly with a spatula for 30 seconds, then leave the pan still for 30 seconds so the base sets. 4. Scatter cheese and chives over one half, fold, and slide onto a warm plate. Variations: Mushroom-thyme — sauté 3 sliced mushrooms in the butter before the eggs. Smoked salmon — fold in 30 g salmon and dill instead of cheese. Tips: 1. Pull the pan off the heat just before it looks done; it finishes on its own. 2. Keep the heat at medium — high heat turns it rubbery. 3. Warm the plate so the omelette stays golden.";

// The gate allows 1 to 1000 characters; refuse to write anything
// outside it so a bad entry can never reach the judge.
if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
