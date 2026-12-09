# Feral

Starting a new C++ project ought to be the exciting part. Instead, there is a familiar pile of decisions about builds, dependencies, tests and target platforms waiting before the first interesting line of code. I wanted something closer to the experience of starting a Rails application, without surrendering control of the native build.

Naturally, editing existing CMake projects properly meant needing a CMake syntax tree. That turned into a whole separate library, Cast. Sometimes the most interesting thing about building a tool is the tool you discover you need along the way.

Feral brings those pieces together as project lifecycle tooling for C++, Ruby, Python and Vue.

## Technical overview

Feral generates native project scaffolds, adds capabilities and records logical changes in Git. Its C++ structural generators use [Cast](/projects/cmake-ast) to edit CMake rather than treating build files as text templates. Native build files remain authoritative: generated projects do not require Feral or Cast to build.

A terminal dashboard exposes project configuration, dependencies and language-specific inspection. The C++ adapter supports multiple configurations and CMake File API interrogation.

## Status and source

Early implementation: Linux desktop C++ is the primary target; standalone Ruby, Python and Vue adapters exist. Cross-target and full end-to-end verification remain incomplete.

[Repository and capability matrix](https://github.com/meleneth/feral) · [All projects](/projects/)
