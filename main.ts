import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Dawn in Sicily — inspired-by Coco Mademoiselle (30ml)
Kit: 30ml spray bottle, droppers, 23ml perfumer's alcohol (or high-proof vodka), 3ml distilled water, 1ml glycerin, oils.
1) BASE into alcohol first, to anchor: patchouli 3 drops, vetiver 3, vanilla 5, white musk 6 — clean, not muddy/sweet.
2) HEART: May rose 8, jasmine 6, lychee 5 (rose leads; lychee lifts). Swirl 1 min.
3) Half the TOP: Sicilian orange 6, bergaptene-free bergamot 5. Add water+glycerin, cap, shake.
4) Rest 48h dark, shake daily. Add remaining orange 6 + bergamot 5 — late citrus keeps the opening sparkling. Rest 1h.
Patch-test inner elbow; spray wrists/neck. Bright citrus, rosy-lychee heart, soft musky-vanilla trail.`;

if (text.length < 1 || text.length > 800) {
  throw new Error(`entry.txt must be 1..800 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`\nCharacters: ${text.length}`);
