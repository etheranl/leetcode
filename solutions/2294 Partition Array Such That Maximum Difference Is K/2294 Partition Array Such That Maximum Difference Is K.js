/**
 * @desc see:https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function partitionArray(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = 1;
    let a = nums[0];
    for (const b of nums){
        if (b - a > k) {
            a = b;
            ++ans;
        }
    }
    return ans;
}
