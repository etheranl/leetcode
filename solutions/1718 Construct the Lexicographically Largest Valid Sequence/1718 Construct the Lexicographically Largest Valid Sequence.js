/**
 * @desc see:https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var constructDistancedSequence = function(n) {
  const result = new Array(2 * n - 1).fill(0);
  const group = new Array(n + 1).fill(false);

  backtrack(0);

  function backtrack(index) {
    if (index === 2 * n - 1) {
      return true;
    } else if (result[index] !== 0) {
      return backtrack(index + 1);
    }
    for (let num = n; num >= 1; num--) {
      if (group[num]) {
        continue;
      }
      group[num] = true;
      result[index] = num;
      if (num === 1 || (index + num < 2 * n - 1 && result[index + num] === 0)) {
        if (num > 1) {
          result[index + num] = num;
        }
        if (backtrack(index + 1)) {
          return true;
        }
        if (num > 1) {
          result[index + num] = 0;
        }
      }
      result[index] = 0;
      group[num] = false;
    }
    return false;
  }

  return result;
};
