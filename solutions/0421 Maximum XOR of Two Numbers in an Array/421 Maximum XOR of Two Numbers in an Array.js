/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumXOR = function (nums) {
  let best = 0, mask = 0;
  for (let bit = 30; bit >= 0; bit--) {
    mask |= 1 << bit;
    const prefixes = new Set();
    for (const num of nums) prefixes.add(num & mask);
    const candidate = best | (1 << bit);
    for (const prefix of prefixes) {
      if (prefixes.has(prefix ^ candidate)) {
        best = candidate;
        break;
      }
    }
  }
  return best;
};
