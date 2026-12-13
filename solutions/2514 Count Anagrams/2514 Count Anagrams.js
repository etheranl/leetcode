/**
 * @desc see:https://leetcode.com/problems/count-anagrams/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countAnagrams = function(s) {
  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    base %= MOD;
    while (exp > 0n) {
      if (exp & 1n) res = (res * base) % MOD;
      base = (base * base) % MOD;
      exp >>= 1n;
    }
    return res;
  };

  let ans = 1n;
  let mul = 1n;
  const cnt = new Int32Array(26);
  let len = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code === 32) {
      cnt.fill(0);
      len = 0;
    } else {
      len++;
      const idx = code - 97;
      cnt[idx]++;
      ans = (ans * BigInt(len)) % MOD;
      mul = (mul * BigInt(cnt[idx])) % MOD;
    }
  }
  return Number((ans * modPow(mul, MOD - 2n)) % MOD);
};
