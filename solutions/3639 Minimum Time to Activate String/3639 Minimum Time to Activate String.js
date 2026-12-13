/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-activate-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} order
 * @param {number} k
 * @return {number}
 */
var minTime = function(s, order, k) {
  const n = s.length;
  let cnt = (n * (n + 1)) / 2;
  if (cnt < k) return -1;

  const left = new Int32Array(n);
  const right = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    left[i] = i - 1;
    right[i] = i + 1;
  }

  for (let t = n - 1; t >= 0; t--) {
    const i = order[t];
    const l = left[i];
    const r = right[i];
    cnt -= (i - l) * (r - i);
    if (cnt < k) return t;
    if (l >= 0) right[l] = r;
    if (r < n) left[r] = l;
  }
  return 0;
};
