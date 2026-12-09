# Meldritch

I don't just want to program a synthesizer. I want to program the instrument: what it does, how it behaves, how I interact with it, and what kinds of musical ideas it makes easy to explore.

Meldritch approaches this by separating the musical machine from the machinery that executes it. Lua authors the instrument; Rust supplies the audio and execution substrate. A terminal screen, browser or hardware controller is a projection of the instrument's capabilities, not the definition of the instrument itself.

## The instrument is a program

The current implementation supports authored signal graphs, reusable subpatches, sequencers, MIDI processing, polyphonic voice assignment and native Linux VST3 instruments. Graphs are validated and prepared before execution. Lua observation callbacks run outside the audio callback, so the musical machine doesn't depend on the UI keeping up.

One particularly enjoyable consequence is that a sequencer can itself be an authored instrument. Tracks can have independent loop lengths, the material being edited need not be the material currently playing, and changes can commit at musical boundaries.

The independent [Lua applications](https://github.com/meleneth/meldritch-lua) and [browser UI](https://github.com/meleneth/meldritch-ui) repositories make this more than an experiment in DSP primitives. They are places to explore what kinds of instruments the substrate can express.

The current graph executor has deliberate limitations, including acyclic graphs and narrow structural performance operations. General feedback and adaptive controller projection remain design goals.

[Repository](https://github.com/meleneth/meldritch) · [All projects](/projects/)
