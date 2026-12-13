/**
 * @desc see:https://leetcode.com/problems/subarrays-with-k-different-integers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysWithKDistinct = function(nums, k) {
  return countAtMostK(k) - countAtMostK(k - 1);

  function countAtMostK(distinct) {
    const map = new Map();
    let left = 0;
    let result = 0;

    for (let right = 0; right < nums.length; right++) {
      map.set(nums[right], (map.get(nums[right]) || 0) + 1);

      while (map.size > distinct) {
        map.set(nums[left], map.get(nums[left]) - 1);
        if (map.get(nums[left]) === 0) {
          map.delete(nums[left]);
        }
        left++;
      }

      result += right - left + 1;
    }

    return result;
  }
};
