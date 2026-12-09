# Engineering topics

A reading guide organized around questions that recur across these projects. Follow the investigations that interest you; each takes a different approach to making software behavior explicit, measurable or easier to change.

## Keeping set operations as set operations

A distributed system can turn one logical query into thousands of remote operations. Where does that expansion happen, and which service actually owns the work?

- [GraphQL at Scale](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft): compare traces of broad capability retrieval against targeted authorization, and examine the difference between composing a result and executing the work beneath it.
- [Recursive SQL](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-1-cte): replace repeated hierarchy traversal with a set-shaped database operation.
- [Redis cache per service](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-4-redis-cache-per-service): explore cache ownership and its effect on the request path.

In one separate 5,020-user laboratory fixture, changing the authorization path reduced trace spans from 18,406 to 560 with Redis disabled. The linked case study establishes the conditions and limits of that comparison.

## Separating representations from interfaces

A convenient input format need not be an efficient or correct storage format. The same principle applies to databases, assets and compiled programs.

- [Syracuse](/articles/syracuse-database-doesnt-have-to-look-like-data): explicit measurement identity, narrow observations and database-side reconstruction of wide results.
- [Syracuse III](/articles/syracuse-iii): historical replay, independent import and compaction pressure, and the distinction between delivered and retained observations.
- [Manyfold](/projects/manyfold): source artwork and declarations become typed, immutable cooked assets; dependency resolution and compilation belong to the build rather than the game runtime.

## Making distributed systems practical to investigate

[Mobilis](/projects/mobilis) generates service source, dependency wiring, orchestration and observability together. Its executable demonstrations include multi-service IAM, HTTP service migration and Airflow, so the infrastructure required to study a system does not have to be assembled anew for every experiment.

## Making behavior reproducible

How do you distinguish an unexpected result from a correctness failure?

[Fairlanes](/projects/fairlanes) separates simulation time from presentation pacing. Seeded encounters, deterministic replay and paired experiments make it possible to investigate combat behavior without tying the answer to a rendered frame or a particular play session.

[Cast](/projects/cmake-ast) approaches a related problem from another direction: lossless source round trips and structural edits can be checked independently of CMake's evaluated build graph.

## Changing software without taking ownership of everything

A tool can supply a capability without becoming the authority over its consumers.

- [Python to Go](/articles/strangler-fig-demo): incremental replacement across an existing service boundary.
- [Feral](/projects/feral): project generation and extension while preserving native build contracts.
- [Project ecosystem](/projects/ecosystem): extracting asset compilation and reusable artwork from game-specific semantics.

## Authority and lifecycle as explicit concepts

[Moonshot OS](/projects/moonshot-os) explores typed capabilities and suspended invocations at the operating-system level. [Coelacanth](/projects/coelacanth) explores explicit networked server and room lifecycles through state machines. Both offer different contexts for thinking about ownership and events.

[Blackbeard and Rackam](/projects/blackbeard-rackam) preserve older investigations into multipart data grouping, integrity checking, persistence and scripting interfaces.

## Compiling interfaces and explanations

[Marlinspike](/projects/marlinspike) investigates Vue-inspired components and application stores in C++20/WebAssembly. Typed signals, generated bindings and explicit mount lifetimes update the browser DOM without a virtual DOM.

[Pyspire](/projects/pyspire) approaches visual communication as an animation program: reusable primitives and timed events express how compilation proceeds or how requests move through distributed systems.

## Further reading

The [article index](/articles/) follows individual investigations in more depth. The [project catalog](/projects/) includes experiments and unfinished tools as well as implemented systems.
