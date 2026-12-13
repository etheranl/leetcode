/**
 * @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var repeatedNTimes = function (nums) {
    const s = new Set();
    for (const x of nums) {
        if (s.has(x)) {
            return x;
        }
        s.add(x);
    }
};
