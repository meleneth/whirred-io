# CMake::AST (Cast)

I wanted a generator that could add a capability to an existing CMake project without treating somebody's carefully maintained build files as disposable templates. To do that reliably, I needed to understand their structure. So the generator project acquired a parser project.

CMake::AST (Cast, because the name was too good to resist) is a Ruby library for lossless CMake syntax parsing, construction and structural transformation. The fun part is being able to change one meaningful thing and leave everything else alone.

## Technical overview

Cast preserves whitespace, comments, argument spelling and nested control-flow structure. Node-identity edits and typed argument helpers support narrowly scoped, validated build-file transformations. Its regression corpus covers 33 files from eight projects.

Static source inspection is separate from configured build inspection through the CMake File API. CMake remains the evaluator; Cast does not pretend to resolve arbitrary dynamic expressions or conditional target declarations.

## Status and source

Implemented and used by [Feral](/projects/feral). Full grammar coverage and semantic analysis remain incomplete.

[Repository](https://github.com/meleneth/cast) · [All projects](/projects/)
