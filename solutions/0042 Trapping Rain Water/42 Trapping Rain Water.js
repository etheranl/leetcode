/**
 * @desc see:https://leetcode.com/problems/trapping-rain-water/description/
 */

/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
  let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      leftMax = Math.max(leftMax, height[l]);
      water += leftMax - height[l++];
    } else {
      rightMax = Math.max(rightMax, height[r]);
      water += rightMax - height[r--];
    }
  }
  return water;
};
