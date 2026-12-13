/**
 * @desc see:https://leetcode.com/problems/find-triangular-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function triangularSum(nums) {
    for(let k = nums.length - 1; k; --k){
        for(let i = 0; i < k; ++i){
            nums[i] = (nums[i] + nums[i + 1]) % 10;
        }
    }
    return nums[0];
}
