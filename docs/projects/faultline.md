# Faultline

A request timed out. Did the server fail to do the work, or did the client merely fail to learn that it had done the work? Those are profoundly different situations, and a surprising amount of distributed-system reasoning depends on not confusing them.

Faultline is a deliberately controllable C++20 backend for exploring that distinction in a private laboratory. Rather than relying entirely on an external proxy to simulate failure, the backend itself understands its fault state and records what actually happened.

## Three different kinds of evidence

A committed state change, completion of a local socket write, and receipt by a remote client are separate facts. Faultline records the first two and leaves the third to the client experiment. OpenTelemetry provides correlated traces and metrics, but exported telemetry is not the authoritative journal.

The three-instance laboratory exercises real HTTP and TCP behavior, with asynchronous Boost.Asio/Beast, SML lifecycles and GoAWS control messages. A separate inspection interface remains available during data-path stalls. Bounded journals explicitly report missing history rather than quietly presenting incomplete evidence as truth.

The fun here is being able to construct a failure whose semantics are understood, then ask whether another system responds correctly to it.

The repository documents verification experiments and their limits, including in-memory state and the absence of crash-durable exactly-once semantics. This is a laboratory instrument, not a production service.

[Repository](https://github.com/meleneth/faultline) · [Architecture](https://github.com/meleneth/faultline/blob/HEAD/docs/architecture.md) · [All projects](/projects/)
