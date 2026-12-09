# Architecture

## Architectural Approach

A lightweight, local-first application with clear
separation of responsibilities.

## Capabilities

| Capability             | Responsibility                                   |
| ---------------------- | ------------------------------------------------ |
| Activity Configuration | Import and manage activity definitions           |
| Activity Tracking      | Manage primary and secondary activity sessions   |
| Session History        | Retain and correct historical records            |
| Reporting              | Derive activity summaries from recorded sessions |
| Data Portability       | Import, export and restore application data      |

## Technical Approach

- Vue 3 for presentation.
- JavaScript for application and domain logic.
- IndexedDB for local persistence.
- Vitest for automated verification.
- Vite for development and builds.

## Architectural Boundaries

- Business rules must remain independent of Vue.
- Presentation must not directly manipulate persistence.
- Reporting must derive information from session records.
- Obsidian integration must remain optional.
- No external services are required at runtime.

## Evolution

Introduce additional abstractions only when
demonstrated requirements justify them.

Architectural decisions should be guided by
requirements, invariants and evidence.

Prefer simplicity over ceremony.

## Design Decisions

### DD-01 - Session Model

| Decision                      | Rationale                                    |
| ----------------------------- | -------------------------------------------- |
| UUID                          | Unique session identity                      |
| Activity name snapshot        | Preserve historical context if renamed       |
| Activity type snapshot        | Preserve historical reporting classification |
| Numeric timestamps            | Simplify duration calculation                |
| Derived duration              | Avoid duplicating calculated state           |
| Explicit timestamp parameters | Enable deterministic automated testing       |

#### Associated Invariants

- INV-02 - Session integrity
- INV-05 - Activity identity
- INV-06 - Accurate reporting

#### Implementation

- src/domain/session.js

#### Verification

Pending automated tests.

### DD-02 - Timer Engine

| Decision                             | Rationale                                       |
| ------------------------------------ | ----------------------------------------------- |
| Independent domain functions         | Avoid coupling business rules to Vue            |
| Immutable state transitions          | Avoid unintended modification of existing state |
| Primary and secondary classification | Support legitimate concurrent activities        |
| Duplicate start protection           | Prevent multiple sessions for the same activity |
| Explicit timestamps                  | Enable deterministic testing                    |

#### Associated Invariants

- INV-01 - Activity concurrency
- INV-02 - Session integrity
- INV-03 - Activity switching

#### Implementation

- src/domain/timer.js

#### Verification

Pending automated tests.

### DD-03 - Local Persistence

| Decision                | Rationale                                       |
| ----------------------- | ----------------------------------------------- |
| IndexedDB               | Persistent browser-based storage                |
| Atomic state snapshot   | Prevent partially persisted transitions         |
| Separate storage module | Keep domain logic independent of infrastructure |
| Versioned database      | Enable future schema evolution                  |
| Transaction completion  | Confirm persistence before reporting success    |

#### Associated Invariants

- INV-04 - Persistent state
- INV-08 - Local data ownership

#### Implementation

- src/storage/timerStorage.js

#### Verification

Pending automated tests.

### DD-04 - Application Controller

| Decision                              | Rationale                                         |
| ------------------------------------- | ------------------------------------------------- |
| Separate application controller       | Decouple presentation from domain and persistence |
| Persist before updating state         | Avoid presenting uncommitted changes              |
| Serialise operations                  | Prevent overlapping state transitions             |
| Recover operation queue after failure | Allow subsequent operations to proceed            |

#### Associated Invariants

- INV-01 - Activity concurrency
- INV-03 - Activity switching
- INV-04 - Persistent state

#### Implementation

- src/timerController.js

#### Verification

Pending automated tests.

### DD-05 - Activity Configuration Import

| Decision                              | Rationale                                |
| ------------------------------------- | ---------------------------------------- |
| JSON configuration                    | Portable, machine-readable contract      |
| Complete validation before acceptance | Prevent partial imports                  |
| Unique activity identities            | Preserve unambiguous activity references |
| Independent importer                  | Avoid coupling to Vue or Obsidian        |

#### Associated Invariants

- INV-05 - Activity identity
- INV-07 - Import integrity

#### Implementation

- src/importers/activityImporter.js

#### Verification

- Test file: src/importers/activityImporter.test.js
- Result: 5 passed, 0 failed
- Status: Partially verified

Persistent configuration integrity remains
to be verified.

### DD-06 - Activity Reporting

| Decision                      | Rationale                              |
| ----------------------------- | -------------------------------------- |
| Derived reporting             | Avoid duplicated authoritative state   |
| Explicit reporting period     | Support flexible reporting intervals   |
| Session boundary clipping     | Correctly allocate time across periods |
| Separate activity type totals | Preserve reporting integrity           |
| Format-independent reporting  | Support multiple export mechanisms     |

#### Associated Invariants

- INV-05 - Activity identity
- INV-06 - Accurate reporting
- INV-10 - Reporting integrity

#### Implementation

- src/domain/reporting.js

#### Verification

Pending automated tests.

### DD-07 - Markdown Reporting

- Markdown is a derived representation of session history.
- Export is non-destructive.
- Primary and secondary totals remain separate.
- Exported durations consistently round to whole minutes.

#### Verification

- 6 automated exporter tests passed.
- Manual export into Obsidian successful.
- YAML properties recognised.
- Activity table rendered correctly.
- Rounding defect corrected and regression tested.

### DD-08 - Minimum Session Duration

- Timer domain owns session retention enforcement.
- Minimum duration is configurable.
- Default threshold is 60 seconds.
- Zero disables the restriction.
- Existing history is unaffected by policy changes.
- Configuration and policy are persisted together.

#### Associated Invariant

- INV-11 - Minimum Session Duration

#### Verification

- Automated policy, configuration and enforcement tests passed.
- Sessions below the default threshold discarded.
- Sessions exceeding the threshold retained.
- Configurable threshold verified following browser refresh.

#### Outstanding Improvements

- Move configuration persistence out of the presentation layer.
- Automated persistence and controller integration tests.
- Multi-tab concurrency protection.
