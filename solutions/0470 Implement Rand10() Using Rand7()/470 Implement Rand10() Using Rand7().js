/**
 * @desc see:https://leetcode.com/problems/implement-rand10-using-rand7/description/
 */

/**
 * The rand7() API is already defined for you.
 * var rand7 = function() {}
 * @return {number} a random integer in the range 1 to 7
 */
var rand10 = function () {
  while (true) {
    const value = (rand7() - 1) * 7 + rand7();
    if (value <= 40) return 1 + ((value - 1) % 10);
  }
};
