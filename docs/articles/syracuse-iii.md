# Syracuse III: historical telemetry ingestion and compaction

::: warning Working investigation
This is a case-study scaffold assembled from the October 2026 development run. The original run artifacts, exact revision and benchmark methodology still need to be attached before editorial approval.
:::

## Question

How can a telemetry pipeline ingest a substantial historical backlog while preserving measurement identity, keeping import and compaction independently scalable, and making historical readings queryable?

The original [Syracuse storage design](/articles/syracuse-database-doesnt-have-to-look-like-data) separated the device-facing representation from narrow database storage. This investigation revisits that idea with Python, Airflow, PostgreSQL, Redis and an S3-compatible object store.

## Pipeline under investigation

```mermaid
flowchart LR
    Generate["Generate historical dataset"] --> Store["Compressed objects and manifest"]
    Store --> Import["Parallel import"]
    Redis["Device and field identity cache"] --> Import
    Import --> Raw["Narrow raw observations"]
    Raw --> Compact["SQL-native compaction"]
    Compact --> History["Six-hour historical rows"]
```

The dataset is generated before import, so producer speed does not throttle the historical backfill. Compressed JSONL objects remain available for replay. The import representation resolves device and field identity to a foreign key before storing the observation. Compaction is a separate stage, allowing its backlog and service rate to be observed independently.

## Recorded development run

October 30, 2026 status snapshot; synthetic workload.

| Measure | Recorded value |
| --- | ---: |
| Simulated inverters | 1,024 |
| Registered device/field pairs | 10,146 |
| Event-time coverage | 183 days |
| Imported objects | 2,928 of 2,928 |
| Delivered observations | 85,662,527 |
| Historical observations | 85,601,408 |
| Six-hour historical rows | 3,696,474 |
| Raw backlog | 0 |
| Compaction queue | 0 |
| Compressed source bytes | 865,766,265 |

The delivered and historical counts differ by 61,119. An empty backlog is not by itself proof of lossless processing. The reconciliation semantics and any duplicate handling must be established from run artifacts before making a correctness claim.

## Engineering decisions to document

- Generate the dataset upfront rather than on demand.
- Avoid serial full-dataset revalidation on the import critical path.
- Resolve measurement identity through a cached lookup rather than repeating database lookups for every observation.
- Move compaction work into PostgreSQL and distinguish burst throughput from sustained scheduled throughput.
- Preserve the distinction between zero and missing readings.

## Evidence still required

- Source revision, environment and reproducible invocation.
- Manifest and exact observation-count reconciliation.
- Before/after throughput, elapsed time, worker concurrency and transaction sizes.
- Storage footprint, WAL behavior and query correctness checks.
- Trace or dashboard evidence of the bottlenecks and the changes that resolved them.

[Original Syracuse design](/articles/syracuse-database-doesnt-have-to-look-like-data) · [Engineering evidence](/engineering)
