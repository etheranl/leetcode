/**
 * @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minThreshold = function(nums, k) {
  const maxThreshold = Math.max(...nums) - Math.min(...nums) + 1;

  if (!countInversions(maxThreshold)) return -1;

  let left = 0;
  let right = maxThreshold;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (countInversions(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;

  function binarySearchLeft(arr, target) {
    let left = 0;
    let right = arr.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function insertSorted(arr, val) {
    const index = binarySearchLeft(arr, val);
    arr.splice(index, 0, val);
  }

  function countInversions(threshold) {
    let count = 0;
    const sortedList = [];

    for (let i = nums.length - 1; i >= 0; i--) {
      const num = nums[i];
      const leftBound = num - threshold;
      const rightBound = num;
      const leftIndex = binarySearchLeft(sortedList, leftBound);
      const rightIndex = binarySearchLeft(sortedList, rightBound);

      count += rightIndex - leftIndex;
      if (count >= k) return true;

      insertSorted(sortedList, num);
    }

    return false;
  }
};
