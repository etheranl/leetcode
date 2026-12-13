/**
 * @desc see:https://leetcode.com/problems/split-the-array-to-make-coprime-products/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findValidSplit = function(nums) {
  const n = nums.length;
  const first = new Map();
  const last = new Int32Array(n);
  for (let i = 0; i < n; i++) last[i] = i;

  for (let i = 0; i < n; i++) {
    let x = nums[i];
    for (let j = 2; j * j <= x; j++) {
      if (x % j === 0) {
        const f = first.get(j);
        if (f !== undefined) {
          last[f] = i;
        } else {
          first.set(j, i);
        }
        while (x % j === 0) x /= j;
      }
    }
    if (x > 1) {
      const f = first.get(x);
      if (f !== undefined) {
        last[f] = i;
      } else {
        first.set(x, i);
      }
    }
  }

  let mx = last[0];
  for (let i = 0; i < n; i++) {
    if (mx < i) return mx;
    if (last[i] > mx) mx = last[i];
  }
  return -1;
};
