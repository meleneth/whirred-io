# Pyspire

A Python animation framework for frame-centric creation. Pyspire explores how to describe an explanation as a program, rather than manually editing every visual transition.

## Animating engineering concepts

A technical animation needs to communicate causality: which files become dirty, when compilation happens, how dependencies propagate changes, or which service owns a request. Pyspire's development history includes sprite layers, event buses, chained animations, sweeps, pauseable animations, vector primitives and movement along paths.

The project uses Cairo through cairocffi for drawing; its historical rendering scripts use FFmpeg for video output. Timing controls and reusable animation primitives allow a scene to be changed through code.

## Draw the rest of the owl

The [September 7, 2025 commit titled “Draw the rest of the owl”](https://github.com/meleneth/pyspire/commit/a31815157919aef5815143d234de521d0a090051) is a particularly revealing moment in the project. The joke normally describes an impossible leap from two simple circles to a finished drawing. Here the preceding work had made that leap expressible.

The change is confined to the scene script, `cmake_animation/cmake_grinding.py`. It replaces unfinished callbacks and a list of intended actions with a complete event-driven sequence: the compiler contacts a source sprite, a compilation sweep starts and pauses, the source contacts a header, the header completes its own sweep and signals the source to resume, and the sequence proceeds to the next source and eventually the program. The final animation emits `animation.done`.

No new rendering primitive or animation-engine mechanism was needed in that commit. The scene is assembled from the existing vocabulary of sprites, bumps, sweeps, timed events and completion callbacks. Those primitives carry the mechanics; the script expresses the choreography.

That is the profound part: the difficult work of designing the abstractions had already been done, and the remaining work had become composition. The same small vocabulary could express a substantially more elaborate sequence without requiring another round of infrastructure development. The commit is a concrete example of why building the right primitives can change the difficulty of the problem itself.

The scene is a visual metaphor for compilation, not a literal trace of compiler execution. The commit demonstrates the expressiveness of the animation API, not the accuracy of every detail of the metaphor.

## Executable examples and authored explanations

The CMake animation series explores object compilation, changes to source and header files, library compilation and test compilation. The distinction between dirty inputs and work actually performed is itself part of the visual explanation.

A later director script describes a technical animation for the [strangler-fig service migration](/articles/strangler-fig-demo), visualizing authoritative and shadow request paths and the evidence needed to distinguish observed behavior from committed effects. The script is an authored storyboard, not evidence that a finished video exists.

## Source and status

The package declares Python 3.10+, cairocffi, pytest configuration and strict mypy settings. This is an experimental framework; current rendering and test results have not been independently reproduced.

[Repository](https://github.com/meleneth/pyspire) · [Chained animations](https://github.com/meleneth/pyspire/commit/4badf08dbd0e5dd8dccfe6f145184b2d3eb7c204) · [Vector primitives and path movement](https://github.com/meleneth/pyspire/commit/8efaa92f9c794494500fef6c37a6cebc343b185a) · [Migration storyboard](https://github.com/meleneth/pyspire/commit/c397c229173d7f7dd6d56ec1496613860091d1c7)

[All projects](/projects/)
