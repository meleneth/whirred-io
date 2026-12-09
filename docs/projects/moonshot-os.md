# Moonshot OS

What would an operating system look like if we started with the problems of modern asynchronous services rather than the abstractions of Unix?

Moonshot is an experimental freestanding x86-64 C++ operating system. Its central abstraction is an invocation with a lifetime, typed capabilities and explicit authority, rather than treating a process and its file descriptors as the natural starting point for everything.

## Follow a request all the way down

The repository documents a particularly satisfying milestone: network ingress becomes an invocation in a resident userspace service. That invocation performs a capability operation, suspends, receives a completion event, resumes and produces a response.

Getting there means booting a kernel, loading ring-3 ELF services, implementing request mappings and capability lifecycles, delivering events, and building enough Ethernet, ARP, IPv4, TCP and virtio networking to make an HTTP exchange possible.

And because a system is much more interesting when you can see what it is doing, Moonshot also exports metrics through a host bridge for Prometheus and Grafana. Hosted Catch2 tests exercise kernel policy logic without requiring every test to boot a virtual machine.

The network implementation is deliberately narrow. This is an investigation of an execution model, not an attempt to replace Linux. The documented milestones have not been independently reproduced for this article.

[Repository](https://github.com/meleneth/moonshot-os) · [All projects](/projects/)
