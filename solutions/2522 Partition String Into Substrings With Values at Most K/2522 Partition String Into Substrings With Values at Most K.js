/**
 * @desc see:https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minimumPartition = function(s, k) {
  let result = 1;
  let current = 0;

  for (const digit of s) {
    const value = current * 10 + Number(digit);
    if (value <= k) {
      current = value;
    } else {
      if (Number(digit) > k) return -1;
      current = Number(digit);
      result++;
    }
  }

  return result;
};
