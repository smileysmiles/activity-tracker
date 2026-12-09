# Invariants

## Activity Tracking

### INV-01 - Activity Concurrency

Only one primary activity may be active at any time.

Secondary activities, such as exercise, may run
concurrently with a primary activity.

Starting or stopping a secondary activity must not
affect the active primary session.

### INV-02 - Session Integrity

A completed session must have an end time equal to
or later than its start time.

### INV-03 - Activity Switching

Starting another activity must close the current
session without losing recorded time.

## Data Integrity

### INV-04 - Persistent State

An application restart must not lose committed
activity records or the active session.

### INV-05 - Activity Identity

Historical sessions must retain their activity
identity even if activity definitions change.

### INV-06 - Accurate Reporting

Reported durations must be derived from recorded
session timestamps.

### INV-07 - Import Integrity

Invalid imports must not modify existing valid data.

## Security and Privacy

### INV-08 - Local Data Ownership

Personal activity records must not be transmitted
externally by the application.

### INV-09 - Data Separation

Personal records and configuration must not be
committed to the public source repository.

### INV-10 - Reporting Integrity

Concurrent secondary activities must be reported
separately and must not inflate primary activity
totals.

### INV-11 - Minimum Session Duration

A completed activity session must not be retained
in session history if its duration is below the
configured minimum session duration.

- The threshold must be configurable.
- The rule applies to primary and secondary activities.
- The rule applies to explicit stops and activity switching.
- Discarded sessions must not contribute to reporting.
- Discarding a session must not affect concurrent activities.

## Assurance

Every invariant should have an associated
verification mechanism.

Prefer automated verification wherever practical.

Changes to invariants must be deliberate and
documented with their rationale.
