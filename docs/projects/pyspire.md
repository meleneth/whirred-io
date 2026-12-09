# Pyspire

A Python animation framework for frame-centric creation. Pyspire explores how to describe an explanation as a program, rather than manually editing every visual transition.

## Animating engineering concepts

A technical animation needs to communicate causality: which files become dirty, when compilation happens, how dependencies propagate changes, or which service owns a request. Pyspire's development history includes sprite layers, event buses, chained animations, sweeps, pauseable animations, vector primitives and movement along paths.

The project uses Cairo through cairocffi for drawing; its historical rendering scripts use FFmpeg for video output. Timing controls and reusable animation primitives allow a scene to be changed through code.

## Executable examples and authored explanations

The CMake animation series explores object compilation, changes to source and header files, library compilation and test compilation. The distinction between dirty inputs and work actually performed is itself part of the visual explanation.

A later director script describes a technical animation for the [strangler-fig service migration](/articles/strangler-fig-demo), visualizing authoritative and shadow request paths and the evidence needed to distinguish observed behavior from committed effects. The script is an authored storyboard, not evidence that a finished video exists.

## Source and status

The package declares Python 3.10+, cairocffi, pytest configuration and strict mypy settings. This is an experimental framework; current rendering and test results have not been independently reproduced.

[Repository](https://github.com/meleneth/pyspire) · [Chained animations](https://github.com/meleneth/pyspire/commit/4badf08dbd0e5dd8dccfe6f145184b2d3eb7c204) · [Vector primitives and path movement](https://github.com/meleneth/pyspire/commit/8efaa92f9c794494500fef6c37a6cebc343b185a) · [Migration storyboard](https://github.com/meleneth/pyspire/commit/c397c229173d7f7dd6d56ec1496613860091d1c7)

[All projects](/projects/)
