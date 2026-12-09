# Kaizen

## Purpose

Continuously improve the product and our approach
to engineering through observation, experimentation
and evidence.

## Observations

| ID     | Observation                                                          | Potential Improvement                                   |
| ------ | -------------------------------------------------------------------- | ------------------------------------------------------- |
| OBS-01 | Unnecessary testing dependencies introduced security vulnerabilities | Minimise dependencies                                   |
| OBS-02 | GitHub credentials lacked repository permissions                     | Document repository setup golden path                   |
| OBS-03 | Exercise can overlap with primary activities                         | Discover concurrency requirements before implementation |
| OBS-04 | Third-party plugin assurance became disproportionate                 | Establish risk-based assurance                          |

## Experiments

| ID     | Hypothesis                                            | Outcome |
| ------ | ----------------------------------------------------- | ------- |
| EXP-01 | Lightweight requirements and invariants reduce rework | Pending |
| EXP-02 | Minimal dependencies reduce maintenance overhead      | Pending |

## Lessons Learnt

- Removing an unnecessary dependency can be better
  than repeatedly attempting to patch it.
- Early stakeholder review can reveal missing
  architectural requirements.
- Security assurance should be proportionate to risk.

## Improvement Backlog

- Reusable repository setup guidance.
- Automated dependency checks.
- Automated invariant verification.
- Reusable release workflow.

## Working Philosophy

- Observe before changing.
- Prefer evidence over assumptions.
- Improve incrementally.
- Challenge unnecessary complexity.
- Avoid process for the sake of process.
