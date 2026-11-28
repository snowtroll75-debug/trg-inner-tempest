# Inner Tempest 1.1.3

28 November 2026. One fix from the live test of 1.1.2 (`LIVE_TESTING_REPORT_1.1.2.md`), and one correction to its notes.

- **Needs TRG Prime 3.721.0,** as 1.1.2 did. The core is unchanged.
- **Install over 1.1.2.** Nothing to do by hand.

## Fixed: the start-up correction reads the stored copy

- **What 1.1.2 does at start-up:** gives every Powerful Fists and Brawler item taken before 1.1.2 the Bludgeoning default and the new *Automated* sentence.
- **The defect:** an owned ability inherits its pack entry's declarations when it is prepared. An old Powerful Fists copy therefore already reads the default once the pack index is built, and the correction passed over any copy that already read it. Its card kept the old sentence, "offers bludgeoning in place of subdual".
- **In the live test** the correction happened to run before the index was built, and both old copies were corrected. That order is not guaranteed.
- **What was never wrong:** the Strike. Bludgeoning is the default for such a character either way.
- **Now:** the correction decides from the item's stored data.

## Corrected: giving one character the old order

- **Brawler** (a feat): set `flags.trg-prime.unarmedDamage.versatileDefault` to `false` on the character's Brawler. Seen live: the question returns to "Subdual (normal)", "Bludgeoning (Versatile)".
- **Powerful Fists** (the Disciple's ability): the pack's declaration is inherited over the copy, so `false` alone does nothing. Seen live. The copy must also set `flags.trg-prime.codexInherit` to `false`. Seen live on 1.1.3: the question returns to "Subdual (normal)", "Bludgeoning (Versatile)".

## Harness

- **`verify-block3`:** 1053 checks (2 new), all green. **`mutate-block3`:** 123 mutations (1 new), all caught.
- **`verify-block7`** 231 and **`mutate-block7`** 121, all green.
- **Every other block** re-pinned to 1.1.3 / 3.721.0 and its verify file green, except Block 5 (needs the sourcebook text; not run). Their mutate files were not run again; only their version anchors changed.
- **Live verification: passed,** 28 November 2026 (`LIVE_TESTING_REPORT_1.1.3.md`): the start-up correction on characters and on an unlinked token, and everything left untested on 1.1.2. No defect in this change.
