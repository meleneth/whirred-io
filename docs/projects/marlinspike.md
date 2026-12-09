# Marlinspike: Vue-inspired interfaces in C++ and WebAssembly

What would a Vue-like component and reactivity model look like if application state, behavior and lifecycle were expressed in C++20?

Marlinspike compiles single-file components into native C++ and scoped CSS, then builds browser applications with Emscripten. It does not require a virtual DOM, JavaScript application framework or runtime Ruby. JavaScript glue still mediates browser integration; the DOM is the browser's DOM.

## Components as compiled source

```html
<template lang="haml">
%section.counter
  %p Count: {{ value }}
  %button(@click="increment") Increment
</template>

<script lang="cpp" model="app::Counter">
#include "counter.hpp"
</script>

<style scoped>
.counter { padding: 1rem; }
</style>
```

The model exposes typed signals and ordinary C++ methods. The compiler emits bindings and component lifecycle code, and CMake tracks generated C++ and CSS artifacts. Unsupported template constructs fail generation instead of being silently ignored.

## Reactivity without a virtual DOM

Signals invalidate specific bindings. A mount-scoped update queue coalesces writes into a browser microtask, reads the latest state and cancels pending updates during teardown.

The documented keyed reconciliation algorithm preserves component and DOM identity, rejects duplicate keys before mutation and minimizes moves using a longest increasing subsequence. Conditional mounting destroys branches, while visibility changes retain identity and subscriptions.

The browser benchmark compares direct DOM writes with queued writes at several burst sizes. It checks actual write counts and final DOM values rather than assuming batching guarantees a speedup.

## Pinia-like application stores and Vue-like composition

Application-local, typed stores are lazily constructed and shared through an application context. Computed values, watchers, scoped effects, typed store plugins and named action observation express reactive behavior without a global registry.

Hierarchical provider scopes support dependency injection. Component contracts include reactive props, typed emitted events, two-way bindings, declarative and scoped slots, mount hooks and template references. Teleport retains C++ ownership while placing content into a separate DOM target.

Dependencies remain explicit; automatic tracking of arbitrary C++ reads is not implemented. The aim is to explore familiar component ergonomics using native ownership and type contracts, not to run Vue applications unchanged.

## A consumer: RetroUI Marlinspike

[RetroUI Marlinspike](/projects/retroui-marlinspike) uses these components and the existing RetroUI Rails theme tokens. Its initial component slice covers buttons, badges and cards with render slots.

## Source and limitations

The repository provides a project generator, CMake integration, native Catch2 coverage, compiler tests and a browser benchmark. Full Vue compatibility, comprehensive browser coverage and feature parity are not claimed. The current test suite has not been independently executed for this page.

[Repository and examples](https://github.com/meleneth/marlinspike) · [RetroUI consumer](https://github.com/meleneth/retroui-marlinspike) · [All projects](/projects/)
