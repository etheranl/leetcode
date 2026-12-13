/**
 * @desc see:https://leetcode.com/problems/smallest-good-base/description/
 */

/**
 * @param {string} n
 * @return {string}
 */
var smallestGoodBase = function (n) {
  const num = BigInt(n);
  for (let m = Math.floor(Math.log2(Number(num))) + 1; m >= 2; m--) {
    let lo = 2n, hi = BigInt(Math.floor(Math.pow(Number(num), 1 / m))) + 1n;
    while (lo <= hi) {
      const mid = (lo + hi) / 2n;
      let sum = 0n;
      for (let i = 0; i <= m; i++) sum = sum * mid + 1n;
      if (sum === num) return mid.toString();
      if (sum < num) lo = mid + 1n; else hi = mid - 1n;
    }
  }
  return (num - 1n).toString();
};
