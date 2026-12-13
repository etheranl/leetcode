/**
 * @desc see:https://leetcode.com/problems/recover-the-original-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var recoverArray = function(nums) {
  const n = nums.length / 2;
  nums.sort((a, b) => a - b);

  for (let i = 1; i < 2 * n; i++) {
    const k = nums[i] - nums[0];
    if (k <= 0 || k % 2 !== 0) continue;

    const original = [];
    const used = new Array(2 * n).fill(false);
    let count = 0;

    for (let left = 0, right = i; right < 2 * n && count < n; right++) {
      while (left < right && used[left]) left++;
      if (left >= right) continue;

      if (nums[right] - nums[left] === k) {
        original.push(nums[left] + k / 2);
        used[left] = used[right] = true;
        count++;
        left++;
      }
    }

    if (count === n) return original;
  }

  return [];
};
