# Mobilis

A Ruby DSL for generating multi-service systems, including application source, service connections, Docker Compose environments and optional Kubernetes resources.

## Generate the system, not just the services

A distributed application needs more than a collection of application skeletons. Services need databases, connection configuration, instrumentation, environment-specific orchestration and useful ways to communicate. Mobilis describes these relationships together and generates the corresponding project.

Its connection affordances include generated service URLs, filtered Rails endpoints and ActiveResource clients. Shared local gems support code shared by Rails and Rack services. The generated project remains usable through standard tools after generation.

## Observability as infrastructure

Mobilis can generate an observability stack with OpenTelemetry Collector, Jaeger, Prometheus, Grafana, Loki and Alloy. Instrumentation is part of the system description rather than a separate exercise performed after the application exists.

This makes it possible to construct experiments that include the machinery necessary to understand their behavior.

## Executable investigations

The repository contains executable DSL demonstrations, including:

- Multi-service Rails IAM with PostgreSQL, Redis, SNS/SQS, GraphQL and observability, related to the [IAM laboratory](/articles/series/IAM-System-Demo/iam-system-demo-from-scaffold-to-scale).
- FastAPI-to-Go migration behind Envoy, including trace-based verification of SQL semantics and committed effects. See the [strangler-fig investigation](/articles/strangler-fig-demo).
- Airflow with Celery, PostgreSQL, Redis and packaged Python code.
- PostgreSQL replication, S3-compatible storage, Cassandra and Kubernetes deployment through Istio.

The demonstrations are executable documentation. Regenerating a demo replaces its generated directory, so edits must be preserved separately.

## A system generator in the browser

The repository also documents a zero-backend playground running Mobilis through CRuby/WASM, allowing generation and local export without a conventional server-side Ruby application.

## Source and further reading

[Repository](https://github.com/meleneth/mobilis/tree/core) · [Documentation](https://meleneth.github.io/mobilis/) · [Architecture](https://meleneth.github.io/mobilis/architecture.html) · [Executable demos](https://github.com/meleneth/mobilis/tree/core/scripts)

[All projects](/projects/)
