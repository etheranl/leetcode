/**
 * @desc see:https://leetcode.com/problems/subsequence-with-the-minimum-score/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minimumScore = function(s, t) {
  const m = s.length;
  const n = t.length;
  const g = new Int32Array(n + 1).fill(-1);
  g[n] = m;
  let right = n;
  for (let i = m - 1; i >= 0 && right > 0; i--) {
    if (s.charCodeAt(i) === t.charCodeAt(right - 1)) {
      right--;
      g[right] = i;
    }
  }
  let ans = right;
  if (ans === 0) return 0;

  let left = 0;
  let j = right;
  for (let i = 0; i < m && left < n; i++) {
    if (s.charCodeAt(i) === t.charCodeAt(left)) {
      while (j < n && g[j] <= i) j++;
      const score = j - left - 1;
      if (score < ans) ans = score;
      left++;
    }
  }
  return Math.max(0, ans);
};
