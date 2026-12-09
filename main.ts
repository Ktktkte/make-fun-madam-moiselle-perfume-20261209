import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Madam Moiselle — inspired-by DIY perfume recipe.
// REVISED: draft was 421 chars, over the 280-char gate. This compact
// version is 279 chars and keeps all 14 public notes in full, with
// proportions (2x top/heart, 1x base), maceration, and a patch-test.
// Entry dir resolved from this script file, never process.cwd().
const _entryDir = dirname(fileURLToPath(import.meta.url));

const recipe =
  "Madam Moiselle: 30ml alcohol, top 2x orange, mandarin, bergamot, orange blossom; " +
  "heart 2x Turkish rose, jasmine, ylang-ylang, mimosa; base 1x patchouli, white musk, " +
  "vanilla, vetiver, tonka, opoponax. Shake, macerate 4wks dark, strain, patch-test. " +
  "Citrus to florals, warm drydown.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
