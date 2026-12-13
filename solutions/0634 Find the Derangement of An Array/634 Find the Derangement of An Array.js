/**
 * @desc see:https://leetcode.com/problems/find-the-derangement-of-an-array/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findDerangement = function(n) {
  const MOD = 1e9 + 7;
  if (n === 1) return 0;
  if (n === 2) return 1;

  let prev2 = 0;
  let prev1 = 1;
  for (let i = 3; i <= n; i++) {
    const current = ((i - 1) * (prev1 + prev2)) % MOD;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
};
