# Fairlanes

C++20 autobattler with autonomous parties, skill observation, combat, loot and progression. What began as a terminal experiment now serves as a test bed for deterministic simulation, graphical presentation and reusable game-development infrastructure.

## Simulation and presentation

EnTT owns entity state, SML state machines model transitions, and committed events drive presentation. Combat simulation and graphical playback operate on different clocks: the battlefield and inspection portrait share an evaluated skeletal pose without making combat resolution dependent on frame rate.

The desktop and Android graphical clients use modular 3D characters, equipment attachments, textures and Ozz skeletal animation. Inspection retains a dead actor's pose after battlefield retirement until selection changes, rather than tying portrait lifetime to encounter membership.

## From a game to an asset ecosystem

Fairlanes was the original consumer of [Manyfold](/projects/manyfold), an extraction of the game's asset authoring and compilation infrastructure.

The integration replaces game-local OBJ reading, atlas packing, animation authoring, rig serialization and native rig compilation with shared Manyfold facilities. Battlefield declarations live alongside source artwork. The build decodes textures to RGBA8 ahead of time and embeds cooked assets as ELF objects rather than compiling enormous C++ byte initializers. Android cross-builds use a native host cooker.

The next step was to extract the reusable artwork itself into two independent Git repositories:

- [Manyfold Chibi Fantasy](/projects/manyfold-chibi-fantasy): modular characters, equipment, painted textures, a socketed humanoid rig and five reusable animation clips.
- [Manyfold Fantasy Environments](/projects/manyfold-fantasy-environments): six reusable scenery props and a tileable ground texture.

Fairlanes now consumes both repositories alongside its own local battlefield assets:

```ruby
source :chibi,
  git: "https://github.com/meleneth/manyfold-chibi-fantasy.git",
  ref: "main"

source :environments,
  git: "https://github.com/meleneth/manyfold-fantasy-environments.git",
  ref: "main"

source :local, path: "assets/mobile", package: :fairlanes

select "local:battlefield"
```

The committed lockfile pins both repositories to immutable revisions. The selected battlefield closure spans all three asset sources. Extracted source copies have been removed from Fairlanes, while existing model, atlas, material, rig and playback interfaces are preserved.

Fairlanes retains combat roles, playback policy, actor lifetimes, equipment decisions and scene placement. Those are game semantics, not asset compiler responsibilities.

The practical result is that another game can import the character or scenery packages without depending on Fairlanes. The game that motivated the tooling is now a consumer of the same asset ecosystem.

## Status and source

Development project. The locked asset migration and SDK revision tracking are published on main. GitLab CI provisioning includes an explicit asset installation step. Desktop and Android visual parity after the migration is not independently verified here.

[Repository](https://github.com/meleneth/fairlanes) · [Asset migration commit](https://github.com/meleneth/fairlanes/commit/5223276a062aceb3c2dd48582d676a74fbba46ab) · [Manifest](https://github.com/meleneth/fairlanes/blob/main/Manyfoldfile) · [All projects](/projects/)
