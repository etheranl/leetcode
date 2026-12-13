/**
 * @desc see:https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minStartValue(nums) {
    let sum = 0;
    let min = Infinity;
    for (const num of nums){
        sum += num;
        min = Math.min(min, sum);
    }
    return Math.max(1, 1 - min);
}
