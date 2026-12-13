/**
 * @desc see:https://leetcode.com/problems/string-transformation/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function(s, t, k) {
  const MOD = 1000000007n;
  const n = s.length;

  const matMul = (a, b) => [
    [
      (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD,
      (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD,
    ],
    [
      (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD,
      (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD,
    ],
  ];

  let res = [
    [1n, 0n],
    [0n, 1n],
  ];
  let base = [
    [0n, 1n],
    [BigInt(n - 1), BigInt(n - 2)],
  ];
  let exp = BigInt(k);
  while (exp > 0n) {
    if (exp & 1n) res = matMul(res, base);
    base = matMul(base, base);
    exp >>= 1n;
  }
  const dp0 = Number(res[0][0]);
  const dp1 = Number(res[0][1]);

  const combined = s + t + t;
  const len = combined.length;
  const z = new Int32Array(len);
  for (let i = 1, l = 0, r = 0; i < len; i++) {
    if (i <= r && z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      let zi = Math.max(0, r - i + 1);
      while (
        i + zi < len &&
        combined.charCodeAt(i + zi) === combined.charCodeAt(zi)
      ) {
        zi++;
      }
      z[i] = zi;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  const MOD_NUM = 1000000007;
  let ans = 0;
  for (let i = n; i < n * 2; i++) {
    if (z[i] >= n) {
      ans += i === n ? dp0 : dp1;
      if (ans >= MOD_NUM) ans -= MOD_NUM;
    }
  }
  return ans;
};
