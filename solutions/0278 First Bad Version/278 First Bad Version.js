/**
 * @desc see:https://leetcode.com/problems/first-bad-version/description/
 */

/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */
var solution = function (isBadVersion) {
  return function (n) {
    let lo = 1, hi = n;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (isBadVersion(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
  };
};
