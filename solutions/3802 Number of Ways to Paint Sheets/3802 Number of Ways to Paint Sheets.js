/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/
 */

var numberOfWays = function(n, limit) {
  const MOD = 1000000007;
  const m = limit.length;
  const arr = new Array(m);
  for (let i = 0; i < m; i++) {
    arr[i] = limit[i] < n - 1 ? limit[i] : n - 1;
  }
  arr.sort((a, b) => a - b);
  const suffix = new Float64Array(m + 1);
  for (let i = m - 1; i >= 0; i--) {
    suffix[i] = suffix[i + 1] + arr[i];
  }
  let result = 0;
  for (let i = m - 1, j = 0; i >= 0; i--) {
    while (j < m && arr[i] + arr[j] < n) {
      j++;
    }
    let cnt = (arr[i] - n + 1) * (m - j) + suffix[j];
    if (i >= j) {
      cnt -= 2 * arr[i] - n + 1;
    }
    result = (result + cnt) % MOD;
  }
  return result;
};
