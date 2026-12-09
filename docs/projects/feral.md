# Feral

Convention-driven project lifecycle tooling for C++, Ruby, Python and Vue.

## Technical overview

Feral generates native project scaffolds, adds capabilities and records logical changes in Git. Its C++ structural generators use [Cast](/projects/cmake-ast) to edit CMake rather than treating build files as text templates. Native build files remain authoritative: generated projects do not require Feral or Cast to build.

A terminal dashboard exposes project configuration, dependencies and language-specific inspection. The C++ adapter supports multiple configurations and CMake File API interrogation.

## Status and source

Early implementation: Linux desktop C++ is the primary target; standalone Ruby, Python and Vue adapters exist. Cross-target and full end-to-end verification remain incomplete.

[Repository and capability matrix](https://github.com/meleneth/feral) · [All projects](/projects/)
