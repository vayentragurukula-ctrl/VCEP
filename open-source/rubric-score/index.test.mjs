// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import { evaluateRubric } from "./index.mjs";

const criteria = [
  { id: "clarity", label: "Clarity", maxPoints: 4 },
  { id: "reasoning", label: "Reasoning", maxPoints: 6 }
];

test("complete rubric returns additive points and percentage", () => {
  const r = evaluateRubric({ criteria, scores: { clarity: 3, reasoning: 5 } });
  assert.equal(r.awardedPoints, 8);
  assert.equal(r.possiblePoints, 10);
  assert.equal(r.overallPercent, 80);
  assert.equal(r.complete, true);
  assert.equal(r.gradedCount, 2);
});
test("ungraded criterion is distinct from an awarded zero", () => {
  const r = evaluateRubric({ criteria, scores: { clarity: 0 } });
  assert.equal(r.results[0].graded, true);
  assert.equal(r.results[0].points, 0);
  assert.equal(r.results[1].points, null);
  assert.equal(r.gradedPossiblePoints, 4);
  assert.equal(r.gradedPercent, 0);
  assert.equal(r.overallPercent, null);
  assert.equal(r.complete, false);
});
test("no scores are not reported as a failing grade", () => {
  const r = evaluateRubric({ criteria });
  assert.equal(r.gradedCount, 0);
  assert.equal(r.gradedPercent, null);
  assert.equal(r.overallPercent, null);
});
test("fractional scores and rounded percentages", () => {
  const r = evaluateRubric({ criteria: [{ id: "x", label: "X", maxPoints: 3 }], scores: { x: 1 } });
  assert.equal(r.overallPercent, 33.33);
  const f = evaluateRubric({ criteria, scores: { clarity: 2.5, reasoning: 6 } });
  assert.equal(f.awardedPoints, 8.5);
  assert.equal(f.overallPercent, 85);
});
test("rejects invalid or duplicate criteria", () => {
  assert.throws(() => evaluateRubric({ criteria: [] }), TypeError);
  assert.throws(() => evaluateRubric({ criteria: [...criteria, criteria[0]] }), TypeError);
  assert.throws(() => evaluateRubric({ criteria: [{ id: "bad id", label: "X", maxPoints: 1 }] }), TypeError);
  assert.throws(() => evaluateRubric({ criteria: [{ id: "x", label: "", maxPoints: 1 }] }), TypeError);
  for (const maxPoints of [0, -1, Infinity, NaN, "10"]) {
    assert.throws(() => evaluateRubric({ criteria: [{ id: "x", label: "X", maxPoints }] }), RangeError);
  }
});
test("rejects out-of-range, non-numeric and unknown scores", () => {
  for (const clarity of [-1, 5, Infinity, NaN, "3", null, undefined]) {
    assert.throws(() => evaluateRubric({ criteria, scores: { clarity } }), RangeError);
  }
  assert.throws(() => evaluateRubric({ criteria, scores: { other: 1 } }), TypeError);
  assert.throws(() => evaluateRubric({ criteria, scores: [] }), TypeError);
});
test("does not mutate inputs and uses only own scores", () => {
  const c = Object.freeze([{ id: "constructor", label: "A", maxPoints: 1 }]);
  assert.equal(evaluateRubric({ criteria: c, scores: Object.freeze({}) }).complete, false);
  const s = Object.freeze(Object.assign(Object.create(null), { constructor: 1 }));
  assert.equal(evaluateRubric({ criteria: c, scores: s }).overallPercent, 100);
});
test("rejects overflowing totals", () => {
  const c = [{ id: "a", label: "A", maxPoints: Number.MAX_VALUE }, { id: "b", label: "B", maxPoints: Number.MAX_VALUE }];
  assert.throws(() => evaluateRubric({ criteria: c }), RangeError);
});
