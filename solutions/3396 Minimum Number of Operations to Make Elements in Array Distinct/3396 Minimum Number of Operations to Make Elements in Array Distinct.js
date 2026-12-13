/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    const s = new Set();
    for(let i = nums.length - 1; ~i; --i){
        if (s.has(nums[i])) {
            return Math.ceil((i + 1) / 3);
        }
        s.add(nums[i]);
    }
    return 0;
}
