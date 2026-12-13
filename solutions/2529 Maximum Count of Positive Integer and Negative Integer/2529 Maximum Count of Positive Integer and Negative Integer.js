/**
 * @desc see:https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumCount(nums) {
    let [a, b] = [
        0,
        0
    ];
    for (const x of nums){
        if (x > 0) {
            ++a;
        } else if (x < 0) {
            ++b;
        }
    }
    return Math.max(a, b);
}
