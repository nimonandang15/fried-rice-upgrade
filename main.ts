import { mkdirSync, writeFileSync } from "node:fs";

// Sambal Matah Salted-Egg Fried Rice — one bowl of day-old rice,
// lifted the Balinese way: raw sambal matah, salted egg, kecap manis.
const RECIPE = `Sambal Matah Salted-Egg Fried Rice

Rice: 300g cold day-old rice, clumps broken.
Sauce: 1 tbsp kecap manis, 1 tsp soy, 1 tsp fish sauce, 1/2 tsp sugar.
Protein: 1 salted duck egg, yolk mashed, white diced; 80g diced chicken.
Veg: 60g sliced beans; 2 spring onions, sliced.
Egg: 1 egg, beaten, pinch of salt.
Aromatics: 3 shallots, 2 garlic, 1 chilli, 1 lemongrass, sliced fine; 1 tbsp lime juice; 1 tbsp coconut oil.

1. Wok high till smoking, 1 min; swirl in oil.
2. Fry chicken 2 min till golden; push aside.
3. Aromatics in; fry 30 sec till fragrant.
4. Egg in; scramble 20 sec into ribbons.
5. Rice, sauce; toss hard 2 min, press to the wok.
6. Beans, onions, salted egg, lime; toss 30 sec. Serve

Variations: (1) Prawns for chicken, plus tamarind. (2) Veggie: crispy tempeh, fried egg on top.

Tips: (1) Cold day-old rice only — warm rice clumps. (2) Wok ripping hot, rice moving, so it kisses the metal for smoky wok hei. (3) Sauce first, lime last: sauce dries, lime stays bright, never soggy`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
