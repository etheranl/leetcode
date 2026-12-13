/**
 * @desc see:https://leetcode.com/problems/h-index/description/
 */

/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function (citations) {
  const n = citations.length, count = new Array(n + 1).fill(0);
  for (const c of citations) count[Math.min(c, n)]++;
  for (let h = n, total = 0; h >= 0; h--) {
    total += count[h];
    if (total >= h) return h;
  }
  return 0;
};
