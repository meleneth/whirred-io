# CMake::AST (Cast)

Ruby library for lossless CMake syntax parsing, construction and structural transformation.

## Technical overview

Cast preserves whitespace, comments, argument spelling and nested control-flow structure. Node-identity edits and typed argument helpers support narrowly scoped, validated build-file transformations. Its regression corpus covers 33 files from eight projects.

Static source inspection is separate from configured build inspection through the CMake File API. CMake remains the evaluator; Cast does not pretend to resolve arbitrary dynamic expressions or conditional target declarations.

## Status and source

Implemented and used by [Feral](/projects/feral). Full grammar coverage and semantic analysis remain incomplete.

[Repository](https://github.com/meleneth/cast) · [All projects](/projects/)
