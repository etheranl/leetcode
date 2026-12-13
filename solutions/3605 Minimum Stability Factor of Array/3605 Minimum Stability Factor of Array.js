/**
 * @desc see:https://leetcode.com/problems/minimum-stability-factor-of-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maxC
 * @return {number}
 */
var minStable = function(nums, maxC) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };

  const n = nums.length;
  const k = 31 - Math.clz32(n);
  const st = Array.from({ length: k + 1 }, () => new Int32Array(n));
  for (let j = 0; j < n; j++) st[0][j] = nums[j];
  for (let i = 1; i <= k; i++) {
    const half = 1 << (i - 1);
    const limit = n - (1 << i) + 1;
    const prev = st[i - 1];
    const curr = st[i];
    for (let j = 0; j < limit; j++) {
      curr[j] = gcd(prev[j], prev[j + half]);
    }
  }

  const query = (l, r) => {
    const p = 31 - Math.clz32(r - l + 1);
    return gcd(st[p][l], st[p][r - (1 << p) + 1]);
  };

  const exceedsMaxC = (len) => {
    let cnt = 0;
    for (let i = 0; i + len - 1 < n; ) {
      if (query(i, i + len - 1) >= 2) {
        cnt++;
        if (cnt > maxC) return true;
        i += len;
      } else {
        i++;
      }
    }
    return false;
  };

  let left = 1;
  let right = n;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (exceedsMaxC(mid)) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return right;
};
