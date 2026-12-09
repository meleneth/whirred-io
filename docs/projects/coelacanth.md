# Coelacanth

A historical networked game and state-machine experiment. The repository describes an archived implementation updated to Boost.Ext SML with eventpp-backed variant dispatch.

Its design notes explore room-server lifecycles, protocol generation, central dispatch and heartbeat-based server management. These notes distinguish intended behavior from demonstrated implementation; the complete multi-server design has not been verified here.

The commit history establishes concrete milestones beyond the design notes: [room-server state machine](https://github.com/meleneth/coelacanth/commit/1e04e900b273b3e3fc7b11c2be8e9a8fea9fae18), [heartbeat delivery to room servers](https://github.com/meleneth/coelacanth/commit/170990fec0792d82c636f1b74d4822c56f2bc1b9), [client ticks](https://github.com/meleneth/coelacanth/commit/2c515a6ab83e12e564964338fb6c01175def4f15), and the later [SML conversion](https://github.com/meleneth/coelacanth/commit/a9137778d49f0ebae420860f7410dd5fb1e4bed9) and [eventpp integration](https://github.com/meleneth/coelacanth/commit/d743faeda6e51be55b644e56f192b629113f9767).

Related contemporary work: [Fairlanes](/projects/fairlanes).

[Repository](https://github.com/meleneth/coelacanth) · [All projects](/projects/)
