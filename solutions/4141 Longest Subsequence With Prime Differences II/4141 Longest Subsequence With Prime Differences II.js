/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function(nums) {
  function modPow(base, exp, mod) {
    let res = 1;
    base %= mod;
    while (exp > 0) {
      if (exp & 1) res = (res * base) % mod;
      base = (base * base) % mod;
      exp >>>= 1;
    }
    return res;
  }

  function isPrime(x) {
    if (x < 2) return false;
    if (x === 2 || x === 3 || x === 5 || x === 7 || x === 11 || x === 13 || x === 17 || x === 19 || x === 23 || x === 29) return true;
    if (x % 2 === 0 || x % 3 === 0 || x % 5 === 0 || x % 7 === 0 || x % 11 === 0 || x % 13 === 0 || x % 17 === 0 || x % 19 === 0 || x % 23 === 0 || x % 29 === 0) return false;
    if (x < 961) return true;
    let d = x - 1, s = 0;
    while ((d & 1) === 0) {
      d >>>= 1;
      s++;
    }
    const bases = [2, 7, 61];
    for (let i = 0; i < 3; i++) {
      let v = modPow(bases[i], d, x);
      if (v === 1 || v === x - 1) continue;
      let comp = true;
      for (let r = 1; r < s; r++) {
        v = (v * v) % x;
        if (v === x - 1) {
          comp = false;
          break;
        }
      }
      if (comp) return false;
    }
    return true;
  }

  const n = nums.length;
  const buckets = [[], []];
  let maxLen = 0;

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    let best = 1;
    for (let len = maxLen; len >= 1; len--) {
      const bucket = buckets[len];
      let found = false;
      for (let j = 0; j < bucket.length; j++) {
        const y = bucket[j];
        const diff = x >= y ? x - y : y - x;
        if (isPrime(diff)) {
          best = len + 1;
          found = true;
          break;
        }
      }
      if (found) break;
    }
    if (best > maxLen) {
      maxLen = best;
      if (!buckets[best]) buckets[best] = [];
    }
    buckets[best].push(x);
  }
  return maxLen;
};
