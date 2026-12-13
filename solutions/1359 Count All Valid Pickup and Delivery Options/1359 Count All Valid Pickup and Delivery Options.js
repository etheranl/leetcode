/**
 * @desc see:https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countOrders(n) {
  const MOD = 1e9 + 7;
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = (result * (2 * i - 1) * i) % MOD;
  }

  return result;
}
