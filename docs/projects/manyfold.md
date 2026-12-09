# Manyfold

This started with a fairly ordinary irritation: why was my game doing work at runtime that I could do once at build time? It escalated into an asset compiler, and then into something considerably more fun: what if game artwork could be a dependency, in much the same way a library is?

The idea of reusable packages of creative material, inspired by Strudel, made the next step irresistible. Rather than inventing a hypothetical ecosystem, I started taking apart my own games. Fairlanes became both the first customer and a source of reusable character, creature and environment packages.

Manyfold is the result: declarative offline asset compilation and Git-backed asset packages, with Linux-native tooling and Linux and Android runtime targets.

## Author once, cook for the target

Ruby declarations describe meshes, textures, models, skeletons, animation clips and asset sets. Source artwork remains independently versioned in ordinary files. A typed dependency graph validates references and computes the closure of selected assets before compilation.

Manyfold provides OBJ reading, deterministic atlas packing, native Ozz rig compilation, typed C++ indices and runtime readers over immutable embedded bytes. Cooked data can be packaged directly as target ELF objects using LLVM objcopy, avoiding large generated C++ initializers. Fairlanes uses this pipeline to embed RGBA8 battlefield textures and upload them without runtime PNG decoding.

## Git repositories as asset dependencies

A package declares a stable identity, exported typed assets, dependencies, licensing and provenance in `ManyfoldPackage.json`. Package identity is independent of the consumer's alias and checkout location.

A consumer can combine Git repositories with its own local artwork:

```ruby
# Manyfoldfile
source :chibi, git: "https://github.com/meleneth/manyfold-chibi-fantasy.git", ref: "main"
source :environments, git: "https://github.com/meleneth/manyfold-fantasy-environments.git", ref: "main"
source :local, path: "assets", package: :my_game
select "chibi:chibi", "environments:oak"
```

```sh
manyfold install
manyfold list
manyfold update chibi
manyfold override chibi ../manyfold-chibi-fantasy
```

Commit the generated lockfile to pin immutable Git revisions, including transitive dependencies. Installed asset sources work offline. Updates are explicit; local overrides allow artists to edit a live checkout without changing the lock. Reproducible mode rejects modified or differently pinned overrides.

The resolver builds one typed graph, rejects duplicate identities, ambiguous or unexported references and dependency cycles, and preserves repository-local path boundaries. Ruby declarations are trusted build-time code, not a sandbox.

## CMake-native integration

```cmake
find_package(Manyfold CONFIG REQUIRED)
manyfold_add_library(
  TARGET game_assets
  MANIFEST "${CMAKE_CURRENT_SOURCE_DIR}/Manyfoldfile"
  ANIMATION
)
target_link_libraries(my_game PRIVATE game_assets)
get_target_property(bundle game_assets MANYFOLD_BUNDLE)
manyfold_embed(TARGET my_game INPUT "${bundle}" NAME game_asset_bytes
  PRODUCER game_assets_cook)
```

Install dependencies before configuring. The build tracks manifest changes, declared source inventories and local overrides. Edits recook the relevant producer; additions, removals and renames trigger reconfiguration. An unchanged build does not recook. Independent bundles provide independent producer granularity. The original single-directory API remains supported.

Repository resolution belongs to the build, not the game runtime.

## Real asset packages

- [Manyfold Chibi Fantasy](/projects/manyfold-chibi-fantasy): character construction kit with reusable skeletal animation.
- [Manyfold Fantasy Environments](/projects/manyfold-fantasy-environments): scenery primitives and ground material.

The character and environment packages originated in [Fairlanes](/projects/fairlanes), which now consumes both through a committed lockfile and a local battlefield asset closure. Separating reusable content from game-specific composition makes future games consumers of the same art and toolchain rather than owners of copied asset pipelines.

A third package, [Manyfold Fantasy Creatures](/projects/manyfold-fantasy-creatures), uses shared character meshes through a transitive dependency on Chibi Fantasy.

## Status and source

Repository resolution, manifest-driven CMake cooking and concurrent cache installation coverage are published. The project remains in development; XCF extraction, renderer-specific decoding and resource residency are documented as deferred. Asset licensing is separate from the toolchain.

[Repository](https://github.com/meleneth/manyfold) · [Asset repository documentation](https://github.com/meleneth/manyfold/blob/main/docs/asset-repositories.md) · [Resolver commit](https://github.com/meleneth/manyfold/commit/d1ced80ac) · [All projects](/projects/)
