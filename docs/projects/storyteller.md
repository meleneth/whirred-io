# Storyteller

Git is very good at remembering what happened. That doesn't mean the resulting history is particularly good at explaining what happened.

When an implementation takes several exploratory turns, the chronological sequence can obscure the architectural discoveries. A useful history might instead introduce an abstraction, demonstrate why it exists, and then show the changes it makes possible.

Storyteller explores whether we can curate that history using structural change analysis rather than just rearranging text diffs.

## The interesting constraint

This isn't an invitation to invent a prettier past. Transformations must preserve the final tree, be reviewable, and be gated on passing tests. I don't want a beautiful sequence of commits that never actually worked.

The research question is whether AST-level changes can help distinguish an architectural transformation from a bug fix or an incidental edit, and whether that information can make a complicated development history easier to understand.

Storyteller is a development project, not a finished history-rewriting appliance.

[Repository](https://github.com/meleneth/storyteller) · [All projects](/projects/)
