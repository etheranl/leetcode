/**
 * @desc see:https://leetcode.com/problems/contains-duplicate-iii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} indexDiff
 * @param {number} valueDiff
 * @return {boolean}
 */
var containsNearbyAlmostDuplicate = function (nums, indexDiff, valueDiff) {
  const buckets = new Map(), size = valueDiff + 1;
  for (let i = 0; i < nums.length; i++) {
    const id = Math.floor(nums[i] / size);
    if (buckets.has(id)) return true;
    if (buckets.has(id - 1) && nums[i] - buckets.get(id - 1) <= valueDiff) return true;
    if (buckets.has(id + 1) && buckets.get(id + 1) - nums[i] <= valueDiff) return true;
    buckets.set(id, nums[i]);
    if (i >= indexDiff) buckets.delete(Math.floor(nums[i - indexDiff] / size));
  }
  return false;
};
