'use strict';

/** Next strictly greater element index for each position (-1 if none) in O(n). */
function nextGreaterIndices(nums) {
  const n = nums.length, res = new Int32Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      res[stack.pop()] = i;
    }
    stack.push(i);
  }
  return res;
}

/** Sliding window maximum of size k in O(n) using an index-headed Int32Array deque (no shift()). */
function slidingWindowMax(nums, k) {
  const n = nums.length;
  if (n === 0 || k === 0) return [];
  const dq = new Int32Array(n);
  let head = 0, tail = 0;
  const out = new Array(n - k + 1);
  for (let i = 0; i < n; i++) {
    while (head < tail && dq[head] <= i - k) head++;
    while (head < tail && nums[dq[tail - 1]] <= nums[i]) tail--;
    dq[tail++] = i;
    if (i >= k - 1) out[i - k + 1] = nums[dq[head]];
  }
  return out;
}

module.exports = { nextGreaterIndices, slidingWindowMax };
