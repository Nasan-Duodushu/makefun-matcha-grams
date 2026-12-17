// The Perfect Iced Matcha Latte in Grams — recipe under 500 chars.
// Angle: exact grams, a named whisk motion, and the ratio tip that
// explains why the numbers work, instead of vague "add milk to taste".

import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "Whisk 4g ceremonial matcha with 60g water at 75C in a fast W for 20 seconds, until glossy with fine foam.",
  "Fill a 350ml glass with 120g ice, pour in 170g cold milk and 10g honey syrup, stir once.",
  "Float the matcha over the back of a spoon so it layers green over white.",
  "Tip: 1:15 matcha-to-water at 75C stays vivid and sweet; boiling water scalds it bitter and dull.",
];
const recipe = steps.join(" ");

if (recipe.length > 500) throw new Error(`too long: ${recipe.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length, recipe);
