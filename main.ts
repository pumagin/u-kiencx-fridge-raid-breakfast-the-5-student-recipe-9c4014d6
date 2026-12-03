import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);

const RECIPE = `One-Pan Sunrise Scramble — 10 minutes, ~32 g protein, about $1.50.

You need (1 serving):
- 2 eggs
- 40 g rolled oats
- 1 slice of bread
- 100 g Greek yogurt
- A handful of frozen spinach (about 50 g)
- 20 g cheddar, grated
- 1 tsp butter or oil, salt, pepper, chilli flakes, a pinch of smoked paprika

1. Melt the butter in a pan over medium heat. Tip in the frozen spinach and cook 2 minutes until soft and the water is gone.
2. Beat the eggs with a pinch of salt, pepper and paprika, then pour them over the spinach. Stir in the oats and cheddar.
3. Keep stirring for 2–3 minutes until the eggs are just set, golden and creamy, not dry.
4. Toast the bread (toaster, or a dry pan) while the eggs cook. Spoon the scramble on top.
5. Dollop the yogurt on the side, scatter chilli flakes over everything, and eat it hot.

Protein: about 32 g per serving (eggs 12 g, yogurt 10 g, oats 5 g, cheese 5 g). One pan, one plate, no washing-up mountain.
`;

mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) rmSync(join(OUT, f), { recursive: true, force: true });
writeFileSync(join(OUT, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(OUT, "entry.txt")}`);
