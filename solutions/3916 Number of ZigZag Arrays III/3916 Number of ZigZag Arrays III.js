/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/
 */

var zigZagArrays = function(n, l, r) {
  const MOD = 1000000007;
  const MODn = 1000000007n;

  const evalF = (x) => {
    let dp = new Int32Array(x);
    let next = new Int32Array(x);
    for (let i = 0; i < x; i++) dp[i] = i;
    for (let step = 0; step < n - 2; step++) {
      next[0] = 0;
      for (let i = 0; i < x - 1; i++) {
        let v = next[i] + dp[x - 1 - i];
        if (v >= MOD) v -= MOD;
        next[i + 1] = v;
      }
      const tmp = dp;
      dp = next;
      next = tmp;
    }
    let total = 0;
    for (let i = 0; i < x; i++) {
      total += dp[i];
      if (total >= MOD) total -= MOD;
    }
    return (total * 2) % MOD;
  };

  const m = r - l + 1;
  if (m <= n + 1) {
    return evalF(m);
  }

  const inv = new Array(n + 1);
  const invFact = new Array(n + 1);
  inv[0] = 1n;
  inv[1] = 1n;
  invFact[0] = 1n;
  invFact[1] = 1n;
  for (let i = 2; i <= n; i++) {
    inv[i] = ((MODn - MODn / BigInt(i)) * inv[Number(MODn % BigInt(i))]) % MODn;
    invFact[i] = (invFact[i - 1] * inv[i]) % MODn;
  }

  const prefix = new Array(n + 2);
  prefix[0] = 1n;
  for (let i = 0; i <= n; i++) {
    prefix[i + 1] = (prefix[i] * BigInt(m - 1 - i)) % MODn;
  }
  const suffix = new Array(n + 2);
  suffix[n + 1] = 1n;
  for (let i = n; i >= 0; i--) {
    suffix[i] = (suffix[i + 1] * BigInt(m - 1 - i)) % MODn;
  }

  let ans = 0n;
  for (let i = 0; i <= n; i++) {
    const y = BigInt(evalF(i + 1));
    if (y === 0n) continue;
    let term = (((((y * prefix[i]) % MODn) * suffix[i + 1]) % MODn) * invFact[i]) % MODn;
    term = (term * invFact[n - i]) % MODn;
    if ((n - i) & 1) {
      ans = (ans + MODn - term) % MODn;
    } else {
      ans = (ans + term) % MODn;
    }
  }
  return Number(ans);
};
