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
