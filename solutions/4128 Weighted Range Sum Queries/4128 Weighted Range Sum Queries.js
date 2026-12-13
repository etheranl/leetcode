/**
 * @desc see:https://leetcode.com/problems/weighted-range-sum-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var rangeWeightedSum = function(nums, queries) {
  const n = nums.length;
  const cur = Int32Array.from(nums);
  const bit1 = new Float64Array(n + 1);
  const bit2 = new Float64Array(n + 1);

  for (let i = 0; i < n; i++) {
    bit1[i + 1] = nums[i];
    bit2[i + 1] = i * nums[i];
  }
  for (let i = 1; i <= n; i++) {
    const p = i + (i & -i);
    if (p <= n) {
      bit1[p] += bit1[i];
      bit2[p] += bit2[i];
    }
  }

  function add(bit, i, val) {
    for (i++; i <= n; i += i & -i) bit[i] += val;
  }

  function query(bit, i) {
    let sum = 0;
    for (i++; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  }

  const result = [];
  for (let q = 0; q < queries.length; q++) {
    const queryItem = queries[q];
    if (queryItem[0] === 2) {
      const l = queryItem[1], r = queryItem[2];
      const sum1 = query(bit1, r) - query(bit1, l - 1);
      const sum2 = query(bit2, r) - query(bit2, l - 1);
      result.push(sum2 - (l - 1) * sum1);
    } else {
      const i = queryItem[1], val = queryItem[2];
      const diff = val - cur[i];
      if (diff !== 0) {
        cur[i] = val;
        add(bit1, i, diff);
        add(bit2, i, i * diff);
      }
    }
  }
  return result;
};
