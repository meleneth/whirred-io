# Blackbeard and Rackam

Imagine being handed millions of individual message headers and being asked to reconstruct the files, and then the collections of files, that people intended to publish. There is no authoritative directory tree. A subject line is not a schema. Pieces can be missing, interleaved with unrelated posts, or arrive before you know which collection they belong to.

That was the fascinating problem behind Blackbeard and, later, Rackam. The job wasn't merely downloading from Usenet. It was reconstructing a useful model of what was available from a vast stream of incomplete evidence.

## Blackbeard

The really fun discovery was that the data contained clues at different levels of certainty. One splitter tries to infer recurring subject-line patterns by normalizing numbers and quoted filenames. Another takes advantage of PAR2 recovery metadata: a small recovery file can reveal the filenames and hashes of an entire collection. Suddenly the program has evidence about files it hasn't even finished discovering yet.

The [filename splitter](https://github.com/meleneth/blackbeard/blob/HEAD/src/base/post_set_splitter_filenamematch.cpp) tracks unclaimed files by poster, reconciles them with newly discovered collections, and associates subsequent articles with those files. It also exploits locality by checking the last file and collection first, and periodically discards old working state. The cleanup interval in the source is five million headers. That gives a sense of the scale the design was contemplating, rather than a measured throughput claim.

This is an incremental data reconstruction problem, with heuristic inference, stronger evidence arriving asynchronously, persistent state, integrity checking and a very real cost to searching the wrong data structure. And this was work dating back to 2006. The searchable web interface was the visible result; the machinery underneath was the interesting bit.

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
