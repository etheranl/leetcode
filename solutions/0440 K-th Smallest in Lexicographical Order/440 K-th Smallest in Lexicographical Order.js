/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function (n, k) {
  const countSteps = (prefix) => {
    let steps = 0, first = prefix, next = prefix + 1;
    while (first <= n) {
      steps += Math.min(n + 1, next) - first;
      first *= 10;
      next *= 10;
    }
    return steps;
  };
  let cur = 1;
  k--;
  while (k > 0) {
    const steps = countSteps(cur);
    if (steps <= k) {
      k -= steps;
      cur++;
    } else {
      k--;
      cur *= 10;
    }
  }
  return cur;
};
