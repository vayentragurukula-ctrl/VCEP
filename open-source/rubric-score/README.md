# Rubric Score — a reusable educational utility

A small, dependency-free JavaScript module for criterion-based educational assessment. Built as a new standalone component for reuse by teachers, learning-platform developers and educational tools.

- Supports additive point rubrics and fractional scores.
- Distinguishes missing/ungraded criteria from a real zero.
- Reports progress and percentage on graded criteria; a final percentage is available only when all criteria are graded.
- Rejects duplicate criterion IDs, unknown score IDs and invalid marks.
- No network, database, learner identifiers, VCEP curriculum or proprietary dependencies.

## Use

Copy this directory (including its licence) into your project. Import `index.mjs` from a modern JavaScript ES module environment. No package installation is necessary.

```js
import { evaluateRubric } from "./index.mjs";

const feedback = evaluateRubric({
  criteria: [
    { id: "explanation", label: "Explanation", maxPoints: 4 },
    { id: "evidence", label: "Evidence", maxPoints: 6 }
  ],
  scores: { explanation: 3, evidence: 5 }
});

console.log(feedback.awardedPoints); // 8
console.log(feedback.possiblePoints); // 10
console.log(feedback.overallPercent); // 80
```

All examples are invented generic rubrics, not VCEP lesson or examination material.

### API

`evaluateRubric({ criteria, scores })` takes a non-empty array of criteria. Each has a unique ASCII identifier (letters, digits, underscores and hyphens), a non-empty label, and a finite positive `maxPoints`. Scores are a plain object keyed by criterion ID; omit ungraded criteria. Scores must be finite numbers from 0 through their respective maximum.

Returns the individual criterion results, total possible and awarded points, graded possible points, counts, completion state, graded-only percentage and final percentage. Percentages are rounded to two decimal places. Point arithmetic uses standard JavaScript floating-point numbers. `overallPercent` is `null` until complete; `gradedPercent` is `null` when nothing is graded.

Errors are thrown instead of silently accepting invalid inputs. The module does not determine pass/fail, handle weighted averaging, replace a teacher's professional judgment, or store student records. It is intended for ordinary educational rubrics, not exact-decimal high-stakes calculations or institutional grading policy.

## Test

From this directory, with Node.js 22.13 or later:

```sh
node --test index.test.mjs
```

No dependencies, build process, network access or credentials are needed.

## Contribution

Report reproducible bugs or propose tests through the [VCEP issue tracker](https://github.com/vayentragurukula-ctrl/VCEP/issues). Use synthetic examples only. Keep contributions to this module within its own directory.

## Licence boundary

The MIT licence in [LICENSE](LICENSE) applies to the original software, test and accompanying documentation **in this directory only**. It does not license the rest of VCEP, its course materials, branding, existing assets or third-party dependencies. See the [repository rights guidance](../../RIGHTS.md). This module is standalone and has not been integrated into VCEP's assessed grading workflow.
