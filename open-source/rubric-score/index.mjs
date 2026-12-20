// SPDX-License-Identifier: MIT
/**
 * Calculate additive, criterion-based scores without identifying learner data.
 * Scores may be partial. Missing criteria are ungraded, not zero.
 * @param {{criteria: Array<{id: string, label: string, maxPoints: number}>,
 * scores?: Record<string, number>}} input
 */
export function evaluateRubric({ criteria, scores = {} } = {}) {
  if (!Array.isArray(criteria) || criteria.length === 0) {
    throw new TypeError("criteria must be a non-empty array");
  }
  if (scores === null || typeof scores !== "object" ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(scores))) {
    throw new TypeError("scores must be a plain object");
  }
  const seen = new Set();
  let possiblePoints = 0, gradedPossiblePoints = 0, awardedPoints = 0;
  let gradedCount = 0;
  const results = Array.from(criteria, (criterion) => {
    if (!criterion || typeof criterion !== "object") {
      throw new TypeError("each criterion must be an object");
    }
    const { id, label, maxPoints } = criterion;
    if (typeof id !== "string" || !/^[A-Za-z0-9_-]+$/.test(id) || seen.has(id)) {
      throw new TypeError("criterion IDs must be unique, non-empty ASCII letters, numbers, underscores or hyphens");
    }
    if (typeof label !== "string" || !label.trim()) {
      throw new TypeError("criterion labels must be non-empty strings");
    }
    if (!Number.isFinite(maxPoints) || maxPoints <= 0) {
      throw new RangeError("maxPoints must be a positive finite number");
    }
    seen.add(id);
    possiblePoints += maxPoints;
    const graded = Object.hasOwn(scores, id);
    let points = null;
    if (graded) {
      points = scores[id];
      if (!Number.isFinite(points) || points < 0 || points > maxPoints) {
        throw new RangeError(`score for "${id}" must be a finite number between 0 and ${maxPoints}`);
      }
      gradedCount++;
      awardedPoints += points;
      gradedPossiblePoints += maxPoints;
    }
    return { id, label, maxPoints, points, graded };
  });
  for (const id of Object.keys(scores)) {
    if (!seen.has(id)) throw new TypeError(`unknown criterion: "${id}"`);
  }
  if (![possiblePoints, gradedPossiblePoints, awardedPoints].every(Number.isFinite)) {
    throw new RangeError("rubric totals must be finite");
  }
  const complete = gradedCount === results.length;
  const percent = (part, whole) => Math.round((part / whole) * 10000) / 100;
  return {
    results,
    possiblePoints,
    gradedPossiblePoints,
    awardedPoints,
    gradedCount,
    criterionCount: results.length,
    complete,
    gradedPercent: gradedCount ? percent(awardedPoints, gradedPossiblePoints) : null,
    overallPercent: complete ? percent(awardedPoints, possiblePoints) : null
  };
}
