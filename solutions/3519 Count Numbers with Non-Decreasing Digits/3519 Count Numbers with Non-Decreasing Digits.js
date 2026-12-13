/**
 * @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/
 */

/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function(l, r, b) {
  const MOD = 1000000007n;
  const rVal = BigInt(r);
  const lVal = BigInt(l) - 1n;
  const rStr = rVal.toString(b);
  const maxN = rStr.length + b + 2;

  const fact = new Array(maxN + 1);
  const invFact = new Array(maxN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  }

  const modPow = (base, exp) => {
    let res = 1n;
    let a = base % MOD;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * a) % MOD;
      a = (a * a) % MOD;
      e >>= 1n;
    }
    return res;
  };

  invFact[maxN] = modPow(fact[maxN], MOD - 2n);
  for (let i = maxN; i >= 1; i--) {
    invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
  }

  const nCr = (n, k) => {
    if (k < 0 || k > n) return 0n;
    return (((fact[n] * invFact[k]) % MOD) * invFact[n - k]) % MOD;
  };

  const countStr = (s) => {
    const len = s.length;
    let res = 0n;
    let prev = 0;
    let ok = true;
    for (let i = 0; i < len; i++) {
      const d = s.charCodeAt(i) - 48;
      if (prev > d) {
        ok = false;
        break;
      }
      const rem = len - 1 - i;
      for (let j = prev; j < d; j++) {
        res = (res + nCr(b - j + rem - 1, rem)) % MOD;
      }
      prev = d;
    }
    if (ok) res = (res + 1n) % MOD;
    return res;
  };

  const ans = (countStr(rStr) - countStr(lVal.toString(b)) + MOD) % MOD;
  return Number(ans);
};
