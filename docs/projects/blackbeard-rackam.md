# Blackbeard and Rackam

Two historical C++ Usenet projects, with source history extending back to at least 2006 for Blackbeard and 2016 for Rackam.

## Blackbeard

Blackbeard's history documents large newsgroup header updates, grouping multipart posts, persistent group state, integrity checking with MD5 and PAR2 metadata, and a searchable web interface. The development history includes explicit investigations of splitter performance and recovery when loading previously saved groups.

- [Splitter performance changes](https://github.com/meleneth/blackbeard/commit/bdaa7fbdaf7164971de5155dcddf25ce4ec0491f)
- [File integrity checking](https://github.com/meleneth/blackbeard/commit/8633a9da2cf715374183ab6bc34fa8058103c16b)
- [Search in the web interface](https://github.com/meleneth/blackbeard/commit/4d142b11765b26ed014eb9f1100cb938fc9a59b2)
- [Non-recursive Autotools build](https://github.com/meleneth/blackbeard/commit/2bf86a94b665705182357baa30afa277c3022afd)

## Rackam

Rackam revisits related newsgroup and post-file concepts with C++14, Lua wrappers and routing, and an Angular/Haml interface. The history records a shared PostCollection abstraction, factory-based object construction, and a route-driven web API.

- [C++14 and type changes](https://github.com/meleneth/rackam/commit/13e9f65bd53eb5792f97703c44e10f0e119cfd87)
- [Route-driven API](https://github.com/meleneth/rackam/commit/d2d755b8da46d6508918fc535215644bbfe5ec2b)
- [Shared collection abstraction](https://github.com/meleneth/rackam/commit/2e04ff7ce857ca2cac32ba0a7f91339fc781beb8)

These repositories are historical work, not current supported applications. The surviving commit history establishes the areas explored; a deeper source review and reconstruction of the original design decisions remain worthwhile.

[Blackbeard source](https://github.com/meleneth/blackbeard) · [Rackam source](https://github.com/meleneth/rackam) · [All projects](/projects/)
