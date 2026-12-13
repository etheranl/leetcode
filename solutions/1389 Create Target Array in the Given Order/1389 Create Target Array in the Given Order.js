/**
 * @desc see:https://leetcode.com/problems/create-target-array-in-the-given-order/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} index
 * @return {number[]}
 */
function createTargetArray(nums, index) {
    const ans = [];
    for(let i = 0; i < nums.length; i++){
        ans.splice(index[i], 0, nums[i]);
    }
    return ans;
}
