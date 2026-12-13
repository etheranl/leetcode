/**
 * @desc see:https://leetcode.com/problems/majority-element-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function (nums) {
  let a = null, b = null, countA = 0, countB = 0;
  for (const num of nums) {
    if (num === a) countA++;
    else if (num === b) countB++;
    else if (countA === 0) {
      a = num;
      countA = 1;
    } else if (countB === 0) {
      b = num;
      countB = 1;
    } else {
      countA--;
      countB--;
    }
  }
  const count = (x) => nums.reduce((total, num) => total + (num === x ? 1 : 0), 0);
  return [a, b].filter((x) => x !== null && count(x) > nums.length / 3);
};
