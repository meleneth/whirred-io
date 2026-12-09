# Devknife

A collection of HTTP requests is useful until the thing you want to investigate isn't a collection of HTTP requests anymore. A service publishes a message, another service reacts, a WebSocket delivers an observation, and suddenly the interesting part is the relationship between those events.

Devknife explores a workflow runner built around that relationship. Seed events trigger handlers, handlers produce effects, effects produce observations, and observations can emit further typed events. The resulting trace explains why something happened, not merely the order in which commands ran.

The Rust core and CLI implement a working vertical slice with REST, GraphQL, SNS, SQS and WebSocket effects, assertions and JSONPath extraction. A Tauri/Vue desktop workbench consumes the same core.

The project is still deliberately scoped; a plugin ecosystem and hosted service are not implemented. The interesting experiment is the execution model itself.

[Repository](https://github.com/meleneth/devknife) · [All projects](/projects/)
