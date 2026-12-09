# SMLmaker

Drawing a state machine is satisfying. Drawing one and then discovering that the diagram and the implementation have quietly become different machines is considerably less satisfying.

SMLmaker explores making the design itself the source of a real C++ project. Its Vue interface generates Boost.Ext SML transition tables, typed eventpp dispatch, machine facades, reusable context types, CMake libraries and Catch2 test scaffolds.

## Machines that talk to other machines

The interesting step beyond a single transition table is composing multiple machines. Project-level messages are independent of individual machine transition events; generated RAII adapters own the subscriptions that connect them. A machine can therefore participate in a larger event-driven system without needing to own the other machines.

The generated project is ordinary C++ source, not an application that requires SMLmaker at runtime. Its JSON project definition can be imported again for further authoring.

The repository includes frontend checks and optional integration tests that compile generated projects against the real C++ libraries. This is a development tool in progress.

[Repository](https://github.com/meleneth/smlmaker) · [All projects](/projects/)
