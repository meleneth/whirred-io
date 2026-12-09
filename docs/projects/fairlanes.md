# Fairlanes

One day, a Field Mouse thumped me. That part is still true.

Fairlanes is a C++20 fantasy autobattler about developing autonomous adventuring parties. Characters learn from the creatures they fight, acquire and specialize equipment, explore increasingly difficult towers, and participate in a shared production economy. What began as a Progress Quest-like terminal experiment has grown into a game with a substantial simulation engine, a deterministic combat research environment, and graphical clients for desktop and Android.

The Field Mouse is a useful reminder of what makes this project fun: I can write the rules of a world and still be surprised by what happens in it. I don't want to script every interesting outcome. I want to give the creatures and adventurers enough interesting things to do that the outcomes become worth watching.

That also makes designing the game a rather different problem from implementing its engine. Having a pile of perfectly functional mechanics doesn't mean you have a game. The fun begins when they start making demands of one another.

## Turning mechanics into a game

The major progression effort before the Android work was a shift from building individual mechanics to composing them into a coherent gameplay journey. Skills, equipment, monster behavior, status effects, recruitment and the economy already supplied the ingredients; the Origin progression work began giving them a meaningful order, purpose and relationship.

The early Woodland and Plains encounters are designed as lessons rather than merely increasing stat checks. Woodland introduces single opponents, mixed-speed groups and heavy hitters. Floor seven introduces the Antler Stag as a teacher of Brace; floor eight presents direct physical attacks against which that skill can be used. Floor nine opens Plains, where a guaranteed cape reward makes visiting another biome worthwhile. Later, the Bristle Boar demonstrates projectile Cover, and Woodland's floor-50 Honey Badger introduces a different problem: periodic Dire Bleed bypasses the protection offered by Brace.

Here's a lovely little trap for a game designer: teaching the player a defensive skill does not mean equipping it is a good idea. In the documented floor-ten experiment, two offensive characters won all eight seeds, while replacing one character's attack with Brace won only two. Brace mitigates individual hits, but sacrificing half the party's damage can extend the fight enough to make the overall outcome worse. That is an example of the game producing strategic tradeoffs from interacting mechanics, rather than declaring a prescribed solution.

The larger progression design connects those encounter lessons to recruitment, character development, equipment acquisition, cross-biome exploration, farming and production. The aim is a world in which the player can respond to a difficulty by changing strategy, learning from another creature, developing equipment or redirecting a party's activity, rather than simply waiting for bigger numbers.

The early authored encounters and their regression baselines are documented in the [Origin Woodland progression slice](https://github.com/meleneth/fairlanes/blob/main/docs/origin-woodland-slice.md). The five towers have playable generated fallback patterns, but a complete handcrafted teaching and balance progression remains ongoing design work.

## Characters learn from the world

Fairlanes is classless by design. A character's role emerges from their level, equipment, armor affinity, learned skills, equipped skills, and combat strategy rather than a predetermined class or recruitment origin.

Monsters are teachers as well as opponents. Characters witness enemy abilities and use Observe to learn them, with successful learning retained through victory. Each character has a dedicated Observe slot and four normal skill slots. The account's Libram and Bestiary track discoveries, while each character maintains their own Grimoire and learning history. A forgotten skill is not simply unlocked again from a menu: the game can locate an accessible enemy teacher and send the party back to learn it.

Advanced skills can require extended Study after observation. Equipment and skill choices can consequently turn otherwise equivalent characters into very different combatants.

Combat uses active-time battle (ATB) scheduling, timed actions, conditional monster behavior, status effects such as Poison, Freeze and Dire Bleed, and combinations of abilities. Adrenaline and Reflexes are independent character resources that skills explicitly generate, spend or scale from. Potions consume inventory and an ordinary action opportunity; flasks modify effective stats over simulated world time, including across encounters.

## Autonomous parties and progression

The simulation supports eight accounts with multiple parties. Characters belong to accounts rather than parties, preserving their identity, equipment, experience, skills and profession expertise when reassigned. Transfers requested during combat commit at safe encounter boundaries.

The Origin progression spans five 100-floor towers: Woodland, Plains, Murky Swamp, Caves and Desert. Each party owns its own unlocks, frontier, farming destination and recovery history. Clearing floor nine unlocks the next biome; recruitment opportunities give reasons to continue developing earlier towers.

Autoplay is a bounded strategic controller layered over the normal party lifecycle. It balances progression across unlocked towers, claims legal recruitment opportunities, retries failed encounters, retreats to farm victories when necessary, and returns to challenge the frontier. Manual control disables those strategic decisions without replacing the underlying simulation.

Experience is awarded to eligible living encounter participants on victory. Encounter construction, town recovery, loot, gearing, recruitment and progression are interconnected systems, not a single scripted leveling loop.

## An economy beyond combat

Parties can be assigned to gathering, crafting, targeted farming or skill study instead of advancing their tower frontier. Character-owned expertise and an account-owned material economy allow one party's work to support another.

The implemented production systems include Herbalism, Mining, Scavenging, Alchemy, Smithing, Leatherworking and Tailoring, as well as extended skill Study. Materials and recipes are declared in Ruby; gathering depends on real biome access. Crafted equipment retains provenance, and autonomous equipment objectives evaluate meaningful upgrades against compatible characters, material availability and production costs.

Production operations commit their inputs atomically, and successful completion deposits its output exactly once. Goods remain in account inventory until explicitly distributed. Autonomous production respects manual assignments.

This gives progression another dimension: fighting is not the only useful thing a party can do with its time.

## Simulation architecture

Fairlanes is built around three complementary abstractions:

- **EnTT ECS** owns entity and component state.
- **Boost.Ext SML** state machines express party lifecycle and other explicit transitions.
- **Seerin and eventpp** provide active-time combat scheduling and typed event distribution.

The combat spine is:

```text
Beat -> PartyTick -> ATB -> BecameActive -> skill scheduling -> FinishedTurn
```

Logical simulation time is independent of presentation pacing. The engine owns gameplay authority; clients project its state and observe committed facts. Contexts expose narrow scopes of authority, with RAII-managed event subscriptions and explicit lifetime boundaries.

There is one world owner, `GrandCentral`, but ordinary gameplay and presentation code do not get to name it. An architecture check enforces that boundary and prevents terminal dependencies from leaking into the engine and regression code.

The extracted `Fairlanes::Engine` target supports standalone headless simulation. The terminal frontend, graphical presentation and regression instrumentation are distinct consumers rather than prerequisites of gameplay.

Ruby content declarations generate native game definitions for skills, monsters, encounters, materials, recipes and other content. Stable identities and generation-time validation keep content evolution from silently changing established identifiers or introducing broken references.

## Deterministic combat research

Fairlanes is also an instrument for studying its own gameplay. The headless combat regression runner executes the production simulation without sleeping or rendering. Ruby-authored fixtures specify initial conditions, seeds, skill loadouts, encounter sequences and semantic assertions.

Experiments can compare paired variants across identical seeds, measuring outcomes, damage, survival, status effects, effective stats and simulated duration. A balance observation is deliberately distinguished from a correctness failure: an unexpected win rate is not automatically an engine defect.

Recordings preserve deterministic inputs, ordered events, logical timestamps and outcomes. The terminal client can replay a recorded fight at different wall-clock speeds, re-simulating it and reporting the first divergence. Presentation randomness is separate from gameplay randomness.

This makes questions such as whether a defensive skill was learned, whether a protective effect intercepted an attack, or whether a bleed applied and expired correctly reproducible engineering experiments rather than anecdotes from a play session.

The project also separates accepted game design from implementation and exploratory balance proposals. Its canonical design documents explicitly distinguish implemented, planned and unresolved behavior.

## From terminal to 3D

The original FTXUI client provides account and party views, combat logs, character inspection, discovery references and a console. The SDL graphical clients bring the same underlying game to desktop and Android with modular 3D characters, equipment attachments, textured environments, spell effects and Ozz skeletal animation.

Combat and animation operate on different clocks. The battlefield and inspection portrait share an evaluated skeletal pose; fractional presentation sampling, animation layers and markers do not make combat depend on rendered frame count. Committed gameplay events drive actor and equipment lifecycles. Inspection can retain a dead actor's pose independently of battlefield membership.

The graphical work is an extension of the simulation, not a replacement for it.

## Reusable infrastructure

Fairlanes has also become a proving ground for tooling that can outlive the game.

[Manyfold](/projects/manyfold) originated in its model, texture and animation pipeline. The integration replaces game-local OBJ reading, atlas packing, rig serialization and native rig compilation with reusable asset tooling. Textures are cooked to RGBA8 ahead of time, cooked assets can be embedded as ELF objects, and Android cross-builds use a native host cooker.

The game also motivated independently reusable asset packages, including [Manyfold Chibi Fantasy](/projects/manyfold-chibi-fantasy) for modular characters, equipment and animation, and [Manyfold Fantasy Environments](/projects/manyfold-fantasy-environments) for scenery and ground textures. Git-backed asset sources are pinned by a lockfile and composed with game-local declarations.

Fairlanes retains ownership of combat roles, equipment decisions, actor lifetimes, playback policy and scene placement. The compiler and asset packages supply reusable capabilities without acquiring game semantics.

## Status and source

Fairlanes is an active development project. The core simulation, Origin progression, skill discovery, initial production economy, headless regression tooling and graphical presentation are implemented. Encounter design and balance continue to evolve; disk save/load remains planned, and the broader raid and achievement designs should not be mistaken for completed features. Desktop and Android visual parity following the asset migration has not been independently verified here.

[Repository](https://github.com/meleneth/fairlanes) · [Technical documentation](https://meleneth.github.io/fairlanes/) · [Canonical game design](https://github.com/meleneth/fairlanes/tree/main/design) · [Party progression](https://github.com/meleneth/fairlanes/blob/main/docs/party-progression.md) · [Combat regression](https://github.com/meleneth/fairlanes/blob/main/docs/combat-regression.md) · [All projects](/projects/)
