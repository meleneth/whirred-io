# whirred.io

Engineering notes, experiments and things learned while building software.

## When the architecture determines the cost

- [GraphQL at Scale](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft): what happens when a set operation becomes a sequence of remote object operations? In one synthetic 500-user retrieval, changing retrieval, authorization and caching together brought client latency from 23.852 seconds to 0.381 seconds.
- [The Database Doesn't Have to Look Like the Data](/articles/syracuse-database-doesnt-have-to-look-like-data): ingest wide, store narrow, query wide. Why should the shape of an incoming message dictate the physical database schema?
- [Replacing a Python Service with Go, One Request at a Time](/articles/strangler-fig-demo): exploring incremental service replacement instead of a wholesale rewrite.

## Building systems to ask better questions

- [Distributed IAM laboratory](/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale): tracing the cost of authorization across service boundaries, with synthetic workloads and independently checked responses.
- [Syracuse III](/articles/syracuse-iii): historical telemetry ingestion and SQL-native compaction. A recorded six-month backfill delivered 85.7 million observations; the remaining questions include count reconciliation and sustained throughput.
- [Fairlanes](/projects/fairlanes): a fantasy autobattler whose deterministic simulation makes game balance and combat behavior reproducible experiments.

## When a solution becomes a tool

[Mobilis](/projects/mobilis) generates entire observable multi-service systems from a Ruby DSL, making distributed-system experiments practical. [Manyfold](/projects/manyfold) grew out of a game's asset pipeline. [Cast](/projects/cmake-ast) makes structural CMake edits possible without treating build files as text templates. [Feral](/projects/feral) builds on that capability to generate and extend projects without becoming a build-time dependency.

[Explore how the projects fit together](/projects/ecosystem).

## Explore

[Engineering topics](/engineering) · [All articles](/articles/) · [All projects](/projects/) · [GitHub](https://github.com/meleneth)

::: info Editorial and LLM disclosure
I use extensive LLM assistance in producing this site while retaining editorial control. Drafts are publicly visible but have not received my final editorial approval. A Published designation is my stamp of approval: I consider the piece worth sharing and take responsibility for it.
:::
