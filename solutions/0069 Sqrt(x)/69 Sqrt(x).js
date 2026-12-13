/**
 * @desc see:https://leetcode.com/problems/sqrtx/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  let lo = 0, hi = x;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (mid * mid <= x) lo = mid; else hi = mid - 1;
  }
  return lo;
};
