# Moonshot OS

An experimental freestanding x86-64 C++ operating system exploring typed capabilities and invocation-scoped execution rather than Unix-style process and descriptor abstractions.

The documented implementation includes Limine boot, ring-3 ELF services, immutable request mappings, capability lifecycles, suspend/resume, timer events and virtio networking. Its central experiment follows network ingress through invocation, suspension, completion and response. Hosted Catch2 tests cover kernel policy logic; a host bridge exports metrics.

This is an operating-system research experiment, not a production OS. Current runtime behavior has not been independently reproduced.

[Repository](https://github.com/meleneth/moonshot-os) · [All projects](/projects/)
