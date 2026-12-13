/**
 * @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    return nums.reduce((acc, x)=>acc + (x % 3 !== 0 ? 1 : 0), 0);
}
