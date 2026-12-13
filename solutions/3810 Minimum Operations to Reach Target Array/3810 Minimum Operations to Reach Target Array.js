/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
function minOperations(nums, target) {
    const s = new Set();
    for(let i = 0; i < nums.length; i++){
        if (nums[i] !== target[i]) {
            s.add(nums[i]);
        }
    }
    return s.size;
}
