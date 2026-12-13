/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    for (const x of nums){
        if (x !== nums[0]) {
            return 1;
        }
    }
    return 0;
}
