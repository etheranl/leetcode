/**
 * @desc see:https://leetcode.com/problems/prime-subset-selection-ii/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
var maxPrimeSubset = function(n, s) {
  const spf = new Int32Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > n || p > spf[i]) break;
      spf[i * p] = p;
    }
  }

  const m = primes.length;
  const stride = s + 1;
  const INF = 10000;
  const dp = new Int16Array((m + 1) * stride).fill(INF);
  dp[m * stride] = 0;

  for (let i = m - 1; i >= 0; i--) {
    const p = primes[i];
    const curOff = i * stride;
    const nxtOff = (i + 1) * stride;
    for (let j = 0; j <= s; j++) {
      let best = dp[nxtOff + j];
      if (j >= p) {
        const take = dp[nxtOff + j - p] + 1;
        if (take < best) best = take;
      }
      dp[curOff + j] = best;
    }
  }

  let target = 0;
  for (let j = s; j >= 0; j--) {
    if (dp[j] < INF) {
      target = j;
      break;
    }
  }

  const result = [];
  for (let i = 0; i < m; i++) {
    const p = primes[i];
    if (target < p) break;
    if (dp[(i + 1) * stride + target - p] === dp[i * stride + target] - 1) {
      result.push(p);
      target -= p;
    }
  }
  return result;
};
