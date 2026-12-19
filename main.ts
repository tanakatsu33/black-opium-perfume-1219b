import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Writes the make.fun entry: a Black Opium-inspired kitchen perfume recipe.
// Output: ${MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt, 1-1000 characters, no trailing newline.

// Title line: batch size and concentration.
const HEADER = "Black Opium-inspired perfume, 30.0g (15% strength)";

// Ingredient list, weighed in grams.
const INGREDIENTS =
  "Weigh on a 0.1g scale into an amber bottle: vanilla absolute 1.2g, coffee absolute (or CO2) 0.9g, jasmine absolute 0.6g, orange blossom absolute 0.5g, pear accord 0.4g, patchouli oil 0.4g, cedarwood oil 0.3g, pink pepper oil 0.2g, perfumer's alcohol (96% ethanol) 25.5g.";

// How the scent is structured (base / heart / top).
const PROFILE =
  "The 4.5g fragrance puts coffee and vanilla first, white flowers in the heart, pear and pink pepper on top, patchouli and cedar underneath.";

// Mixing order (base to top), then maceration and filtering.
const METHOD = [
  "Steps: warm thick absolutes in warm water 5 minutes. Add alcohol, then vanilla, coffee, patchouli, cedar; swirl. Add jasmine, orange blossom, pear; swirl. Add pink pepper last, cap, shake 30 seconds.",
  "Macerate 3 weeks in a cool dark cupboard, shaking daily the first week, then rest 1 week. If cloudy, chill overnight and coffee-filter into a spray bottle.",
].join("\n");

// Handling and skin-safety notes.
const SAFETY =
  "Safety: flammable; keep from flame and eyes. Patch-test a drop on the inner elbow, wait 24 hours; skip it if skin itches or reddens. Never use oils undiluted; obey IFRA limits.";

const ENTRY = [HEADER, INGREDIENTS, PROFILE, METHOD, SAFETY].join("\n");

// Check that the recipe adds up, in tenths of a gram to avoid float error:
// oils total 4.5g, which is 15% of the 30.0g batch once 25.5g alcohol is added.
const OIL_TENTHS = [12, 9, 6, 5, 4, 4, 3, 2]; // vanilla..pink pepper
const ALCOHOL_TENTHS = 255;
const oilTenths = OIL_TENTHS.reduce((sum, g) => sum + g, 0);
if (oilTenths !== 45 || oilTenths + ALCOHOL_TENTHS !== 300 || oilTenths * 100 !== 15 * 300) {
  throw new Error("Recipe weights do not add up to 4.5g oils / 30.0g total at 15%");
}

// Output spec guards.
const length = [...ENTRY].length;
if (length < 1 || length > 1000) {
  throw new Error(`Entry length ${length} is outside 1-1000 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is blank");
}
if (length !== 993) {
  throw new Error(`Entry length ${length} differs from the expected 993 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
