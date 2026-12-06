# Manyfold Chibi Fantasy

An independently versioned modular fantasy character asset repository extracted from [Fairlanes](/projects/fairlanes) for consumption through [Manyfold](/projects/manyfold).

## Contents

Modular heads, bodies, armor, clothing, weapons and shields with independent PNG textures. The humanoid rig includes equipment sockets and five reusable animation clips, including a masked additive hit clip. The exported chibi, gear_variants and hero_details models preserve authored part transforms and bind to that rig.

The package contains artwork and reusable model definitions, not combat rules or character statistics. A consumer determines equipment selection, animation playback policy and rendering.

## Consumption

```ruby
source :chibi, git: "https://github.com/meleneth/manyfold-chibi-fantasy.git", ref: "main"
select "chibi:chibi"
```

Run `manyfold install`, commit the generated lockfile and pass the manifest to the Manyfold CMake asset target with animation enabled. Other asset repositories and local declarations can participate in the same graph.

## Status and source

The initial package is published and pinned by Fairlanes. Original artwork provenance is preserved. No public artwork redistribution license was specified by the source repository; contact the rights holder before redistribution or relicensing.

[Repository](https://github.com/meleneth/manyfold-chibi-fantasy) · [Export inventory](https://github.com/meleneth/manyfold-chibi-fantasy/blob/main/ManyfoldPackage.json) · [All projects](/projects/)
