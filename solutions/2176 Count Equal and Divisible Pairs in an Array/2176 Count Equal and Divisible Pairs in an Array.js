/**
 * @desc see:https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countPairs(nums, k) {
    let ans = 0;
    for(let j = 1; j < nums.length; ++j){
        for(let i = 0; i < j; ++i){
            if (nums[i] === nums[j] && i * j % k === 0) {
                ++ans;
            }
        }
    }
    return ans;
}
