# Requirements

## Functional Requirements

| ID    | Requirement                                                     |
| ----- | --------------------------------------------------------------- |
| FR-01 | Import activity definitions from Obsidian                       |
| FR-02 | Display easily accessible activity buttons                      |
| FR-03 | Start and stop activity tracking                                |
| FR-04 | Switch between activities with one click                        |
| FR-05 | Display elapsed time for the active activity                    |
| FR-06 | Retain active sessions across application restarts              |
| FR-07 | Maintain historical activity records                            |
| FR-08 | Allow correction of recorded sessions                           |
| FR-09 | Display daily and weekly activity summaries                     |
| FR-10 | Export activity records as JSON and CSV                         |
| FR-11 | Restore activity records from a backup                          |
| FR-12 | Track secondary activities concurrently with primary activities |

## Non-Functional Requirements

| ID     | Requirement                                      |
| ------ | ------------------------------------------------ |
| NFR-01 | Operate locally without external hosting         |
| NFR-02 | Operate without an internet connection           |
| NFR-03 | Require minimal user interaction                 |
| NFR-04 | Protect personal data from unintended disclosure |
| NFR-05 | Support independent automated testing            |
| NFR-06 | Minimise operational and maintenance overhead    |

## Constraints

- No backend service required.
- No paid subscriptions.
- No unnecessary third-party dependencies.
- Personal configuration and records must remain
  separate from the public source repository.

## Evolution

Requirements will evolve through practical use,
observed friction and validated user needs.

Avoid speculative functionality.
