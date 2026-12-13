/**
 * @desc see:https://leetcode.com/problems/guess-number-higher-or-lower/description/
 */

/** 
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * var guess = function(num) {}
 */
var guessNumber = function (n) {
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (guess(mid) <= 0) hi = mid; else lo = mid + 1;
  }
  return lo;
};
