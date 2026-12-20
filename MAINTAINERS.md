# Maintenance and impact plan

VCEP is a developing educational technology project intended for practical commerce learning. The public repository provides evidence of the ongoing engineering work. Community adoption and institutional outcomes have not yet been independently established here.

## Proposed maintenance workflow

| Activity | Responsible practice |
| --- | --- |
| Issue triage | Check reproducibility, assign priority, separate bugs from feature requests and security concerns |
| Pull request review | Review scope, rights, privacy, tests and backward compatibility; document decisions |
| Regression protection | Add minimal synthetic test cases and keep type, lint, build and integration checks reproducible |
| Release management | Record version, changes, limitations, migration notes and checks actually performed |
| Documentation | Keep setup instructions and known limitations aligned with implementation |
| Security | Review dependencies and role/data boundaries; handle reports privately and use only authorised test systems |

AI-assisted maintenance could support test generation, documentation review, dependency review, issue reproduction and pull request review. Maintainers remain responsible for verifying outcomes and avoiding disclosure of student records, credentials and unpublished curriculum.

## Evidence to collect over time

Track only real, verifiable evidence and distinguish objectives from results:

- Accepted contributions, resolved issues, release notes and reviewed changes.
- Setup success, regression-test results and demonstrated accessibility improvements.
- Pilot participation and feedback, recorded with appropriate consent and without identifying learners.
- Reuse of any separately licensed component, supported by actual project references or maintainer feedback.

Publish aggregate outcomes only when measured and authorised. Do not publish personal information or represent planned adoption, invented downloads, or targets as verified usage.

## Near-term focus

Follow the proposed [roadmap](ROADMAP.md) and [rights review](RIGHTS.md). Before inviting wider code reuse, obtain owner approval for the precise components and terms of release.

The repository has no blanket open-source licence. [Rubric Score](open-source/rubric-score/README.md) is a separately MIT-licensed, dependency-free component with synthetic examples and tests. Track its actual contributions and reuse; broader educational infrastructure remains subject to the rights review.
