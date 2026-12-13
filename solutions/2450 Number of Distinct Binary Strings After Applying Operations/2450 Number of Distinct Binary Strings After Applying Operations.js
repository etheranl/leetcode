/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countDistinctStrings = function(s, k) {
  if (s.length <= 0) {
    return -1;
  }

  const MOD = 1e9 + 7;
  let n = s.length - k + 1;
  let result = 1;

  while (n > 0) {
    result = (result << 1) % MOD;
    n--;
  }

  return result;
};
