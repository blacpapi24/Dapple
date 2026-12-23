# Dapple

One home for seven games, most made to be played on two phones.

- `index.html` – the Dapple home screen, where you pick a game.
- `hue/` – **Hugh**, a colour matching game (duel, card swap, snap match, solo streak). Source of truth used to be the HueMatchMe repo.
- `paddle/` – **Paddle Draft**, an auction draft game for two to six players. See `paddle/README-paddle-draft.md`.
- `glass/` – **Glass Half Full**, a splitting duel. Each round you both get the same object (a baguette, a fish, a pencil, a glass of lemonade…) with a random but realistic size and weight, and cut it into two halves of equal weight or length, or pour the glass exactly half full. Closest to a perfect half deals the gap in damage, Hugh-style.
- `angle/` – **What's Your Angle?**, an angle duel. Some rounds name an angle and you swing an arm round to make it; others show an angle and you guess its size. The Perfect Round mode has you draw a circle freehand, scored on roundness. Closest deals the gap in damage, Hugh-style, and there's a Solo Streak too.
- `ispy/` – **ISpy**, a photo guessing game. Each round you both snap something, say what it is and write three clues, then guess the other's photo: 10 points with no clues, 2 less per clue, 0 for a wrong last guess. Best of 5. Photos go straight from phone to phone, are never uploaded, and delete themselves ten minutes after the game (or when you tap delete).

- `murdoku/` – **Murdoku**, a whodunnit logic puzzle. Every case is a freshly generated 9×9 floor plan with differently shaped rooms (some carpeted, some outside), furniture, windows, and nine people with random names drawn from 36 hand-drawn characters. Put everyone on the map, one per row and column, using the witness statements; the killer is the one suspect alone in a room with the victim. Solo cases at three levels plus a daily case, or race a friend on two phones.
- `delve/` – **Delve**, a solo dungeon loot crawl through Greek myth: the Labyrinth, the banks of the Styx and the pit of Tartarus. Pick between two or three doors each room (fights, big foes, treasure that might bite, meetings with gods and a Sphinx, warm hearths). Battles are turn based: the foe shows what it will do next, and you choose Attack, Guard (staggers a heavy blow), Greek Fire, Frost Lance, Mend, a potion or running away. Choose a Danger from ×1 to ×10 before you go in: tougher foes, better loot. After each boss, climb out with your loot or go a depth deeper at +1 Danger; fall and you lose your bag. A depth is 5 steps long at ×1 and up to 10 at ×10, with a hearth at the fifth; from ×7 Kronos waits past each boss with an offer (`KRONOS_AT`), and Zeus with a gift. Levels (each takes more XP than the last) give points for a skill tree of Health, Armour, Melee and Magic, with a better chest every fifth level. Two finds of the same kind and rarity merge into a II, III and so on (`MERGE` holds the bonus for each rarity). Three trinket places (the third opens at level 5), 16 relics to find, tempering at camp, and an enchanting table from level 10 that runs on gems. You start by choosing which of 12 gods you were born to, or to stay mortal (`BORN` holds each bonus and power; changing later costs `REBIRTH` gems), and by picking a companion. There are 8 companions (`PETS`): each adds a small bonus, has a skill you tap in a fight without using your turn, and levels up as you win. The ones you don't have turn up in strange rooms. Saves from before this get both choices the next time they open. `FOEX` sets how steeply foes grow with Danger; it was tuned with automatic play-throughs. Delve also has an iPhone widget (kept outside this repo): `heroCode` sends the hero out as a code, and `readWon` and `takeWon` bring winnings back from a `#won=` link or a pasted code. The widget reads `BORN` and `PETS` by position, so only add to the end of them.

Each game is a self-contained page that pairs phones with a four-letter room code (PeerJS). Saved games and room codes are stored per game, so they never mix. Add Dapple to your home screen and all the games open inside the one app.

Shared files:

- `fonts/` – every font the games use, served from here instead of Google, so pages open faster and look right offline. Each page links `../fonts/fonts.css`.
- `sw.js` – keeps the games on the phone. Pages always come fresh from the site when there's a signal (after 2.5 seconds, or with no signal, the kept copy opens), so updates still arrive straight away. Fonts, icons and PeerJS come from the phone first: if one of those changes without changing its name, bump `FILES` in `sw.js`.

When you change Murdoku or Delve, bump the `BUILD` line in its page so open copies refresh themselves.

Hosted with GitHub Pages from the `main` branch root.
