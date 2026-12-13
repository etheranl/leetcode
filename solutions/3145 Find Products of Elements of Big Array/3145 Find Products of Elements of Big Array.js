/**
 * @desc see:https://leetcode.com/problems/find-products-of-elements-of-big-array/description/
 */

/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var findProductsOfElements = function(queries) {
  const M = 50;
  const pow2 = new Array(M + 1);
  const cnt = new Array(M + 1);
  const sumExp = new Array(M + 1);
  pow2[0] = 1n;
  cnt[0] = 0n;
  sumExp[0] = 0n;
  for (let i = 1; i <= M; i++) {
    pow2[i] = pow2[i - 1] * 2n;
    cnt[i] = cnt[i - 1] * 2n + pow2[i - 1];
    sumExp[i] = sumExp[i - 1] * 2n + pow2[i - 1] * BigInt(i - 1);
  }

  function numIdxAndSum(x) {
    let idx = 0n;
    let total = 0n;
    for (let i = M; i >= 0 && x > 0n; i--) {
      if (x >= pow2[i]) {
        idx += cnt[i];
        total += sumExp[i];
        x -= pow2[i];
        total += (x + 1n) * BigInt(i);
        idx += x + 1n;
      }
    }
    return [idx, total];
  }

  function prefixExpSum(k) {
    let lo = 0n;
    let hi = pow2[M];
    while (lo < hi) {
      const mid = (lo + hi + 1n) >> 1n;
      const [idx] = numIdxAndSum(mid);
      if (idx < k) {
        lo = mid;
      } else {
        hi = mid - 1n;
      }
    }
    let [idx, total] = numIdxAndSum(lo);
    let rem = k - idx;
    const x = lo + 1n;
    for (let bit = 0; rem > 0n; bit++) {
      if ((x & pow2[bit]) !== 0n) {
        total += BigInt(bit);
        rem--;
      }
    }
    return total;
  }

  function modPow2(exp, mod) {
    if (mod === 1) return 0;
    let ans = 1;
    let base = 2 % mod;
    while (exp > 0n) {
      if ((exp & 1n) === 1n) ans = (ans * base) % mod;
      base = (base * base) % mod;
      exp >>= 1n;
    }
    return ans;
  }

  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const left = BigInt(queries[i][0]);
    const right = BigInt(queries[i][1]);
    const mod = queries[i][2];
    const exp = prefixExpSum(right + 1n) - prefixExpSum(left);
    ans[i] = modPow2(exp, mod);
  }
  return ans;
};
