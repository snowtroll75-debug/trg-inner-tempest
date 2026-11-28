# Live testing report: Inner Tempest 1.1.3 with TRG Prime 3.721.0

28 November 2026. Tested in Graham's "Test" world (Foundry 14.367), in Chrome: Testing Dude (GM) at localhost:30000 and PC Tester (player) at 127.0.0.1:30000. Every actor, token, combat and chat card made for the test was deleted afterwards; the world is back to its 15 actors and the scene to its 10 tokens.

**Result:** 1.1.3's fix works, and everything left untested on 1.1.2 now passes. No defect was found in the Powerful Fists change. Two things outside it were noticed and are listed for Graham at the end.

The test Disciple had Powerful Fists, Flurry of Blows, Inner Discipline and the core Unarmed Strike, with BAB raised to 6 so that Strikes land (which also shows "Powerful Fists +2").

## 1.1.3's fix: the start-up correction

Copies were made as 1.1.1 had them, after the pack index was built, so each already read the default through inheritance. This is the case 1.1.2 passed over. The world was then reloaded.

- **Powerful Fists on a character:** stored copy given the default and the new sentence.
- **Brawler on a character:** the same.
- **Powerful Fists and Brawler on an unlinked token's own copy:** the same, for each of the copies on the token.
- **A copy opted out by hand** (below): not rewritten.

## What was untested on 1.1.2

**Flurry of Blows that hits, with Disciplined Flurry**
- Disciplined Flurry was asked first and answered Yes. The target was asked once.
- The type was asked on each of the three Strikes, Bludgeoning ticked each time. The second was changed to Subdual.
- Three hits: "15 Bludgeoning damage (4d6 + 2)", "9 Subdual damage (2d6 + 2)", "18 Bludgeoning damage (4d6 + 2)".
- One critical injury, on the Bludgeoning table; the later critical printed "only one critical injury".

**Tiger Stance and Wolf Stance**
- Tiger: the Strike asked no type and dealt Slashing, with the injury on the Slashing table. The damage button also asked nothing and dealt Slashing.
- Wolf: the Strike asked no type and dealt Piercing.

**Fist of Rock** (drunk by the Disciple)
- The Strike asked no type and dealt Bludgeoning. The damage button the same.

**Metal bracers** (equipped)
- The Strike asked no type and dealt Bludgeoning, as a gauntlet attack.
- The damage button: see "Noticed", 1.

**A held blow** (Kensai's Black Lotus form, in an encounter)
- The Strike asked the type, Bludgeoning ticked, and was left as it stood. A minor critical was held.
- At the start of the target's turn, Land the blow asked nothing and dealt "12 Bludgeoning damage (3d6 + 2)", with the injury on the Bludgeoning table.

**A player's client** (PC Tester, owner of the Disciple, from the sheet's own buttons)
- The damage button: the same question, Bludgeoning ticked; "8 Bludgeoning damage".
- The Attack button: the same question. With Subdual chosen, a deadly critical: the injury on the Subdual table and "19 Subdual damage (5d6 + 2)".
- The card of Powerful Fists shows the new sentence.

**Giving one Disciple the old order**
- A Powerful Fists copy with `versatileDefault: false` and `codexInherit: false`: the question reads "Subdual (normal)", ticked, then "Bludgeoning (Versatile)". The start-up correction left it alone.

## Noticed, outside this change

1. **Metal bracers and the damage button.** With metal bracers on, the Strike is a gauntlet attack and asks nothing. The Unarmed Strike's own damage button does not read the bracers: it still asks, with Bludgeoning ticked and Subdual offered. Before 3.721.0 the same button dealt Subdual in bracers, so the default is now the right one, but Subdual should not be on offer there. This is an older gap in the button, not made by this change. Not fixed; for Graham to rule.
2. **No Use button for an alchemical elixir.** The sheet's consumable row for Fist of Rock has no Use button (the row gives one to non-alchemical consumables only). I drank it by calling the system's own use workflow. I did not look for another route on the sheet, so this may be intended.

## Explained afterwards

- Twice, after a reload, the unlinked test token's own item list read as empty; on a later reload the same copies were all there, and all corrected.
- **Cause:** not this change. Two or more items created in one call on an unlinked token with no changes of its own are not sent back by the server until the next change to that token. My test made the two old copies in one call. Reproduced with plain gear items; nothing is lost. See `unlinked-token-batch-create-finding.md` in the project.

## Not tested

- Steel Viper's half damage on a miss, which lands through the same held-blow path.
- A Monastic weapon in a Flurry beside the fists.
