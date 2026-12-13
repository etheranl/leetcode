/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
var minCostToEqualizeArray = function(nums, cost1, cost2) {
  const MOD = 1000000007n;
  const n = BigInt(nums.length);
  const c1 = BigInt(cost1);
  const c2 = BigInt(cost2);

  let mx = nums[0];
  let mn = nums[0];
  let sum = 0n;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (v > mx) mx = v;
    if (v < mn) mn = v;
    sum += BigInt(v);
  }

  const maxV = BigInt(mx);
  const minV = BigInt(mn);
  let total = maxV * n - sum;

  if (n <= 2n || c1 * 2n <= c2) {
    return Number((total * c1) % MOD);
  }

  const minBig = (a, b) => (a < b ? a : b);
  const diff = maxV - minV;
  let cnt1 = diff - (total - diff);
  if (cnt1 < 0n) cnt1 = 0n;
  let cnt2 = total - cnt1;
  let res = (cnt1 + (cnt2 & 1n)) * c1 + (cnt2 >> 1n) * c2;

  const x = cnt1 / (n - 2n);
  cnt1 %= n - 2n;
  total += n * x;
  cnt2 = total - cnt1;
  res = minBig(res, (cnt1 + (cnt2 & 1n)) * c1 + (cnt2 >> 1n) * c2);

  for (let k = 0; k < 2; k++) {
    total += n;
    res = minBig(res, (total & 1n) * c1 + (total >> 1n) * c2);
  }

  return Number(res % MOD);
};
