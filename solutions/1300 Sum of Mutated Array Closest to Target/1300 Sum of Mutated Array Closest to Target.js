/**
 * @desc see:https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var findBestValue = function(arr, target) {
  arr.sort((a, b) => a - b);
  let prefixSum = 0;
  const length = arr.length;

  for (let i = 0; i < length; i++) {
    const remaining = length - i;
    const avg = (target - prefixSum) / remaining;

    if (avg <= arr[i]) {
      const floorVal = Math.floor(avg);
      const ceilVal = Math.ceil(avg);
      const floorSum = prefixSum + floorVal * remaining;
      const ceilSum = prefixSum + ceilVal * remaining;

      return Math.abs(floorSum - target) <= Math.abs(ceilSum - target) ? floorVal : ceilVal;
    }

    prefixSum += arr[i];
  }

  return arr[length - 1];
};
