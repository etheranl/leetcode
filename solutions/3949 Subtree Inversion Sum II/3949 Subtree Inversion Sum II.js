/**
 * @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/
 */

var subtreeInversionSum = function(edges, nums, k) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const half = k >> 1;
  const makeDp = (val) => new Float64Array(k).fill(val);
  const stk = [[0, -1, 0, makeDp(nums[0]), makeDp(nums[0])]];

  while (stk.length > 0) {
    const top = stk[stk.length - 1];
    const u = top[0], p = top[1];
    const neighbors = adj[u];
    while (top[2] < neighbors.length && neighbors[top[2]] === p) top[2]++;

    if (top[2] < neighbors.length) {
      const v = neighbors[top[2]++];
      stk.push([v, u, 0, makeDp(nums[v]), makeDp(nums[v])]);
    } else {
      stk.pop();
      const dp1 = top[3], dp2 = top[4];
      const mx = Math.max(dp1[0], -dp2[k - 1]);
      const mn = Math.min(dp2[0], -dp1[k - 1]);
      for (let i = k - 1; i > 0; i--) {
        dp1[i] = dp1[i - 1];
        dp2[i] = dp2[i - 1];
      }
      dp1[0] = mx;
      dp2[0] = mn;

      if (stk.length === 0) return dp1[0];
      const parentTop = stk[stk.length - 1];
      const pDp1 = parentTop[3], pDp2 = parentTop[4];
      for (let i = 0; i < half; i++) {
        const j = k - 2 - i;
        pDp1[i] = Math.max(pDp1[i] + dp1[j], pDp1[j] + dp1[i]);
        pDp2[i] = Math.min(pDp2[i] + dp2[j], pDp2[j] + dp2[i]);
      }
      for (let i = half; i < k; i++) {
        pDp1[i] += dp1[i];
        pDp2[i] += dp2[i];
      }
      for (let i = k - 2; i >= 0; i--) {
        if (pDp1[i + 1] > pDp1[i]) pDp1[i] = pDp1[i + 1];
        if (pDp2[i + 1] < pDp2[i]) pDp2[i] = pDp2[i + 1];
      }
    }
  }
  return 0;
};
