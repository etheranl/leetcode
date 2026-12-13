/**
 * @desc see:https://leetcode.com/problems/find-target-indices-after-sorting-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function targetIndices(nums, target) {
    nums.sort((a, b)=>a - b);
    let ans = [];
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] == target) {
            ans.push(i);
        }
    }
    return ans;
}
