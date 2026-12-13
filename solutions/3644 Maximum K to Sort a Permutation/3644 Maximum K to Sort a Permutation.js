/**
 * @desc see:https://leetcode.com/problems/maximum-k-to-sort-a-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sortPermutation(nums) {
    let ans = -1;
    for(let i = 0; i < nums.length; ++i){
        if (i != nums[i]) {
            ans &= nums[i];
        }
    }
    return Math.max(ans, 0);
}
