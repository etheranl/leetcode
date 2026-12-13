/**
 * @desc see:https://leetcode.com/problems/longest-consecutive-sequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
  const set = new Set(nums);
  let best = 0;
  for (const num of set) {
    if (set.has(num - 1)) continue;
    let end = num;
    while (set.has(end + 1)) end++;
    best = Math.max(best, end - num + 1);
  }
  return best;
};
