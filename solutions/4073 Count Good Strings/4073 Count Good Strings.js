/**
 * @desc see:https://leetcode.com/problems/count-good-strings/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countGoodStrings = function(n) {
  const MOD = 1000000007n;
  let k = BigInt(n);
  let r00 = 1n, r01 = 0n, r10 = 0n, r11 = 1n;
  let a00 = 1n, a01 = 1n, a10 = 1n, a11 = 0n;
  while (k > 0n) {
    if (k & 1n) {
      const n00 = (r00 * a00 + r01 * a10) % MOD;
      const n01 = (r00 * a01 + r01 * a11) % MOD;
      const n10 = (r10 * a00 + r11 * a10) % MOD;
      const n11 = (r10 * a01 + r11 * a11) % MOD;
      r00 = n00; r01 = n01; r10 = n10; r11 = n11;
    }
    const n00 = (a00 * a00 + a01 * a10) % MOD;
    const n01 = (a00 * a01 + a01 * a11) % MOD;
    const n10 = (a10 * a00 + a11 * a10) % MOD;
    const n11 = (a10 * a01 + a11 * a11) % MOD;
    a00 = n00; a01 = n01; a10 = n10; a11 = n11;
    k >>= 1n;
  }
  return Number((2n * r01) % MOD);
};
