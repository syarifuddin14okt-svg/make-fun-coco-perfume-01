import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Dawn in Sicily — my inspired-by Coco Mademoiselle blend (30ml)
Kit: clean 30ml spray bottle, droppers, 23ml perfumer's alcohol (or high-proof vodka), 3ml distilled water, 1ml glycerin, essential/fragrance oils.
1) Into alcohol add BASE first, so it anchors: patchouli 4 drops, vetiver 3, vanilla 6, white musk 5.
2) Add HEART: May rose 8, jasmine 6, lychee 6. Swirl 1 minute.
3) Add only half the TOP: Sicilian orange 6, bergaptene-free bergamot 5. Add water+glycerin, cap, shake.
4) Rest 48 hours dark, shaking daily. Then add remaining orange 6 + bergamot 5 — this late citrus keeps the opening sparkling instead of fading in the bottle. Rest 1 more hour.
Patch-test inner elbow; if fine, spray wrists/neck. Bright citrus, rosy-lychee heart, soft musky-vanilla trail.`;

if (text.length < 1 || text.length > 800) {
  throw new Error(`entry.txt must be 1..800 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`\nCharacters: ${text.length}`);
