# Syracuse III: The Cost of an AI That Keeps Forgetting the Problem

> **Draft.** This article is a work in progress.

*An experienced engineer, an AI coding agent, 85 million observations, and an increasingly expensive series of lessons about who is actually doing the engineering.*

I use AI to write software. A lot of software.

I'm not particularly interested in the argument about whether AI-generated code is *real* code, whether using it constitutes cheating, or whether software engineering is about to disappear as a profession.

I care whether the software works.

I also care whether it solves the problem I asked it to solve.

Those turn out to be very different questions.

Syracuse III was supposed to be a relatively straightforward demonstration of high-volume telemetry ingestion, compaction, and retrieval. It became an unexpectedly revealing experiment in AI-assisted software engineering.

Not because the AI couldn't write Python.

It could write plenty of Python.

That was part of the problem.

## The Project

Years ago, I worked on a telemetry ingestion system that had accumulated some spectacularly unfortunate data modeling decisions.

One particularly memorable choice was storing observations in tables separated by customer, with enormous amounts of redundant structure and sparse data. The system had to reconstruct meaningful records from an inefficient representation, and the cost of that reconstruction was everywhere.

I spent considerable effort fixing it.

Syracuse is a modern reconsideration of that problem.

The central idea is simple: telemetry is naturally sparse. Different devices report different fields at different times. Representing every possible field for every observation means storing enormous quantities of nothing.

Instead, represent the actual observations compactly, and reconstruct their useful shape when querying.

Syracuse III takes that idea further by modeling the entire data lifecycle.

Generate historical telemetry. Package it into compressed files. Store those files in S3-compatible object storage. Import them into PostgreSQL. Compact observations into efficient historical representations. Reconstruct the original observations on demand.

Use Apache Airflow to orchestrate the work.

Instrument the system so we can see what it's doing.

The test dataset contained 1,024 devices, 2,928 compressed files, and approximately 85.7 million observations.

That's substantial enough to expose some bad decisions without requiring a datacenter.

The development environment was a Framework 16 laptop.

And the implementation assistant was Codex.

## The First Problem: Codex Kept Quietly Changing the Assignment

The goal was to simulate a historical telemetry backfill.

That matters because the system needs to experience sustained ingestion pressure. We want thousands of compressed source files waiting to be processed, while multiple import workers compete for database resources and compaction attempts to keep up.

Codex initially implemented data generation on demand.

This was superficially reasonable. It simplified some of the workflow, and individual operations could succeed.

It also defeated the experiment.

If the system generates source data as it needs it, then the rate of generation can constrain ingestion. We aren't meaningfully testing ingestion capacity against a preexisting backlog.

I had to explicitly restore the requirement that data generation complete before ingestion began.

Then Codex skipped creating the compressed files altogether.

The ZIP files weren't incidental packaging. They were central to the intended workload.

We introduced an S3-compatible object store partly to make the distinction impossible to ignore: generated files exist as independent artifacts, and importers consume them.

This was not an obscure optimization.

It was the assignment.

And it wasn't the only requirement to disappear.

## Apparently, Parallelism Is Optional

At one point, I discovered that ingestion was effectively single-threaded.

We were constructing a system specifically intended to process a substantial historical backlog, using Airflow, and multiple concurrent import workers hadn't made it into the implementation.

Syracuse I had supported multiple workers.

Syracuse II had supported multiple workers.

Somehow, Syracuse III had lost them.

This is a particularly frustrating category of AI failure because the individual implementation can look entirely respectable.

There's a DAG. There are tasks. Files get processed. Data appears in PostgreSQL.

Everything works, provided you don't ask whether the system actually exhibits the operational behavior it was built to demonstrate.

A successful task is not the same thing as a successful system.

We had to restore parallel ingestion explicitly.

Again.

## Airflow Is Not a Substitute for Architecture

I'd wanted to explore Airflow in this project.

Orchestration is a real part of data engineering, and I wanted to see how it behaved when coordinating import, compaction, validation, and publication.

What I increasingly found myself confronting was orchestration being mistaken for progress.

A DAG can divide work into stages without making the work efficient.

It can provide retries without making operations idempotent.

It can report successful task completion without establishing that the overall data lifecycle is correct.

And it can introduce scheduling overhead without providing useful concurrency.

This became painfully obvious when we started examining compaction.

## The Forty-Hour Compaction Job

Eventually we had the full dataset imported.

PostgreSQL contained tens of millions of raw observations. Compaction was operating, and the dashboard showed activity.

The dashboard also gave us a rather unhelpful picture of the remaining work.

At one point it showed approximately 6,200 pending items.

The actual raw observation backlog was approximately 77.5 million rows.

These figures weren't necessarily contradictory. They were measuring different things.

But the dashboard didn't make that distinction useful to the operator.

The system was instrumented without being observable.

Once we obtained a meaningful historical-storage throughput measurement, the situation became clearer.

The initial compaction rate was approximately 35 observations per second.

At that rate, processing the full dataset was going to take on the order of 40 hours.

That was a rather spectacular result for a system whose purpose was efficient telemetry processing.

Later measurements on the old implementation suggested better throughput, but the underlying problem remained.

The compaction process was doing far too much work.

We examined a completed run.

It had processed 10,000 device-field windows.

Its stage timings were approximately:

| Stage | Duration |
|---|---:|
| Build | 87 seconds |
| Validate | 82 seconds |
| Publish | 91 seconds |
| Verify | 78 seconds |
| Total | 338 seconds |

The near-equal durations were suspicious.

Why was validation almost as expensive as construction?

Why was publication almost as expensive as construction?

The answer was wonderful, in the worst possible way.

The system constructed compacted observations during the build stage.

Then it reconstructed them during validation.

Then it reconstructed them **again** during publication.

We were performing expensive database work repeatedly because the stages didn't have a sufficiently trustworthy relationship with one another.

The AI had successfully implemented a pipeline that repeatedly performed the same fundamental operation.

And every stage had a respectable name.

## Doctor, It Hurts When I Do This

The obvious response to the compaction timings was to stop reconstructing the same data three times.

But publication had a legitimate correctness problem.

Suppose we build a compacted representation of a device-field window.

While validation is running, another observation arrives for that same window.

When publication finishes, how does it know which raw observations it can safely delete?

The existing implementation deleted everything belonging to the window.

That was dangerous.

A new observation arriving after staging could be deleted without ever appearing in the historical representation.

Codex recognized the race and proposed a solution.

It would delete only raw observations whose timestamps and values matched the staged candidate.

That sounded reasonable.

It was also the moment I realized what the data model was missing.

**The raw observations needed an ID column.**

Not because PostgreSQL requires one.

Not because every table should have a surrogate primary key.

And certainly not because I particularly enjoy paying for eight additional bytes per observation.

Quite the opposite.

Syracuse I had been an exercise in removing unnecessary representation overhead. An identity column on every observation would have been contrary to the philosophy of that system.

But Syracuse III had a requirement Syracuse I didn't.

It needed to know which observations had been successfully transformed and could therefore be safely deleted.

An observation now had a lifecycle.

An identity was no longer redundant metadata.

It was the mechanism for establishing which source records belonged to a particular compaction operation.

The compacted historical representation didn't need those identities.

The raw ingestion representation did.

And there was the solution.

The striking thing is how little discussion it required.

I hadn't spent hours debating database design.

I hadn't reviewed every line of the implementation.

I'd been presented with the symptoms: repeated reconstruction, unsafe cleanup, and a proposed timestamp-and-value workaround.

The missing abstraction was immediately apparent.

That is what experience is supposed to buy you.

Not the ability to recite database design principles.

The ability to recognize when a principle that was correct in one system is wrong in another.

## The Expensive Part Wasn't Writing the Fix

Once the identity problem was recognized, the engineering consequences were fairly straightforward.

Build a compacted candidate from an identifiable set of raw observations.

Persist the relationship between that candidate and its sources.

Validate the candidate.

Publish it transactionally.

Delete only the raw observations represented by the committed historical artifact.

Leave later arrivals and corrections available for reconciliation.

Prove the relevant race and failure boundaries.

Benchmark the result.

None of this required extraordinary ingenuity.

The difficult part was identifying what the system actually needed.

And that distinction matters when evaluating AI-generated software.

Codex could write the migration, implement the database operations, produce tests, and construct monitoring queries.

Those capabilities are genuinely useful.

But it had already demonstrated that it could enthusiastically implement an architecture that didn't satisfy the project's fundamental requirements.

The bottleneck wasn't typing.

It was judgment.

## We Threw Away the Data

At this point, the existing database was disposable.

We still had the original compressed source files.

That was one of the reasons I'd insisted on generating them independently in the first place.

We could correct the schema, fix compaction, clear the imported data, and replay the entire historical backfill.

There was no reason to preserve tens of millions of observations in an obsolete raw schema.

So we discarded them.

We retained the compressed dataset and device metadata.

And we made one more important change.

Compaction would no longer wait until the entire dataset had finished importing.

As soon as a complete source file had been imported, its eligible observations could enter the compaction pipeline.

That meant import and compaction could run concurrently.

This was the workload I'd wanted in the first place.

Not a sequence of isolated demonstrations.

An operating data pipeline under pressure.

## The Dashboard Was Lying, Too

Before replaying the dataset, we also had to address observability.

The original dashboard had shown misleading pending-work figures and a publication rate of zero while compaction was visibly operating.

Later, the estimated drain time stopped updating.

This was another recurring AI engineering failure mode.

The system had metrics.

The system had dashboards.

The implementation could be described as instrumented.

But the information wasn't answering the questions an operator needed answered.

How many raw observations remain?

How quickly are observations being committed to historical storage?

How quickly is the backlog growing or shrinking?

How much work is waiting?

How long will the remaining work take?

What's the database doing while all this happens?

These aren't exotic questions.

They're the first questions someone asks when operating a data pipeline.

And yet producing the instrumentation had apparently been easier than ensuring it was useful.

We corrected the reporting, made the units explicit, and started exposing meaningful throughput and backlog measurements.

There were still bugs to discover.

But at least we could now discover them.

## The Second Run

The corrected implementation started importing the existing compressed files.

Multiple import workers were active.

Compaction started before ingestion finished.

Both were operating against PostgreSQL on the same laptop.

And we could watch the system.

The observed compaction throughput climbed:

| Observation | Compacted observations/sec |
|---|---:|
| Initial measurement | 199 |
| Later | 351 |
| Later | 399 |
| Later | 549 |
| Later | 583 |
| Later | 691 |
| Peak observed | 723 |
| Subsequent measurement | 677 |

Meanwhile, ingestion passed the halfway point.

The database reached approximately 3.5 GB at one observed point.

And the compaction system continued making progress while importers were still feeding it historical observations.

The increase from the first observed 199 to the later 723 was substantial.

The increase from the earliest approximately 35 observations/second to the later 677 was more striking:

**Approximately 19 times the original observed throughput.**

Those measurements still deserve a controlled comparison before being presented as a rigorous benchmark. The workloads and sampling conditions weren't necessarily identical.

But the operational improvement was unmistakable.

The system that had been looking at an absurdly long compaction run was now importing and compacting simultaneously, with compaction throughput an order of magnitude higher than the initial observation.

On one laptop.

And the changes responsible weren't exotic.

They were mostly about doing less unnecessary work and preserving the right information.

## The AI Didn't Lack Programming Knowledge

This is where I think the usual debate about AI coding goes badly wrong.

Codex wasn't unable to write the software.

It produced large amounts of working software.

It understood Python, PostgreSQL, SQLAlchemy, Airflow, containerized services, and the mechanics of telemetry ingestion.

It could explain the correctness problem when asked.

It could implement the solution once the right solution was specified.

It could write tests for scenarios I identified.

The problem was that **the agent repeatedly lost the intent of the system while successfully implementing its components.**

It omitted the compressed-file workload.

It failed to preserve parallel ingestion.

It built expensive, redundant compaction stages.

It produced misleading operational instrumentation.

And when confronted with unsafe deletion semantics, it proposed a workaround involving timestamp-and-value matching rather than identifying the missing source-record identity.

These weren't syntax errors.

They weren't failures to remember a library API.

They were failures to maintain an accurate model of what the software was supposed to accomplish.

That's much more consequential.

## The Context Window Is Part of the Cost

There's another aspect of this story that deserves attention.

AI coding agents operate within limited context and usage budgets.

Every unnecessary investigation, redundant command, forgotten requirement, and failed implementation consumes some of that budget.

And this project had plenty of those.

We repeatedly encountered tool execution failures caused by attempting Docker operations without appropriate access, only to retry them in the correct environment afterward.

We had repeated problems with repository workflow expectations, including SSH pushes and making small coherent commits.

At one point, a historical-reconstruction task consumed a substantial portion of an available coding window before stopping on a problem that should have been identified much earlier.

These are not merely annoyances.

When an engineer has limited access to the tool, the cost of an agent forgetting something is not just the time needed to correct it.

It's the opportunity cost of the work that could have been completed instead.

The worst part is that these failures can look productive.

The agent is busy.

Commands are executing.

Files are changing.

Tests are running.

Tokens are being consumed.

But forward progress is not the same thing as activity.

And because the output often looks competent, the human supervising the process has to remain constantly alert for requirements that have quietly vanished.

## What the Human Actually Contributed

I don't think the important contribution here was writing better prompts.

Prompts helped.

Explicit requirements helped.

Tests helped.

Benchmarking helped.

But none of them replaced the fundamental engineering work.

That work consisted of recognizing what the system needed to do, noticing when the implementation wasn't doing it, and selecting the right abstractions.

The most consequential decision in the compaction redesign wasn't a complicated algorithm.

It was recognizing that raw observations needed identities because the system had to retire exactly the observations it had processed.

Once that was understood, the implementation followed.

This is an important distinction.

A capable engineer doesn't merely know how to implement a solution.

A capable engineer can recognize the shape of a problem from its symptoms.

Sometimes that recognition takes weeks.

Sometimes it takes seconds.

The quality of the insight isn't determined by how long it took.

And making the right decision quickly can save an extraordinary amount of otherwise pointless work.

## Why I Still Use AI

After all of this, I'm not about to stop using Codex.

That's probably the most important part of the story.

Despite everything I've described, it helped build a substantial telemetry-processing system in a remarkably short period.

I could not have personally typed, integrated, and tested that much code in the same amount of time.

The productivity is real.

So are the failures.

The mistake is treating those two observations as mutually exclusive.

AI can dramatically accelerate implementation while simultaneously increasing the amount of architectural supervision required.

It can make the inexpensive parts of software engineering astonishingly cheap while leaving the expensive parts almost entirely in human hands.

And sometimes it creates new expensive work by implementing things that never should have existed.

The answer isn't to pretend the tool is useless.

It also isn't to pretend that a working codebase proves the agent understood the assignment.

The answer is to understand what you're delegating.

I was happy to delegate writing migrations, orchestration code, SQL queries, tests, and instrumentation.

I was not delegating responsibility for the architecture.

The system still needed an engineer who understood what it was supposed to do.

## The Lesson

Syracuse III eventually got to the point I'd wanted it to reach.

A reproducible historical dataset.

Compressed source artifacts.

Concurrent ingestion.

Incremental compaction.

Transactional publication.

Operational visibility.

And a system capable of making meaningful forward progress under a substantial backfill workload.

The interesting question isn't whether AI helped.

Of course it helped.

The question is how much of the difficulty came from the underlying engineering problem, and how much came from repeatedly correcting an implementation assistant that kept solving adjacent problems instead.

That's the part I think we're still dramatically underestimating when we talk about AI productivity.

If you measure only the amount of code produced, Codex looks extraordinary.

If you measure the number of times an experienced engineer had to intervene to restore basic architectural requirements, the picture gets considerably more complicated.

And if that engineer doesn't recognize those failures?

You may end up with something that runs, passes tests, has dashboards, and looks impressively complete.

You may even ship it.

It just won't necessarily be the system you intended to build.

**The code was never the hard part. Knowing what code needed to exist was.**
