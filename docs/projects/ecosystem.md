# How the projects fit together

One of my favorite things about building software is when a problem stops belonging to the project that introduced it. A game needs an asset compiler; the compiler makes reusable artwork practical; a project generator needs to understand build files, so it acquires a parser. Each extraction makes the next experiment a little cheaper.

The interesting thing isn't the number of repositories. It's what becomes possible when the pieces can be used independently.

## Implemented relationships

Arrows point from a consumer to a dependency, not from a project to its historical origin.

```mermaid
flowchart TD
    Feral --> Cast["CMake::AST (Cast)"]
    Fairlanes --> Manyfold
    Fairlanes --> Chibi["Manyfold Chibi Fantasy"]
    Fairlanes --> Environments["Manyfold Fantasy Environments"]
    Creatures["Manyfold Fantasy Creatures"] --> Chibi
    RetroUI["RetroUI Marlinspike"] --> Marlinspike
```

- [Fairlanes](/projects/fairlanes) motivated the extraction of [Manyfold](/projects/manyfold), which compiles artwork and animations ahead of time. The game retains ownership of simulation and presentation policy.
- [Chibi Fantasy](/projects/manyfold-chibi-fantasy), [Fantasy Environments](/projects/manyfold-fantasy-environments) and [Fantasy Creatures](/projects/manyfold-fantasy-creatures) separate reusable artwork from game-specific composition. The creature package references shared character assets.
- [Feral](/projects/feral) uses [Cast](/projects/cmake-ast) to make structural changes to build files. Generated projects retain their native build contracts and do not need either tool to build.

[RetroUI Marlinspike](/projects/retroui-marlinspike) consumes [Marlinspike](/projects/marlinspike), separating reusable UI components and theme tokens from the C++/WASM component framework.

## Distributed-system laboratories

[Mobilis](/projects/mobilis) generates multi-service application scaffolds, connection affordances, runtime environments and observability infrastructure. Its executable demonstrations include an IAM-oriented Rails system, an HTTP migration experiment and an Airflow pipeline. This provides a way to construct systems together with the instrumentation needed to investigate them.

## Other system-building threads

[Devastation](/projects/devastation) supplies a reproducible local infrastructure environment; the site itself documents a deployment workflow using it. Mobilis documents Kubernetes deployment to that environment.

[MNBME](/projects/mnbme) became a Mobilis Rack and observability demonstration. [Coelacanth](/projects/coelacanth) is an earlier investigation of explicit state machines and networked game-server lifecycles, worth reading alongside Fairlanes without implying a code dependency.

## Explaining systems visually

[Pyspire](/projects/pyspire) supplies programmatic animation primitives for technical explanations. Its CMake animations explore compilation and dependency changes; its HTTP migration storyboard connects to the strangler-fig investigation.

## Related engineering investigations

The [distributed IAM laboratory](/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale) examines service boundaries and performance under load. The [Syracuse database design article](/articles/syracuse-database-doesnt-have-to-look-like-data) examines storage representation and access patterns. These are independent investigations, not dependencies of the game tooling.

[Explore engineering topics](/engineering) · [Browse the full project catalog](/projects/)
