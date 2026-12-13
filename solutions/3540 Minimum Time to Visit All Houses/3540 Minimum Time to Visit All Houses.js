/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/
 */

var minTotalTime = function(forward, backward, queries) {
  const n = forward.length;
  const pFwd = new Float64Array(2 * n + 1);
  const pBwd = new Float64Array(2 * n + 1);
  for (let i = 0; i < 2 * n; i++) {
    const idx = i < n ? i : i - n;
    pFwd[i + 1] = pFwd[i] + forward[idx];
    pBwd[i + 1] = pBwd[i] + backward[idx];
  }

  let ans = 0;
  let prev = 0;
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (prev > q) {
      ans += Math.min(pFwd[q + n] - pFwd[prev], pBwd[prev + 1] - pBwd[q + 1]);
    } else if (prev < q) {
      ans += Math.min(pFwd[q] - pFwd[prev], pBwd[prev + n + 1] - pBwd[q + 1]);
    }
    prev = q;
  }
  return ans;
};
