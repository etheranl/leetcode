/**
 * @desc see:https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} target
 * @return {number}
 */
var minimizeTheDifference = function(mat, target) {
  const m = mat.length;
  const maxSum = 70 * m;
  let possibleSums = new Set([0]);

  for (const row of mat) {
    const nextSums = new Set();
    for (const num of row) {
      for (const sum of possibleSums) {
        const newSum = sum + num;
        if (newSum <= target + maxSum) {
          nextSums.add(newSum);
        }
      }
    }
    possibleSums = nextSums;
  }

  let result = Infinity;
  for (const sum of possibleSums) {
    result = Math.min(result, Math.abs(sum - target));
  }

  return result;
};
