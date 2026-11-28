# Inner Tempest 1.1.2

28 November 2026. Powerful Fists deal bludgeoning by default, as Graham asked.

- **Needs TRG Prime 3.721.0,** which adds the declaration this release uses. Install that first.
- **Existing characters are corrected for you** the first time the GM's client starts (below).

## Changed: Powerful Fists deal bludgeoning by default

- **Asked for:** by Graham on 28 November 2026: "in reality most characters will always choose Bludgeoning as default damage. When a character has this ability, can you please make Bludgeoning the default and Subdual the versatile option."
- **Before:** the Unarmed Strike asked "Subdual (normal)" or "Bludgeoning (Versatile)", with Subdual ticked.
- **Now:** it asks "Bludgeoning (normal)" or "Subdual (Versatile)", with Bludgeoning ticked.
- **Who:** the Disciple's **Powerful Fists**, and the **Brawler** archetype, which gives the same ability.
- **Still asked on every Strike,** so a subdual blow is one click away. Each Strike of a Flurry of Blows asks for itself.
- **The damage button** on the Unarmed Strike asks the same question (core 3.721.0). It dealt subdual and asked nothing.
- **Unchanged:** the 1d6 die, the +1 total damage per 3 BAB, magical at BAB 3, cold iron and silver at 8, adamantine at 16; Tiger and Wolf Stance's own type; Fist of Rock; metal bracers.
- **The cards** of both items say so in their *Automated* line. The printed text is as the book has it.

## Characters who already have the ability

- **At start-up,** on the acting GM's client, every Powerful Fists and Brawler item taken before 1.1.2 is given the default and the new *Automated* sentence. World actors and the unlinked tokens of every scene are covered.
- **Nothing to do by hand.** A second start writes nothing.
- **Left alone:**
  - a description someone has rewritten (the default is still added);
  - an item whose default a GM has set either way by hand.
- **Corrected in 1.1.3:** this note first said that setting `versatileDefault` to `false` gives one character the old order. That is true only of the Brawler. See `RELEASE_NOTES_1.1.3.md`.

## Harness

- **`verify-block3`:** 1051 checks (11 new), all green. **`mutate-block3`:** 122 mutations (11 new), all caught.
- **`verify-block7`:** 231 checks (3 new), all green. **`mutate-block7`:** 121 mutations (3 new), all caught.
- **Every block re-pinned to 1.1.2 / 3.721.0.** All green, except:
  - Block 5, not run: its files read the sourcebook text, which was not to hand.
  - The one known `mutate-block8` survivor (Root stacking).
- **Live verification: owed.** Nothing in this release has been tested in Foundry.
