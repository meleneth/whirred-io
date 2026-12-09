# Articles

Technical notes, experiments and case studies. For connections between investigations, see [Engineering topics](/engineering). Drafts remain visible while the work develops; only an explicit Published badge indicates editorial approval.

## Recommended starting points

- [GraphQL at Scale](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft): measured request behavior, retrieval and authorization redesign.
- [The Database Doesn't Have to Look Like the Data](/articles/syracuse-database-doesnt-have-to-look-like-data): explicit measurement identity and database-side reconstruction.

## Migration Demos

- [Replacing a Python Service with Go, One Request at a Time](/articles/strangler-fig-demo)

## GraphQL Auth Explosion Case Study

The main spine: what went wrong in a distributed IAM-style system, why authorization checks multiplied, and how the implementation changed under synthetic load.

- [Start Here: From Scaffold to Scale](/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale)
- [Series Home](/articles/series/IAM-System-Demo/iam-system-demo)
- [Overview](/articles/series/IAM-System-Demo/graphql-auth-explosion-case-study)
- [Part 1: Recursive SQL](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-1-cte)
- [Part 2: Multiple Object Retrieval](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-2-multiple-object-retrieval)
- [Part 3: Multiple Object Authorization](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-3-multiple-object-authorization)
- [Part 4: Redis Cache, per service](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-4-redis-cache-per-service)
- [Part 5: Smart APIs](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-5-smart-apis)
- [Part 6: GraphQL and Dataloader](/articles/series/IAM-System-Demo/graphql-auth-explosion-part-6-graphql-and-dataloader)
- [Conclusion: Architecture Is Throughput](/articles/series/IAM-System-Demo/graphql-auth-explosion-conclusion)
- [Future explorations](/articles/series/IAM-System-Demo/graphql-auth-explosion-future-explorations)

## Developer Affordances

Supporting notes about the tooling and implementation affordances that made the system fast enough to build, inspect, or stress. These are adjacent to the case study, but they are not numbered parts of the auth-explosion narrative.

- [How I Scaffolded an Entire Distributed Platform in 10 Minutes](/articles/series/IAM-System-Demo/dev-affordances-distributed-platform-in-10-minutes)
- [ActiveResource and the Default Implementation that Astounded Me](/articles/series/IAM-System-Demo/dev-affordances-activeresource-default-implementation)
- [Explicit Authorization Contexts at the Model Boundary](/articles/series/IAM-System-Demo/dev-affordances-explicit-authorization-boundaries)
- [Extracting Cross-Service Models into Shared Gems](/articles/series/IAM-System-Demo/dev-affordances-cross-service-resource-gems)
- [Creating a Million Users](/articles/series/IAM-System-Demo/dev-affordances-creating-a-million-users)
- [Devcontainers for Local Distributed Systems](/articles/series/IAM-System-Demo/devcontainers-for-local-distributed-systems)
- [Foreman for Local Process Orchestration](/articles/series/IAM-System-Demo/foreman-for-local-process-orchestration)

## Data engineering

- [Syracuse III: historical telemetry ingestion and compaction](/articles/syracuse-iii) (working case study)

## Engineering Essays

Standalone engineering arguments that do not depend on the IAM case study.

- [Finer Points of Exception Handling](/articles/finer-points-exception-handling)
- [The Database Doesn't Have to Look Like the Data](/articles/syracuse-database-doesnt-have-to-look-like-data)
