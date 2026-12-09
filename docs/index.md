# Software engineering, from systems to tools

I'm Mel, a senior software engineer focused on backend systems, distributed architecture, performance and developer infrastructure. I build systems to investigate how they behave under load, and tools that make the next system easier to build correctly.

[Engineering evidence by capability](/engineering)

## Start here

- [Distributed IAM at scale](/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale): a distributed authorization laboratory, from scaffolding to performance investigation.
- [GraphQL at scale](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft): batching, authorization boundaries and eliminating unnecessary work.
- [Database design and telemetry](/articles/syracuse-database-doesnt-have-to-look-like-data): storage structures shaped by access patterns rather than incoming data.
- [Fairlanes](/projects/fairlanes): deterministic C++ simulation, regression experiments and independent presentation clients.
- [Development infrastructure](/projects/ecosystem): reusable asset compilation, structural build editing and project lifecycle tooling.

## Measured engineering results

| Investigation | Recorded result |
| --- | --- |
| [IAM: 500-user retrieval](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft) | 23.852 s to 0.381 s client time (approximately 62.6× faster) |
| [IAM: targeted authorization](/articles/series/IAM-System-Demo/graphql-at-scale-first-draft#what-the-traces-establish) | 18,406 to 560 trace spans in the 5,020-user fixture, Redis disabled |

These are synthetic laboratory workloads, not production service-level claims. The first comparison changes retrieval, authorization and cache configuration together; see the case study for conditions and limitations.

## Engineering investigations in progress

[Syracuse III](/articles/syracuse-iii) revisits telemetry ingestion and historical compaction using a generated six-month dataset. The recorded development run imported 85.7 million observations across 1,024 simulated inverters and drained the raw compaction backlog. The working case-study scaffold records the workload and identifies the evidence still required.

[Browse all articles](/articles/) · [Browse all projects](/projects/) · [GitHub](https://github.com/meleneth)

::: info Editorial and LLM disclosure
This site is a working portfolio. Drafts are publicly visible but have not received my final editorial approval. I use extensive LLM assistance in producing the site while retaining editorial control. A Published designation is my stamp of approval: I consider the piece worth sharing and take responsibility for it.
:::
