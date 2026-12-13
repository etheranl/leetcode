/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
  const n = nums.length;
  const p1 = new Float64Array(n + 1);
  const p2 = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    p1[i + 1] = p1[i] + nums[i];
    p2[i + 1] = p2[i] + cost[i];
  }
  const hullA = [];
  const hullB = [];
  let head = 0;

  const isBad = (a1, b1, a2, b2, a3, b3) =>
    BigInt(b2 - b3) * BigInt(a2 - a1) >= BigInt(b1 - b2) * BigInt(a3 - a2);

  let dp = 0;
  for (let i = n - 1; i >= 0; i--) {
    const a = -p1[i + 1];
    const b = dp + p1[i + 1] * p2[i + 1];
    while (
      hullA.length - head >= 2 &&
      isBad(
        hullA[hullA.length - 2],
        hullB[hullB.length - 2],
        hullA[hullA.length - 1],
        hullB[hullB.length - 1],
        a,
        b
      )
    ) {
      hullA.pop();
      hullB.pop();
    }
    hullA.push(a);
    hullB.push(b);

    const x = p2[i];
    while (
      head + 1 < hullA.length &&
      hullA[head + 1] * x + hullB[head + 1] <= hullA[head] * x + hullB[head]
    ) {
      head++;
    }
    dp = hullA[head] * x + hullB[head] + k * (p2[n] - p2[i]);
  }
  return dp;
};
