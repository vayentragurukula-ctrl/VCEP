# VCEP Commerce WorkLab — proposed development roadmap

This is a proposed priority sequence for maintainer review, not a promise of features, delivery dates, funding or current institutional adoption. Existing implementation limits are recorded in [README.md](README.md).

| Horizon | Priority | Evidence of completion |
| --- | --- | --- |
| First 30 days | Reproducible local setup and issue triage | Fresh-clone setup recorded; documented runtime and checks; regression issues reproducible with synthetic fixtures |
| First 30 days | Rights inventory and potential reusable-code boundary | Review ownership and dependency notices; identify candidate components separately from curriculum and third-party assets; obtain owner approval before any licence grant |
| Months 2–3 | Quality, accessibility and responsive UX | Automated checks plus recorded keyboard, contrast, screen-reader and low-spec-device testing; fix verified high-impact defects |
| Months 2–3 | Privacy and secure operations | Review role/cohort isolation, upload controls, identity boundary, retention and incident process; test only authorised environments |
| Months 3–4 | Institutional pilot readiness | Test an isolated end-to-end cohort flow; document backup/restore, monitoring and identity-provider integration; obtain necessary permissions before real learner participation |
| Months 4–6 | Reusable educational tooling | If approved after rights review, publish a narrowly scoped, separately licensed component with synthetic examples, install instructions and tests |
| Months 4–6 | Evidence and maintenance | Document genuine pilot results, issue response and fixes; report limitations and measured adoption only where consent and records support them |

## Released reusable component

[Rubric Score](open-source/rubric-score/README.md) is a standalone, separately MIT-licensed educational scoring utility with synthetic examples. Its independent test suite is documented in the component directory. This release does not change the assessed VCEP workflow.

## Additional candidate reusable components (not yet approved for release)

- Generic worksheet validation and export utilities using invented sample data.
- Accessible assessment and rubric UI primitives independent of curriculum.
- Generic learning progress components and isolated test fixtures.

These are candidates for evaluation, not a present licence grant or an assertion that all dependencies or assets are owned by VCEP.

## Explicitly outside this roadmap

No automatic publication of proprietary course materials, case datasets, unreleased answer keys, learner submissions, college business records, credentials, private configuration or commercial platform source.

Track actual changes through issues, commits and pull requests; revise priorities as evidence and maintainer capacity change.
