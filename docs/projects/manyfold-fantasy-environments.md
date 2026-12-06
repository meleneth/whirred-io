# Manyfold Fantasy Environments

An independently versioned scenery asset repository extracted from [Fairlanes](/projects/fairlanes) for consumption through [Manyfold](/projects/manyfold).

## Contents

The initial package exports six reusable prop models: oak, rock, monolith, reeds, crystal and cactus, plus a tileable moss and soil ground PNG. The prop definitions preserve authored primitives and colors. Consumers decide where to place them and how to compose their own environments.

Battlefield layout, encounter rules, progression and camera behavior remain in the game, not in the asset repository.

## Consumption

```ruby
source :environments, git: "https://github.com/meleneth/manyfold-fantasy-environments.git", ref: "main"
select "environments:oak", "environments:materials/ground"
```

Run `manyfold install`, commit the generated lockfile and pass the manifest to the Manyfold CMake asset target. Combine this package with character packs or local artwork without copying source directories.

## Status and source

The initial package is published and pinned by Fairlanes. Original artwork provenance is preserved. No public artwork redistribution license was specified by the source repository; contact the rights holder before redistribution or relicensing.

[Repository](https://github.com/meleneth/manyfold-fantasy-environments) · [Export inventory](https://github.com/meleneth/manyfold-fantasy-environments/blob/main/ManyfoldPackage.json) · [All projects](/projects/)
