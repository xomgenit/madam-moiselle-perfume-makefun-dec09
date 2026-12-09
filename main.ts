// How to Make Madam Moiselle Perfume
// An original inspired-by recipe from the public notes, not the proprietary formula.
import { mkdirSync, writeFileSync } from "node:fs";

const top = "top orange/mandarin/FCF bergamot/orange blossom 30%";
const heart = "heart Turkish rose/jasmine/ylang-ylang/mimosa 40%";
const base = "base patchouli/white musk/vanilla/vetiver/tonka/opoponax 30%";
const oils = `2ml oils—${top}; ${heart}; ${base}—in 8ml perfumer's alcohol.`;
const finish = "Macerate dark 14d. Patch-test first; flammable.";
const entry = `Madam Moiselle-inspired 10ml: ${oils} ${finish}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry} (${[...entry].length} characters)`);
