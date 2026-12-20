# Contributing to VCEP Commerce WorkLab

VCEP is intended to help commerce students learn through practical, case-based work. Feedback from educators, accessibility testers and software developers can help the project become more reliable and useful.

## Where to start

1. Read [README.md](README.md), [START_HERE.md](START_HERE.md) and [RIGHTS.md](RIGHTS.md).
2. Search existing [issues](https://github.com/vayentragurukula-ctrl/VCEP/issues) before reporting a problem.
3. For a feature or code contribution, first discuss its scope and applicable contribution/licensing terms with the maintainer. The repository is public but has no blanket open-source licence. [Rubric Score](open-source/rubric-score/README.md) is separately MIT-licensed; keep contributions to that module in its directory and use synthetic fixtures.
4. Keep proposals small, independently reviewable and focused on a measurable problem.

Useful feedback areas include setup documentation, keyboard accessibility, readability, low-spec-device performance, reproducible bugs, worksheet export reliability and test coverage. Do not submit proprietary curriculum, unauthorised third-party materials or live learner records.

## Reproducible issue reports

Include the affected branch/commit, expected behaviour, actual behaviour, steps to reproduce, browser/device or runtime versions, and a minimal synthetic example if appropriate. Redact names, emails, IDs, credentials and student work from screenshots and logs.

Suspected security vulnerabilities should follow [SECURITY.md](SECURITY.md), not a public issue containing exploit details.

## Proposed code changes

Once scope and rights are agreed:

- Prefer a focused branch and keep unrelated changes out of the diff.
- Use the documented local environment in [START_HERE.md](START_HERE.md).
- Preserve server-side authorization, cohort isolation, immutable submissions and curriculum-version compatibility.
- Add a focused regression test where behaviour changes; update related documentation.
- Report which of the existing type, lint, build and integration checks were actually run, including failures or skipped checks.
- For accessibility/UI changes, describe keyboard and relevant device checks. Do not claim tests that were not performed.
- Never commit secrets, production data, local database contents, private evidence files or unreviewed generated curriculum.

A maintainer should review a change for correctness, privacy, security and rights before merging. Contributions are not automatically accepted, and no response time or release commitment is promised.
