# Finding: a batch of items or effects on a fresh unlinked token is not sent back after a reload

28 November 2026. Found while live-testing Inner Tempest 1.1.3 and traced in Graham's "Test" world (Foundry 14.367, TRG Prime 3.721.0), as Testing Dude (GM). Every test actor and token was deleted afterwards.

## Summary

- It has nothing to do with Powerful Fists or the start-up correction. It reproduces with plain gear items and with nothing of Inner Tempest involved.
- **Trigger:** two or more items, or two or more effects, created in one call on an unlinked token that has no changes of its own yet.
- **Effect:** the client that made them shows them, but the server then reports the token as having no changes of its own at all. After a reload the token shows none of them.
- **Nothing is lost.** The next change of any kind to that token's actor brings them all back.
- **Where it comes from:** no TRG Prime or module code wrote to the token during the call, so I believe this is Foundry's own handling. I could not read Foundry's server code to confirm it.

## What I ran

Each case used a new NPC and a new unlinked token. "Server" is a fresh read of the scene from the server straight after the call.

| Case | What was created | Server afterwards |
|---|---|---|
| One item | 1 gear item | the item |
| Two items, two calls | 1 gear item, then 1 more | both items |
| Two items, one call | 2 gear items | no changes at all for the token |
| Three items, one call | 3 gear items | no changes at all |
| Two effects, one call | 2 effects | no changes at all |
| Token already changed (one item first) | then 2 gear items in one call | all three items |
| Token already changed (own name first) | then 2 gear items in one call | both items |
| Linked actor | 2 gear items in one call | both items |

Recovery, on the "two items, one call" token:
- Server before: no changes at all.
- After renaming the token's actor: both items are back, with the name.
- After adding one more item: all three.

While the token was in that state, these hooks did not fire: `preUpdateToken`, `updateToken`, `updateScene`, or any ActorDelta create, update or delete. Only `createItem` fired, once per item.

## Why it looked unexplained in the 1.1.3 test

My test put an old Powerful Fists and an old Brawler on a fresh unlinked token in one call. After each reload the token read as empty. Later I renamed the token's actor for another check, and on the next reload all the copies were there, and had been corrected by the start-up pass.

## Where the system could meet it in play

Not tested through a real action. The core creates items and effects in batches in many places, for example a grant that adds several abilities at once, or a spell that lays several effect rows on a target. If that is the first change ever made to an unlinked creature's token:
- during the session everything looks right;
- after a reload the token shows none of them, until something else changes on that token (damage, a condition, an edit);
- a grant pressed again in that window could then appear twice once the first set returns.

A token that has taken any change before (damage, a renamed copy, one item) is not affected.

## Options, for Graham to decide

1. Leave it, as a known Foundry behaviour.
2. Confirm it through one real action (a multi-effect spell on a fresh unlinked creature, then reload), so the exposure is known and not assumed.
3. Guard it in the core: before a batch create on an unlinked token with no changes of its own, make the first row alone and the rest after it.
4. Report it to Foundry, with the table above.
