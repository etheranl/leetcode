/**
 * @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number[]}
 */
var countSuffix = function(nums, target) {
  const n = nums.length, m = target.length;
  const sLen = n + 1 + m;
  const s = new Int32Array(sLen);
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    s[i] = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  s[n] = 0;
  for (let i = 0; i < m; i++) {
    s[n + 1 + i] = target[i];
    if (target[i] > maxVal) maxVal = target[i];
  }

  const z = new Int32Array(sLen);
  for (let i = 1, l = 0, r = 0; i < sLen; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < sLen && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  const prefix = new Int32Array(m);
  for (let i = 0; i + 1 < m; i++) {
    prefix[i + 1] = target[i] >= target[i + 1] ? prefix[i] : i + 1;
  }

  const cnt = new Int32Array(maxVal + 1);
  let nonZero = 0;
  for (let i = 0; i < n; i++) {
    if (cnt[nums[i]] === 0) nonZero++;
    cnt[nums[i]]++;
  }

  const result = new Array(m - n + 1);
  for (let i = 0; i < m; i++) {
    const x = target[i];
    if (cnt[x] === 0) nonZero++;
    cnt[x]--;
    if (cnt[x] === 0) nonZero--;

    const k = i - n + 1;
    if (k < 0) continue;

    if (nonZero === 0) {
      const hi = Math.min(z[n + 1 + k], n - 1);
      const lo = Math.max(prefix[i] - k, 0);
      result[k] = hi >= lo ? hi - lo + 1 : 0;
    } else {
      result[k] = 0;
    }

    const out = target[k];
    if (cnt[out] === 0) nonZero++;
    cnt[out]++;
    if (cnt[out] === 0) nonZero--;
  }
  return result;
};
