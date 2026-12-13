/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarrayLCM = function(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    let currentLCM = nums[start];
    for (let end = start; end < nums.length; end++) {
      currentLCM = lcm(currentLCM, nums[end]);
      if (currentLCM > k) break;
      if (currentLCM === k) count++;
    }
  }

  return count;

  function gcd(a, b) {
    while (b) {
      a %= b;
      [a, b] = [b, a];
    }
    return a;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }
};
