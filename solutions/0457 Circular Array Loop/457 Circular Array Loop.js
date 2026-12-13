/**
 * @desc see:https://leetcode.com/problems/circular-array-loop/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var circularArrayLoop = function (nums) {
  const n = nums.length;
  const next = (i) => (((i + nums[i]) % n) + n) % n;
  for (let i = 0; i < n; i++) {
    if (nums[i] === 0) continue;
    let slow = i, fast = next(i);
    while (nums[slow] * nums[fast] > 0 && nums[slow] * nums[next(fast)] > 0) {
      if (slow === fast) {
        if (slow !== next(slow)) return true;
        break;
      }
      slow = next(slow);
      fast = next(next(fast));
    }
    for (let j = i, sign = nums[i]; nums[j] * sign > 0;) {
      const k = next(j);
      nums[j] = 0;
      j = k;
    }
  }
  return false;
};
