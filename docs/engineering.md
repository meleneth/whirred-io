# Engineering evidence

A reading guide to concrete implementations, experiments and documented tradeoffs. These are portfolio projects and laboratory results, not claims about production workloads or completed product readiness.

## Distributed systems and backend engineering

| Capability | Evidence | What to inspect |
| --- | --- | --- |
| Service boundaries and authorization | [IAM case study](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft) | Owning-service retrieval, targeted authorization, exact response comparisons and distributed traces |
| SQL and hierarchy traversal | [Recursive SQL](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-1-cte) | Replacing remote hierarchy walks with set-shaped queries |
| Caching | [Redis cache per service](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-4-redis-cache-per-service) | Cache ownership and measurement conditions |
| Incremental migration | [Python to Go](/articles/strangler-fig-demo) | Strangler-fig migration across a service boundary |
| Telemetry and data modeling | [Syracuse](/articles/syracuse-database-doesnt-have-to-look-like-data), [Syracuse III](/articles/syracuse-iii) | Measurement identity, database-side pivoting and historical backfill |

## Correctness and architecture

| Capability | Evidence | What to inspect |
| --- | --- | --- |
| Deterministic execution | [Fairlanes](/projects/fairlanes) | Independent simulation clock, replay and seeded regression experiments |
| Structural transformations | [Cast](/projects/cmake-ast) | Lossless syntax handling, node-identity edits, corpus tests and configured graph verification |
| Reproducible asset builds | [Manyfold](/projects/manyfold) | Typed dependencies, revision locks, native cooking and immutable embedded assets |
| Developer infrastructure | [Feral](/projects/feral) | Native build contracts, structural generators and language-specific adapters |

## Quantitative evidence

- IAM: 23.852 s to 0.381 s client latency on a 500-user retrieval, with multiple architecture and cache changes combined.
- IAM: 18,406 to 560 spans on the separate 5,020-user fixture with Redis disabled.
- Syracuse III: 85.7 million delivered observations and an empty raw backlog in a recorded historical backfill; full count reconciliation remains outstanding.
- Cast: regression corpus documented as 33 files across eight projects.

Follow the linked work for context and limitations. A measurement is not a general performance guarantee, and a test corpus is not a claim of complete coverage.

[Project ecosystem](/projects/ecosystem) · [All articles](/articles/) · [All projects](/projects/)
