/**
 * @desc see:https://leetcode.com/problems/maximum-capacity-within-budget/description/
 */

/**
 * @param {number[]} costs
 * @param {number[]} capacity
 * @param {number} budget
 * @return {number}
 */
var maxCapacity = function(costs, capacity, budget) {
  const items = [];
  for (let i = 0; i < costs.length; i++) {
    if (costs[i] < budget) {
      items.push([costs[i], capacity[i]]);
    }
  }
  const m = items.length;
  if (m === 0) return 0;
  items.sort((a, b) => a[0] - b[0]);
  const prefMax = new Int32Array(m);
  prefMax[0] = items[0][1];
  for (let i = 1; i < m; i++) {
    prefMax[i] = Math.max(prefMax[i - 1], items[i][1]);
  }
  let ans = 0;
  let p = m - 1;
  for (let j = 0; j < m; j++) {
    const costJ = items[j][0];
    const capJ = items[j][1];
    if (capJ > ans) ans = capJ;
    while (p >= 0 && items[p][0] + costJ >= budget) {
      p--;
    }
    const idx = p < j - 1 ? p : j - 1;
    if (idx >= 0) {
      const cand = capJ + prefMax[idx];
      if (cand > ans) ans = cand;
    }
  }
  return ans;
};
