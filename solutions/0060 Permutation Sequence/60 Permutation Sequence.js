/**
 * @desc see:https://leetcode.com/problems/permutation-sequence/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function (n, k) {
  const digits = [], fact = [1];
  for (let i = 1; i <= n; i++) {
    digits.push(i);
    fact[i] = fact[i - 1] * i;
  }
  k--;
  let result = '';
  for (let i = n; i >= 1; i--) {
    const idx = Math.floor(k / fact[i - 1]);
    k %= fact[i - 1];
    result += digits.splice(idx, 1)[0];
  }
  return result;
};
